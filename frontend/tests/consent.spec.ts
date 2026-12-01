import { test, expect, type Page } from "@playwright/test";
import { mockHumanBrowser, mockQuizApi } from "./fixtures";
import { mockConsent } from "./privacy-fixtures";
import { gameFixture, gameAnswers } from "./game-fixtures";

async function fixture(page: Page, options: Parameters<typeof mockConsent>[1] = {}) {
  await mockHumanBrowser(page); await mockConsent(page, options); await mockQuizApi(page);
  const sent: string[] = [];
  await page.route("**/rest/v1/rpc/site_{visit_heartbeat,record_page_view}", route => {
    sent.push(new URL(route.request().url()).pathname.split("/").pop()!); return route.fulfill({ status: 204 });
  });
  return sent;
}
async function emit(page: Page, consent: Record<string, boolean>, mode = 1, patch: Record<string, unknown> = {}) {
  await page.waitForFunction(() => "__consentFixture" in window);
  await page.evaluate(({ consent, mode, patch }) => {
    (window as unknown as { __consentFixture: { emit: (patch: unknown, mode: number) => void } }).__consentFixture.emit({
      eventStatus: "useractioncomplete", publisher: { consents: consent }, ...patch,
    }, mode);
  }, { consent, mode, patch });
}
const choices = (page: Page) => page.getByRole("region", { name: "Privacy choices", exact: true });
const gaScripts = (page: Page) => page.locator('script[src*="googletagmanager.com/gtag/js"]');
async function eventNames(page: Page) { return page.evaluate(() => (window.dataLayer || []).map(x => Array.from(x as IArguments)).filter(x => x[0] === "event").map(x => x[1])); }
async function optionalKeys(page: Page) { return page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)].filter(k => k.startsWith("hq_visitor") && k !== "hq_visitor_owner_browser" || k.startsWith("hq:analytics:v2:"))); }

test("first visit has no optional network or identifiers and refusal still allows a real fixture game", async ({ page }) => {
  const sent = await fixture(page);
  await gameFixture(page);
  await page.goto("/?analytics=on");
  await expect(choices(page)).toBeVisible();
  await page.getByRole("button", { name: "Reject all" }).click();
  await page.getByRole("button", { name: "Play Movies" }).click();
  await expect(page.getByRole("button", { name: gameAnswers[0], exact: true })).toBeEnabled();
  await page.getByRole("button", { name: gameAnswers[0], exact: true }).click();
  await expect(page.getByText("Correct! +1 point")).toBeVisible();
  expect(sent).toEqual([]); expect(await eventNames(page)).toEqual([]);
  expect(await gaScripts(page).count()).toBe(0); expect(await optionalKeys(page)).toEqual([]);
});

test("an explicit European choice starts only the current page and SPA visits once", async ({ page }) => {
  const sent = await fixture(page); await page.goto("/");
  await expect(page.getByRole("button", { name: "Play Movies" })).toBeEnabled();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Blog", exact: true }).click();
  expect(sent).toEqual([]);
  await emit(page, { 1: true, 8: true, 9: true });
  await expect(gaScripts(page)).toHaveCount(1);
  await expect.poll(() => sent.length).toBe(2);
  expect(await eventNames(page)).toEqual(["page_view"]);
  const commands = await page.evaluate(() => window.dataLayer.map(x => Array.from(x as IArguments)));
  expect(commands[0]).toMatchObject(["consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" }]);
  expect(commands.filter(x => x[0] === "config")).toHaveLength(1);
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Games", exact: true }).click();
  await expect.poll(async () => (await eventNames(page)).filter(x => x === "page_view").length).toBe(2);
});

for (const mode of [0, 2, 3, 4]) test(`Google analytics does not accept consent enum ${mode} as a grant`, async ({ page }) => {
  await fixture(page); await page.goto("/");
  await expect(page.getByRole("button", { name: "Play Movies" })).toBeEnabled();
  await emit(page, { 1: true, 8: true, 9: true }, mode);
  expect(await gaScripts(page).count()).toBe(0); expect(await eventNames(page)).toEqual([]);
});

test("partial purposes allow content counters while Google Analytics and ads stay off", async ({ page }) => {
  const sent = await fixture(page); await page.goto("/");
  await expect(page.getByRole("button", { name: "Play Movies" })).toBeEnabled();
  await emit(page, { 1: true, 8: true, 9: false }, 1);
  await expect.poll(() => sent.length).toBe(2);
  expect(await gaScripts(page).count()).toBe(0); expect(await eventNames(page)).toEqual([]);
  expect(await page.locator('script[src*="adsbygoogle"], ins.adsbygoogle').count()).toBe(0);
});

