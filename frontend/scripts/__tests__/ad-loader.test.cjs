const { before, after, test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { build } = require('esbuild');
const { chromium } = require('playwright');
const { expect } = require('@playwright/test');
const { contentSecurityPolicy } = require('../../security-policy.json');

const origin = 'https://hard-quiz.com';
const display = '/22/765d9f8b9fbe57d4b01acd9ad1312507';
const native = '/21/118dc0c5f92c45c50e59ea6cd105a6d7';
const store = `
  let snapshot = { advertising: false, advertisingChoice: 'unset', settings: false };
  const subscribers = new Set();
  export const subscribeConsent = fn => { subscribers.add(fn); return () => subscribers.delete(fn); };
  export const getConsent = () => snapshot;
  export const getServerConsent = getConsent;
  window.grant = (enabled, settings = false) => {
    snapshot = { advertising: enabled, advertisingChoice: enabled ? 'accepted' : 'declined', settings };
    for (const notify of subscribers) notify();
  };
`;
let browser;
const apps = {};
before(async () => {
  for (const mode of ['live', 'mock', 'off']) {
    const bundled = await build({
      stdin: { resolveDir: process.cwd(), loader: 'tsx', contents: `
        import React from 'react';
        import { createRoot } from 'react-dom/client';
        import { AdSlot } from './src/ads/AdSlot';
        const root = createRoot(document.getElementById('app'));
        window.renderSlot = (placement, key = 1) => root.render(<React.StrictMode>
          <p id="game">The game is still here.</p><AdSlot key={key} placement={placement} />
        </React.StrictMode>);
        window.navigateFixture = () => {
          history.pushState({ usr: { categoryId: 2, difficultyId: 3 } }, '', '/fixture?destination=play');
          root.render(<p id="next">Next route</p>);
        };
        window.renderBoth = () => root.render(<React.StrictMode>
          <p id="game">The game is still here.</p><AdSlot placement="display" /><AdSlot placement="native" />
        </React.StrictMode>);
        window.renderSlot(new URLSearchParams(location.search).get('placement') || 'display');
      ` },
      bundle: true, platform: 'browser', format: 'iife', write: false, jsx: 'automatic',
      loader: { '.css': 'empty' }, define: {
        'process.env.NODE_ENV': '"development"',
        'import.meta.env.VITE_ADSTERRA_DISPLAY_MODE': JSON.stringify(mode),
        'import.meta.env.VITE_ADSTERRA_NATIVE_MODE': JSON.stringify(mode),
      },
      plugins: [{ name: 'isolated-consent', setup(b) {
        b.onResolve({ filter: /privacy\/consent$/ }, () => ({ path: 'consent', namespace: 'fixture' }));
        b.onLoad({ filter: /.*/, namespace: 'fixture' }, () => ({ contents: store }));
      } }],
    });
    apps[mode] = bundled.outputFiles[0].text;
  }
  browser = await chromium.launch({ headless: true });
});
after(async () => { await browser?.close(); });

async function isolated(t, outcome = 'render') {
  const context = await browser.newContext();
  t.after(() => context.close());
  const page = await context.newPage();
  const loaders = [], unexpected = [], errors = [], documents = [];
  page.on('pageerror', e => errors.push(e.message));
  await context.routeWebSocket('**/*', socket => socket.close());
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === origin && url.pathname === '/fixture') {
      documents.push(url.href);
      const mode = url.searchParams.get('mode') || 'live';
      return route.fulfill({ contentType: 'text/html', headers: { 'Content-Security-Policy': contentSecurityPolicy },
        body: '<!doctype html><div id="app"></div><style>' + readFileSync('src/ads/ads.css', 'utf8') +
          '</style><script src="/fixture.js?mode=' + mode + '"></script>' });
    }
    if (url.origin === origin && url.pathname === '/fixture.js') return route.fulfill({ contentType: 'application/javascript', body: apps[url.searchParams.get('mode')] });
    if (url.origin === 'https://bauval.org' && [display, native].includes(url.pathname)) {
      loaders.push({ path: url.pathname, topLevel: route.request().frame() === page.mainFrame() });
      if (outcome === 'blocked') return route.abort('blockedbyclient');
      let script = '';
      if (outcome === 'render' && url.pathname === display) script = `
        if (window !== top) throw Error('Publisher wrapper');
        if (atOptions.width !== 300 || atOptions.height !== 250 || atOptions.format !== 'iframe' || atOptions.key !== '${display.split('/').pop()}') throw Error('Display options');
        const creative = document.createElement('iframe');
        creative.src = 'https://bauval.org/fixture-creative';
        creative.width = '300'; creative.height = '250';
        creative.dataset.providerOwned = 'true';
        document.currentScript.parentElement.insertBefore(creative, document.currentScript);
      `;
      if (outcome === 'render' && url.pathname === native) script = `
        if (window !== top) throw Error('Publisher wrapper');
        const host = document.getElementById('container-${native.split('/').pop()}');
        if (!host) throw Error('Missing native container');
        const link = document.createElement('a');
        link.href = '#fixture'; link.textContent = 'Local QA content'; link.style.cssText = 'display:block;height:417px';
        host.appendChild(link);
      `;
      return route.fulfill({ contentType: 'application/javascript', body: script });
    }
    if (url.href === 'https://bauval.org/fixture-creative') return route.fulfill({ contentType: 'text/html', body: 'Local QA' });
    unexpected.push(url.origin + url.pathname);
    return route.abort();
  });
  await page.clock.install();
  return { page, loaders, unexpected, errors, documents };
}

