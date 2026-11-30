const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { build, buildSync } = require('esbuild');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');

const origin = 'https://hard-quiz.com';
const display = '/22/765d9f8b9fbe57d4b01acd9ad1312507';
const native = '/21/118dc0c5f92c45c50e59ea6cd105a6d7';
const workerBundle = buildSync({ entryPoints: ['worker/index.ts'], bundle: true,
  platform: 'browser', format: 'cjs', write: false }).outputFiles[0].text;
const compiled = { exports: {} };
new Function('module', 'exports', workerBundle)(compiled, compiled.exports);
const worker = compiled.exports.default;
const env = { DEPLOYMENT_PROFILE: 'production', ASSETS: { fetch: () => new Response(null, { status: 404 }) } };

const store = `
  let snapshot = { advertising: false, advertisingChoice: 'unset' };
  const subscribers = new Set();
  export const subscribeConsent = fn => { subscribers.add(fn); return () => subscribers.delete(fn); };
  export const getConsent = () => snapshot;
  export const getServerConsent = getConsent;
  window.grant = enabled => {
    snapshot = { advertising: enabled, advertisingChoice: enabled ? 'accepted' : 'declined' };
    for (const notify of subscribers) notify();
  };
`;
let app, browser;
before(async () => {
  const bundled = await build({
    stdin: { resolveDir: process.cwd(), loader: 'tsx', contents: `
      import React from 'react';
      import { createRoot } from 'react-dom/client';
      import { AdSlot } from './src/ads/AdSlot';
      const root = createRoot(document.getElementById('app'));
      window.renderSlot = (placement, key = 1) => root.render(<React.StrictMode>
        <p id="game">The game is still here.</p><AdSlot key={key} placement={placement} />
      </React.StrictMode>);
      window.renderSlot('display');
    ` },
    bundle: true, platform: 'browser', format: 'iife', write: false, jsx: 'automatic',
    loader: { '.css': 'empty' }, define: {
      'process.env.NODE_ENV': '"development"',
      'import.meta.env.VITE_ADSTERRA_DISPLAY_MODE': '"live"',
      'import.meta.env.VITE_ADSTERRA_NATIVE_MODE': '"live"',
    },
    plugins: [{ name: 'isolated-consent', setup(b) {
      b.onResolve({ filter: /privacy\/consent$/ }, () => ({ path: 'consent', namespace: 'fixture' }));
      b.onLoad({ filter: /.*/, namespace: 'fixture' }, () => ({ contents: store }));
    } }],
  });
  app = bundled.outputFiles[0].text;
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); });

async function isolated(t, outcome = 'render') {
  const context = await browser.newContext();
  t.after(() => context.close());
  const page = await context.newPage();
  const loaders = [], helpers = [], unexpected = [], errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await context.routeWebSocket('**/*', socket => socket.close());
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === origin && url.pathname === '/fixture') return route.fulfill({
      contentType: 'text/html', body: '<div id="app"></div><style>' + readFileSync('src/ads/ads.css', 'utf8') +
        '</style><script src="/fixture.js"></script>',
    });
    if (url.origin === origin && url.pathname === '/fixture.js') return route.fulfill({ contentType: 'application/javascript', body: app });
    if (url.origin === origin && url.pathname.startsWith('/api/ads/frame/')) {
      helpers.push(url.pathname);
      const res = await worker.fetch(new Request(url), env);
      return route.fulfill({ status: res.status, headers: Object.fromEntries(res.headers), body: await res.text() });
    }
    if (url.origin === 'https://bauval.org' && [display, native].includes(url.pathname)) {
      loaders.push(url.pathname);
      if (outcome === 'blocked') return route.abort('blockedbyclient');
      // Exercise the supplied integration styles locally. No Adsterra response, click, or network connection.
      let script = '';
      if (outcome === 'render' && url.pathname === display) script = `
        if (atOptions.width !== 300 || atOptions.height !== 250 || atOptions.format !== 'iframe' || atOptions.key !== '${display.split('/').pop()}') throw Error('Display options');
        document.write('<iframe width="300" height="250" src="https://bauval.org/fixture-creative"></iframe>');
      `;
      if (outcome === 'render' && url.pathname === native) script = `
        const host = document.getElementById('container-${native.split('/').pop()}');
        const link = document.createElement('a');
        link.href = '#fixture'; link.textContent = 'Isolated QA content'; link.style.cssText = 'display:block;height:117px';
        host.appendChild(link);
      `;
      return route.fulfill({ contentType: 'application/javascript', body: script });
    }
    if (url.href === 'https://bauval.org/fixture-creative') return route.fulfill({ contentType: 'text/html', body: 'Local QA' });
    unexpected.push(url.href);
    return route.abort();
  });
  await page.clock.install();
  return { page, loaders, helpers, unexpected, errors };
}