test("a partial refusal clears legacy GA storage and preserves the permitted counter identity", async ({ page }) => {
  await fixture(page);
  const id="88888888-8888-4888-8888-888888888888";
  await page.addInitScript(id => { localStorage.setItem("hq_visitor_id",id); sessionStorage.setItem("hq:analytics:v2:legacy", "old"); document.cookie="_ga=legacy; path=/"; },id);
  await page.goto("/"); await expect(page.getByRole("button", { name: "Play Movies" })).toBeEnabled();
  await emit(page,{1:true,8:true,9:false},2);
  expect(await page.evaluate(()=>localStorage.getItem("hq_visitor_id"))).toBe(id);
  expect(await page.evaluate(()=>sessionStorage.getItem("hq:analytics:v2:legacy"))).toBeNull();
  expect(await page.evaluate(()=>document.cookie)).not.toContain("_ga=");
  await emit(page,{},2);
  expect(await optionalKeys(page)).toEqual([]);
});

test("a first explicit refusal clears identifiers left by the pre-consent client", async ({ page }) => {
  await fixture(page);
  await page.addInitScript(() => { localStorage.setItem("hq_visitor_id","88888888-8888-4888-8888-888888888888"); sessionStorage.setItem("hq:analytics:v2:legacy","old"); document.cookie="_ga=legacy; path=/"; });
  await page.goto("/"); await expect(page.getByRole("button", { name: "Play Movies" })).toBeEnabled();
  await emit(page,{},2);
  expect(await optionalKeys(page)).toEqual([]);
  expect(await page.evaluate(()=>document.cookie)).not.toContain("_ga=");
});

test("withdrawal synchronously stops in-flight counters, deletes only optional storage, and does not replay old views", async ({ page }) => {
  const sent = await fixture(page, { granted: true });
  let release = () => {}; const held = new Promise<void>(resolve => { release = resolve; });
  await page.route("**/rest/v1/rpc/site_record_page_view", async route => { sent.push("held-view"); await held; await route.fulfill({ status: 204 }); });
  await page.goto("/"); await expect(gaScripts(page)).toHaveCount(1);
  await expect.poll(() => sent.includes("held-view")).toBe(true);
  await page.evaluate(() => { sessionStorage.setItem("hq:analytics:v2:test", "optional"); localStorage.setItem("quiz-game-preserved", "necessary"); document.cookie = "_ga=old; path=/"; });
  const aborted = page.waitForEvent("requestfailed", request => request.url().includes("site_record_page_view"));
  await page.getByRole("button", { name: "Privacy settings", exact: true }).click(); await aborted;
  expect(await optionalKeys(page)).toEqual([]);
  expect(await page.evaluate(() => document.cookie)).not.toContain("_ga=");
  expect(await page.evaluate(() => localStorage.getItem("quiz-game-preserved"))).toBe("necessary");
  expect(await page.evaluate(() => (window as unknown as Record<string, boolean>)["ga-disable-G-QUIZFIXTURE"])).toBe(true);
  const before = sent.length;
  await page.getByRole("button", { name: "Reject all" }).click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Blog", exact: true }).click();
  expect(sent).toHaveLength(before); release();
});

test("outside Europe a regional exemption still needs opt-in, with independent purposes and a returning choice", async ({ page }) => {
  const sent = await fixture(page, { region: "other" }); await page.goto("/");
  await expect(choices(page)).toBeVisible();
  expect(sent).toEqual([]); expect(await gaScripts(page).count()).toBe(0);
  await page.getByText("Customize", { exact: true }).click();
  await page.getByRole("checkbox", { name: /Site audience counters/ }).check();
  await page.getByRole("button", { name: "Save choices", exact: true }).click();
  await expect.poll(() => sent.length).toBe(2); expect(await gaScripts(page).count()).toBe(0);
  await page.reload(); await expect(choices(page)).toHaveCount(0);
  await expect.poll(() => sent.length).toBe(3); // One new page view; heartbeat remains throttled.
  expect(await gaScripts(page).count()).toBe(0);
});

