import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { gameAnswers, gameEpoch, gameFixture } from './game-fixtures';
import { mockConsent } from './privacy-fixtures';
import { mockHumanBrowser, mockQuizApi } from './fixtures';

const origin = 'https://hard-quiz.com';
const { contentSecurityPolicy } = JSON.parse(readFileSync(new URL('../security-policy.json', import.meta.url), 'utf8'));
const nativeKey = '118dc0c5f92c45c50e59ea6cd105a6d7';
const displayKey = '765d9f8b9fbe57d4b01acd9ad1312507';
const article = '/blog/why-2-39-1-feels-more-cinematic';
test.skip(process.env.VITE_ADSTERRA_DISPLAY_MODE !== 'live' || process.env.VITE_ADSTERRA_NATIVE_MODE !== 'live',
  'Run with both VITE_ADSTERRA_*_MODE=live; canonical requests are served exclusively by the local fixture server.');

async function isolate(page: Page, baseURL: string, preferenceAt: number | null = null) {
  const loaders: string[] = [], documents: string[] = [], unexpected: string[] = [], errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.context().routeWebSocket('**/*', socket => socket.close());
  await page.context().route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === origin) {
      if (route.request().isNavigationRequest() && route.request().frame() === page.mainFrame()) documents.push(url.pathname);
      const response = await route.fetch({ url: baseURL + url.pathname + url.search });
      return route.fulfill({ response, headers: { ...response.headers(), 'content-security-policy': contentSecurityPolicy } });
    }
    if (url.origin === 'https://bauval.org' && ["/22/" + displayKey, "/21/" + nativeKey].includes(url.pathname)) {
      loaders.push(url.pathname);
      const body = url.pathname.startsWith('/22/') ? `
        if (window !== top) throw Error('Publisher iframe');
        const ad = document.createElement('iframe');
        ad.width = '300'; ad.height = '250'; ad.src = 'https://bauval.org/qa';
        document.currentScript.parentElement.insertBefore(ad, document.currentScript);
      ` : `
        if (window !== top) throw Error('Publisher iframe');
        const ad = document.createElement('a'); ad.href = '#qa'; ad.textContent = 'Local QA';
        ad.style.cssText = 'display:block;height:220px';
        document.getElementById('container-${nativeKey}').append(ad);
      `;
      return route.fulfill({ contentType: 'application/javascript', body });
    }
    if (url.href === 'https://bauval.org/qa') return route.fulfill({ contentType: 'text/html', body: 'Local QA' });
    unexpected.push(url.origin + url.pathname);
    return route.abort('blockedbyclient');
  });
  await mockHumanBrowser(page);
  await mockConsent(page, { region: 'other', granted: true });
  await page.addInitScript((at: number | null) => {
    if (window !== window.top) return;
    const timestamp = at ?? Date.now();
    if (!localStorage.getItem('hq_privacy_v1')) localStorage.setItem('hq_privacy_v1', JSON.stringify({ version: 1, at: timestamp, measurement: false, analytics: false }));
    if (!localStorage.getItem('hq_adsterra_consent_v1')) localStorage.setItem('hq_adsterra_consent_v1', JSON.stringify({ version: 1, at: timestamp, allowed: true }));
    window.__gpp = (command, callback) => {
      if (command === 'addEventListener') callback({ pingData: {
        cmpStatus: 'loaded', signalStatus: 'ready', cmpDisplayStatus: 'hidden', applicableSections: [-1],
      } }, true);
    };
  }, preferenceAt);
  return { loaders, documents, unexpected, errors };
}

test('direct Display preserves Play again and creates exactly one new Classic session', async ({ page, baseURL }) => {
  const observed = await isolate(page, baseURL!, gameEpoch.getTime());
  const game = await gameFixture(page, { size: 1 });
  await page.goto(origin + '/');
  await page.getByRole('button', { name: 'Play Movies', exact: true }).click();
  const answer = page.getByRole('button', { name: gameAnswers[0], exact: true });
  await expect(answer).toBeEnabled();
  await answer.click();
  await expect(page.getByText('Correct! +1 point', { exact: true })).toBeVisible();
  await page.clock.runFor(1000);
  await expect(page).toHaveURL(origin + '/result');
  await page.clock.resume();
  await expect.poll(() => observed.loaders.length).toBe(1);
  await page.getByRole('link', { name: 'Play again', exact: true }).click();
  await expect(answer).toBeEnabled();
  await expect.poll(() => observed.documents.length).toBe(2);
  // Reload may retry an interrupted transport. It must reuse the game's
  // idempotency key rather than create an additional server session.
  const sessions = new Set(game.calls.filter(call => call.name === 'quiz_start').map(call => call.payload.p_session));
  expect(sessions.size).toBe(2);
  expect(game.games.size).toBe(2);
  expect(await page.evaluate(() => history.state.usr)).toMatchObject({ categoryId: 1, difficultyId: 1 });
  await expect(page.locator('[data-ad-placement]')).toHaveCount(0);
  expect(observed.loaders).toEqual(['/22/' + displayKey]);
  expect(observed.errors).toEqual([]);
  expect(observed.unexpected).toEqual([]);
});

test('Native navigation uses one code in each fresh document without duplicate containers', async ({ page, baseURL }) => {
  const observed = await isolate(page, baseURL!);
  await mockQuizApi(page);
  await page.goto(origin + article);
  await expect.poll(() => observed.loaders.length).toBe(1);
  const nextArticle = await page.locator('.hq-article-more a[href^="/blog/"]').first().getAttribute('href');
  expect(nextArticle).toBeTruthy();
  await page.locator('.hq-article-more a[href^="/blog/"]').first().click();
  await expect(page).toHaveURL(origin + nextArticle);
  await expect.poll(() => observed.loaders.length).toBe(2);
  expect(observed.documents).toHaveLength(2);
  await expect(page.locator('#container-' + nativeKey)).toHaveCount(1);
  await expect(page.locator('[data-ad-creative] iframe')).toHaveCount(0);
  await page.goBack();
  await expect(page).toHaveURL(origin + article);
  await expect.poll(() => observed.loaders.length).toBe(3);
  expect(observed.documents).toHaveLength(3);
  await expect(page.locator('#container-' + nativeKey)).toHaveCount(1);
  expect(observed.errors).toEqual([]);
  expect(observed.unexpected).toEqual([]);
});

test('opening privacy disposes of direct Native and keeps the controls available after reload', async ({ page, baseURL }) => {
  const observed = await isolate(page, baseURL!);
  await mockQuizApi(page);
  await page.goto(origin + article);
  await expect.poll(() => observed.loaders.length).toBe(1);
  await page.getByRole('button', { name: 'Privacy settings', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Privacy choices', exact: true })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Privacy choices', exact: true })).toBeInViewport();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect.poll(() => observed.documents.length).toBe(2);
  await expect(page).toHaveURL(origin + article + '?privacy=settings');
  await expect(page.locator('[data-ad-placement]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Reject all', exact: true }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('.hq-article-prose')).toBeVisible();
  expect(observed.loaders).toEqual(['/21/' + nativeKey]);
  expect(observed.errors).toEqual([]);
  expect(observed.unexpected).toEqual([]);
});