for (const placement of ['display', 'native']) {
  test(placement + ' loads directly in the top document once under StrictMode and remains intact', async t => {
    const { page, loaders, unexpected, errors } = await isolated(t);
    await page.goto(origin + '/fixture?placement=' + placement);
    await expect(page.locator('#game')).toBeVisible();
    assert.deepEqual(loaders, []);
    await page.evaluate(() => window.grant(true));
    await expect.poll(() => loaders.length).toBe(1);
    assert.deepEqual(loaders, [{ path: placement === 'display' ? display : native, topLevel: true }]);
    await expect(page.locator('[data-ad-placement]')).toHaveCount(1);
    await page.evaluate(placement => window.renderSlot(placement), placement);
    await page.clock.fastForward(61000);
    await expect(page.locator('[data-ad-placement]')).toBeVisible();
    if (placement === 'display') {
      await expect(page.locator('iframe')).toHaveCount(1);
      await expect(page.locator('iframe')).toHaveAttribute('data-provider-owned', 'true');
      await expect(page.locator('iframe')).toHaveAttribute('width', '300');
      await expect(page.locator('iframe')).toHaveAttribute('height', '250');
    } else {
      await expect(page.locator('iframe')).toHaveCount(0);
      assert.ok((await page.locator('[data-ad-creative]').boundingBox()).height >= 417);
      await expect(page.locator('[id^="container-"]')).toHaveCount(1);
    }
    assert.equal(loaders.length, 1);
    assert.deepEqual(errors, []);
    assert.deepEqual(unexpected, []);
  });
}

test('a viewport narrower than the Display creative never requests a hidden ad', async t => {
  const { page, loaders, unexpected } = await isolated(t);
  await page.setViewportSize({ width: 280, height: 700 });
  await page.goto(origin + '/fixture');
  await expect(page.locator('#game')).toBeVisible();
  await page.evaluate(() => window.grant(true));
  await expect(page.locator('[data-ad-placement]')).toHaveCount(0);
  assert.deepEqual(loaders, []);
  assert.deepEqual(unexpected, []);
});

test('two requested placements cannot initialize two codes in the same document', async t => {
  const { page, loaders, unexpected, errors } = await isolated(t);
  await page.goto(origin + '/fixture');
  await expect(page.locator('#game')).toBeVisible();
  await page.evaluate(() => { window.renderBoth(); window.grant(true); });
  await expect.poll(() => loaders.length).toBe(1);
  await page.clock.fastForward(61000);
  await expect(page.locator('[data-ad-placement]')).toHaveCount(1);
  assert.equal(loaders.length, 1);
  assert.deepEqual(unexpected, []);
  assert.deepEqual(errors, []);
});

test('leaving an ad route uses a fresh document and preserves React Router selection', async t => {
  const { page, loaders, documents, unexpected } = await isolated(t);
  await page.goto(origin + '/fixture');
  await page.evaluate(() => window.grant(true));
  await expect.poll(() => loaders.length).toBe(1);
  await page.evaluate(() => window.navigateFixture());
  await expect.poll(() => documents.length).toBe(2);
  await expect(page.locator('#game')).toBeVisible();
  assert.equal(new URL(page.url()).searchParams.get('destination'), 'play');
  assert.deepEqual(await page.evaluate(() => history.state.usr), { categoryId: 2, difficultyId: 3 });
  assert.equal(loaders.length, 1);
  assert.deepEqual(unexpected, []);
});

for (const settings of [false, true]) {
  test('withdrawal disposes of the provider document' + (settings ? ' and reopens privacy settings' : ''), async t => {
    const { page, loaders, documents, unexpected } = await isolated(t);
    await page.goto(origin + '/fixture');
    await page.evaluate(() => window.grant(true));
    await expect.poll(() => loaders.length).toBe(1);
    await page.evaluate(settings => window.grant(false, settings), settings);
    await expect.poll(() => documents.length).toBe(2);
    await expect(page.locator('#game')).toBeVisible();
    assert.equal(new URL(page.url()).searchParams.get('privacy'), settings ? 'settings' : null);
    await expect(page.locator('[data-ad-placement]')).toHaveCount(0);
    assert.equal(loaders.length, 1);
    assert.deepEqual(unexpected, []);
  });
}

for (const outcome of ['blocked', 'empty']) {
  test(outcome + ' response collapses without retries or an automatic document refresh', async t => {
    const { page, loaders, documents, unexpected, errors } = await isolated(t, outcome);
    await page.goto(origin + '/fixture');
    await page.evaluate(() => window.grant(true));
    await expect.poll(() => loaders.length).toBe(1);
    if (outcome === 'empty') {
      await page.clock.fastForward(30000);
      await expect(page.locator('[data-ad-placement]')).toBeVisible();
      await page.clock.fastForward(31000);
    }
    await expect(page.locator('[data-ad-placement]')).toHaveCount(0);
    await page.clock.fastForward(61000);
    assert.equal(loaders.length, 1);
    assert.equal(documents.length, 1);
    assert.deepEqual(errors, []);
    assert.deepEqual(unexpected, []);
    await expect(page.locator('#game')).toBeVisible();
  });
}

for (const mode of ['off', 'mock']) {
  test(mode + ' never contacts a provider even after a grant', async t => {
    const { page, loaders, unexpected } = await isolated(t);
    await page.goto(origin + '/fixture?mode=' + mode);
    await expect(page.locator('#game')).toBeVisible();
    await page.evaluate(() => window.grant(true));
    await page.clock.fastForward(61000);
    assert.deepEqual(loaders, []);
    assert.deepEqual(unexpected, []);
    await expect(page.locator('iframe, script[src^="https://bauval.org/"]')).toHaveCount(0);
  });
}