test("outside Europe rejection is remembered and can be changed through Privacy settings", async ({ page }) => {
  const sent = await fixture(page, { region: "other" }); await page.goto("/");
  await page.getByRole("button", { name: "Reject all" }).click();
  await page.reload(); await expect(choices(page)).toHaveCount(0); expect(sent).toEqual([]);
  await page.getByRole("button", { name: "Privacy settings", exact: true }).click();
  await page.getByText("Customize", { exact: true }).click();
  await page.getByRole("checkbox", { name: /Site audience counters/ }).check();
  await page.getByRole("checkbox", { name: /Google Analytics/ }).check();
  await page.getByRole("button", { name: "Save choices" }).click();
  await expect(gaScripts(page)).toHaveCount(1); await expect.poll(() => sent.length).toBe(2);
});

test("missing or malformed CMP stays closed for measurement, including saved permission and analytics=on", async ({ page }) => {
  const sent = await fixture(page, { granted: true });
  await page.route("https://fundingchoicesmessages.google.com/**", route => route.abort("failed"));
  await page.goto("/?analytics=on");
  await expect(page.getByText(/Optional services stay off while privacy controls are unavailable/)).toBeVisible();
  expect(sent).toEqual([]); expect(await gaScripts(page).count()).toBe(0); expect(await optionalKeys(page)).toEqual([]);
});

test("GPC keeps every optional purpose off even after consent callbacks", async ({ page }) => {
  const sent = await fixture(page, { granted: true });
  await page.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, get: () => true }));
  await page.goto("/"); await expect(page.getByRole("button", { name: "Play Movies" })).toBeEnabled();
  expect(sent).toEqual([]); expect(await gaScripts(page).count()).toBe(0);
});

test("a malformed update revokes an earlier grant rather than retaining it", async ({ page }) => {
  const sent = await fixture(page, { granted: true }); await page.goto("/");
  await expect(gaScripts(page)).toHaveCount(1); await expect.poll(() => sent.length).toBe(2);
  await emit(page, { 1: true, 8: true, 9: true }, 1, { cmpId: 999 });
  expect(await page.evaluate(() => (window as unknown as Record<string, boolean>)["ga-disable-G-QUIZFIXTURE"])).toBe(true);
  expect(await optionalKeys(page)).toEqual([]);
  const before = sent.length;
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Blog", exact: true }).click();
  expect(sent).toHaveLength(before);
});

test("another tab's withdrawal immediately disables this tab without a game reset", async ({ page, context }) => {
  const sent = await fixture(page, { granted: true }); await page.goto("/");
  await expect(gaScripts(page)).toHaveCount(1); await expect.poll(() => sent.length).toBe(2);
  const other = await context.newPage(); await fixture(other, { granted: true }); await other.goto("/");
  await expect(gaScripts(other)).toHaveCount(1);
  await other.getByRole("button", { name: "Privacy settings", exact: true }).click();
  await expect.poll(() => page.evaluate(() => (window as unknown as Record<string, boolean>)["ga-disable-G-QUIZFIXTURE"])).toBe(true);
  expect(await optionalKeys(page)).toEqual([]);
  const before = sent.length;
  await expect(choices(page)).toHaveCount(0);
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Blog", exact: true }).click();
  expect(sent).toHaveLength(before); await other.close();
});

test("a blocked preference store permits an explicit document-only choice and requires a new choice after reload", async ({ page }) => {
  await fixture(page, { region: "other" });
  await page.addInitScript(() => {
    const originalGet = Storage.prototype.getItem, originalSet = Storage.prototype.setItem;
    Storage.prototype.getItem = function(key) { if (key.startsWith("hq_privacy")) throw new DOMException("Denied"); return originalGet.call(this, key); };
    Storage.prototype.setItem = function(key, value) { if (key.startsWith("hq_privacy")) throw new DOMException("Denied"); return originalSet.call(this, key, value); };
  });
  await page.goto("/");
  await page.getByText("Customize", { exact: true }).click();
  await page.getByRole("checkbox", { name: /Site audience counters/ }).check();
  await page.getByRole("checkbox", { name: /Google Analytics/ }).check();
  await page.getByRole("button", { name: "Save choices" }).click();
  await expect(gaScripts(page)).toHaveCount(1); await page.reload();
  await expect(choices(page)).toBeVisible(); expect(await gaScripts(page).count()).toBe(0);
});