test('direct helper navigation cannot start a loader', async t => {
  const { page, loaders, unexpected } = await isolated(t);
  await page.goto(origin + '/api/ads/frame/display');
  await page.evaluate(() => window.postMessage('hq-ad-activate', location.origin));
  assert.deepEqual(loaders, []);
  assert.equal(await page.locator('iframe').count(), 0);
  assert.deepEqual(unexpected, []);
});

test('one parser-time display or native loader per authorized mount; withdrawal removes the frame immediately', async t => {
  const { page, helpers, loaders, errors, unexpected } = await isolated(t);
  await page.goto(origin + '/fixture');
  await expect(page.locator('#game')).toBeVisible();
  assert.deepEqual(helpers, []);
  await page.evaluate(() => {
    window.addEventListener('message', e => { if (e.data?.type === 'hq-ad-size') window.lastSize = e.data.height; });
    window.grant(true);
  });
  await expect.poll(() => loaders.length).toBe(1);
  await expect.poll(() => page.frames().some(f => f.url() === 'https://bauval.org/fixture-creative')).toBe(true);
  await expect.poll(() => page.evaluate(() => window.lastSize)).toBe(250);
  await page.evaluate(() => window.renderSlot('display'));
  await page.clock.fastForward(61000);
  await expect(page.getByTitle('Display advertisement')).toBeVisible();
  assert.deepEqual(loaders, [display]);
  assert.deepEqual(helpers, ['/api/ads/frame/display']);
  await page.evaluate(() => window.renderSlot('native', 2));
  await expect(page.locator('[data-ad-placement="native"] [data-ad-creative]')).toHaveCSS('height', '117px');
  await page.evaluate(() => window.renderSlot('native', 3));
  await expect.poll(() => loaders.length).toBe(3);
  assert.equal(await page.evaluate(() => { window.grant(false); return document.querySelectorAll('iframe').length; }), 0);
  await expect(page.getByLabel('Advertisement')).toHaveCount(0);
  assert.deepEqual(loaders, [display, native, native]);
  assert.deepEqual(errors, []);
  assert.deepEqual(unexpected, []);
  await expect(page.locator('#game')).toHaveText('The game is still here.');
});

for (const outcome of ['blocked', 'empty']) {
  test(outcome + ' loader is removed without retrying', async t => {
    const { page, loaders, errors, unexpected } = await isolated(t, outcome);
    await page.goto(origin + '/fixture');
    await page.evaluate(() => window.grant(true));
    await expect.poll(() => loaders.length).toBe(1);
    if (outcome === 'empty') {
      await page.clock.fastForward(30000);
      await expect(page.getByTitle('Display advertisement')).toBeVisible();
      await page.clock.fastForward(31000);
    }
    await expect(page.getByLabel('Advertisement')).toHaveCount(0);
    await page.clock.fastForward(61000);
    assert.equal(loaders.length, 1);
    assert.deepEqual(errors, []);
    assert.deepEqual(unexpected, []);
    await expect(page.locator('#game')).toBeVisible();
  });
}