test("automatic CMP messages stay suppressed while requested settings wait for the game without resetting it", async ({ page }) => {
  await fixture(page, { granted: true }); await gameFixture(page); await page.goto("/");
  await page.getByRole("button", { name: "Play Movies" }).click();
  await expect(page.getByRole("button", { name: gameAnswers[0], exact: true })).toBeEnabled();
  await page.evaluate(() => (window as unknown as { __consentFixture: { message: () => void } }).__consentFixture.message());
  await expect(page.getByRole("button", { name: "Privacy settings", exact: true })).toBeInViewport();
  await page.getByRole("button", { name: "Privacy settings", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "Analytics is off. Privacy choices will open after this game." })).toBeAttached();
  await expect(choices(page)).toHaveCount(0);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("button", { name: gameAnswers[0], exact: true })).toBeEnabled();
  expect(await page.evaluate(() => (window as unknown as { __consentFixture: { proceeds: boolean[] } }).__consentFixture.proceeds)).toEqual([false]);
  let releaseResult = () => {};
  const resultChunk = new Promise<void>(resolve => { releaseResult = resolve; });
  await page.route(/\/(?:src\/components\/ResultScreen\.tsx|assets\/ResultScreen-[^/]+\.js)(?:\?.*)?$/, async route => {
    await resultChunk;
    await route.continue();
  });
  try {
    await page.getByRole("button", { name: "Exit quiz", exact: true }).click();
    await page.getByRole("button", { name: "End quiz & save", exact: true }).click();
    await expect(page).toHaveURL(/\/result$/);
    await expect(page.getByText("Loading your result…", { exact: true })).toBeVisible();
    await expect.poll(() => page.evaluate(() =>
      (window as unknown as { __consentFixture: { proceeds: boolean[] } }).__consentFixture.proceeds)).toEqual([false]);
  } finally {
    releaseResult();
  }
  await expect(page.getByRole("link", { name: "Play again", exact: true })).toBeVisible();
});

test("a fresh policy document never loads CMP or analytics even with a saved grant", async ({ page }) => {
  const sent = await fixture(page, { granted: true }); await page.goto("/privacy");
  await expect(page.getByRole("heading", { name: "Privacy Policy", exact: true })).toBeVisible();
  expect(sent).toEqual([]); expect(await gaScripts(page).count()).toBe(0);
  expect(await page.locator("#hq-google-cmp").count()).toBe(0);
});

for (const theme of ["light", "dark", "christmas"]) for (const width of [320, 390, 1440]) test(`privacy controls fit and support keyboard access in ${theme} at ${width}px`, async ({ page }, info) => {
  await fixture(page, { region: "other" }); await page.setViewportSize({ width, height: 840 }); await page.goto("/");
  await page.evaluate(theme => localStorage.setItem("hard-quiz-theme", theme), theme); await page.reload();
  await expect(choices(page)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const panel = choices(page);
  const contrast = await panel.evaluate(element => {
    const style = getComputedStyle(element);
    const luminance = (color: string) => color.match(/[\d.]+/g)!.slice(0,3).map(Number).map(v=>v/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[0.2126,0.7152,0.0722][i],0);
    const text=luminance(style.color), background=luminance(style.backgroundColor);
    return (Math.max(text,background)+0.05)/(Math.min(text,background)+0.05);
  });
  expect(contrast).toBeGreaterThanOrEqual(4.5);
  for (const button of await panel.getByRole("button").all()) expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.screenshot({ path: info.outputPath(`privacy-${theme}-${width}.png`), fullPage: true });
  await panel.getByRole("button", { name: "Reject all" }).focus();
  await page.keyboard.press("Escape"); await expect(choices(page)).toHaveCount(0);
  expect(await gaScripts(page).count()).toBe(0);
});


test("one Accept all click records each optional purpose; one Reject all click withdraws them", async ({ page }) => {
  const sent = await fixture(page, { region: "other" });
  await page.goto("/");
  await expect(choices(page)).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("checkbox")).toHaveCount(0);
  expect(await eventNames(page)).toEqual([]);
  await choices(page).getByRole("button", { name: "Accept all", exact: true }).click();
  await expect(choices(page)).toHaveCount(0);
  await expect(gaScripts(page)).toHaveCount(1);
  await expect.poll(() => sent.length).toBe(2);
  expect(await page.evaluate(() => ({
    analytics: JSON.parse(localStorage.getItem("hq_privacy_v1")!),
    advertising: JSON.parse(localStorage.getItem("hq_adsterra_consent_v1")!),
  }))).toMatchObject({ analytics: { version: 1, measurement: true, analytics: true }, advertising: { version: 1, allowed: true } });
  await page.reload();
  await expect(choices(page)).toHaveCount(0);
  await page.getByRole("button", { name: "Privacy settings", exact: true }).click();
  await choices(page).getByRole("button", { name: "Reject all", exact: true }).click();
  await expect(choices(page)).toHaveCount(0);
  expect(await optionalKeys(page)).toEqual([]);
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem("hq_adsterra_consent_v1")!).allowed)).toBe(false);
  await page.reload();
  await expect(choices(page)).toHaveCount(0);
  expect(await gaScripts(page).count()).toBe(0);
});

for (const region of ["europe", "other"] as const) test(`reading stays unobstructed before choice and on a CMP message in ${region}`, async ({ page }) => {
  await fixture(page, { region });
  await page.goto("/blog/why-2-39-1-feels-more-cinematic");
  await expect(page.locator(".hq-article-prose")).toBeVisible();
  await page.locator(".hq-article-prose").click();
  const before = await page.evaluate(() => ({ top: scrollY, focused: document.activeElement?.tagName }));
  await page.waitForFunction(() => "__consentFixture" in window);
  await page.evaluate(() => (window as unknown as { __consentFixture: { message: () => void } }).__consentFixture.message());
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await page.evaluate(() => ({ top: scrollY, focused: document.activeElement?.tagName }))).toEqual(before);
  expect(await page.evaluate(() => (window as unknown as { __consentFixture: { proceeds: boolean[] } }).__consentFixture.proceeds)).toEqual([false]);
  if (region === "other") {
    expect(await choices(page).evaluate(element => {
      const main = document.querySelector("main")!.getBoundingClientRect();
      return { position: getComputedStyle(element).position, afterContent: element.getBoundingClientRect().top >= main.bottom };
    })).toEqual({ position: "static", afterContent: true });
    await choices(page).getByRole("button", { name: "Reject all", exact: true }).click();
  } else {
    await expect(choices(page)).toHaveCount(0);
  }
  await page.locator(".hq-article-cta").getByRole("link", { name: "Choose a game" }).click();
  await expect(page.getByRole("button", { name: "Play Movies", exact: true })).toBeEnabled();
});

test("a refusal during CMP loading is remembered when a late regional decision arrives", async ({ page }) => {
  const sent = await fixture(page, { region: "other", delayed: true });
  await page.goto("/");
  await page.getByRole("button", { name: "Privacy settings", exact: true }).click();
  await choices(page).getByRole("button", { name: "Reject all", exact: true }).click();
  await page.waitForFunction(() => "__consentFixture" in window);
  await page.evaluate(() => (window as unknown as { __consentFixture: { start: () => void } }).__consentFixture.start());
  await expect(choices(page)).toHaveCount(0);
  expect(sent).toEqual([]);
  expect(await gaScripts(page).count()).toBe(0);
  await page.reload();
  await page.waitForFunction(() => "__consentFixture" in window);
  await page.evaluate(() => (window as unknown as { __consentFixture: { start: () => void } }).__consentFixture.start());
  await expect(choices(page)).toHaveCount(0);
  expect(sent).toEqual([]);
});

test("native Google messaging is allowed only for a requested review", async ({ page }) => {
  await fixture(page);
  await page.goto("/");
  const message = async () => {
    await page.waitForFunction(() => "__consentFixture" in window);
    await page.evaluate(() => (window as unknown as { __consentFixture: { message: () => void } }).__consentFixture.message());
  };
  await expect(page.getByRole("button", { name: "Play Movies", exact: true })).toBeEnabled();
  await message();
  await page.getByRole("button", { name: "Privacy settings", exact: true }).click();
  await page.getByRole("button", { name: "Manage Google privacy choices", exact: true }).click();
  await message();
  await emit(page, {}, 2);
  await message();
  expect(await page.evaluate(() => (window as unknown as { __consentFixture: { proceeds: boolean[] } }).__consentFixture.proceeds)).toEqual([false, true, false]);
  expect(await gaScripts(page).count()).toBe(0);
});

for (const privacySignal of ["legacy-opt-out", "gpc"] as const) test(`a returning ${privacySignal} does not trigger a new footer request`, async ({ page }) => {
  await fixture(page, { region: "other", granted: true });
  await page.addInitScript(signal => {
    if (signal === "gpc") Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, get: () => true });
    else localStorage.setItem("hq_analytics_opt_out", "1");
  }, privacySignal);
  await page.goto("/");
  await expect.poll(() => page.evaluate(async () => (await import("/src/privacy/consent.ts")).getConsent().region)).toBe("other");
  await expect(choices(page)).toHaveCount(0);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await gaScripts(page).count()).toBe(0);
});
