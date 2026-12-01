import { expect, test, type Locator, type Page } from "@playwright/test";
import { mockHumanBrowser, mockQuizApi } from "./fixtures";
import { gameAnswers, gameFixture } from "./game-fixtures";
import { mockConsent } from "./privacy-fixtures";

const article = "/blog/why-2-39-1-feels-more-cinematic";
const slot = (page: Page, placement: "display" | "native") =>
  page.locator(`[data-ad-placement="${placement}"][data-ad-mode="mock"]`);
const widths = [
  { width: 320, height: 700, theme: "dark" },
  { width: 375, height: 812, theme: "light" },
  { width: 390, height: 844, theme: "christmas" },
  { width: 768, height: 1024, theme: "light" },
  { width: 1440, height: 980, theme: "dark" },
] as const;

async function isolate(page: Page, baseURL: string) {
  // Page-level fixtures handle the database and CMP. Block all unhandled external traffic.
  const origin = new URL(baseURL).origin;
  await page.context().route("**/*", route =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort("blockedbyclient"));
  const network: string[] = [], errors: string[] = [];
  page.on("request", request => {
    const { hostname, pathname } = new URL(request.url());
    if (hostname === "bauval.org" || pathname.startsWith("/api/ads/frame/")) network.push(request.url());
  });
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    // Chromium reports deliberately blocked third-party assets as resource errors.
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource:")) errors.push(message.text());
  });
  return { network, errors };
}

async function checkOrder(above: Locator, below: Locator) {
  const upper = await above.boundingBox(), lower = await below.boundingBox();
  expect(upper).not.toBeNull();
  expect(lower).not.toBeNull();
  expect(upper!.y + upper!.height).toBeLessThanOrEqual(lower!.y + 1);
}

async function checkViewport(page: Page, ad: Locator) {
  await expect(ad).toHaveCount(1);
  await expect(ad.getByText("Advertisement", { exact: true })).toBeVisible();
  const bounds = await ad.boundingBox();
  const width = await page.evaluate(() => innerWidth);
  expect(bounds!.x).toBeGreaterThanOrEqual(-0.5);
  expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 0.5);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator('script[src^="https://bauval.org/"]')).toHaveCount(0);
}

async function screenshot(page: Page, before: Locator, placement: "display" | "native", width: number) {
  const size = width === 390 ? "mobile" : width === 1440 ? "desktop" : null;
  if (!size) return;
  const creativeBottom = await slot(page, placement).locator("[data-ad-creative]").evaluate(el => el.getBoundingClientRect().bottom + scrollY);
  await before.evaluate((el, bottom) => {
    const top = Math.max(el.getBoundingClientRect().top + scrollY - 16, bottom - innerHeight + 16);
    scrollTo({ top, behavior: "instant" });
  }, creativeBottom);
  const name = `adsterra-${placement}-${size}.png`;
  const path = test.info().outputPath(name);
  await page.screenshot({ animations: "disabled", path });
  await test.info().attach(name, { path, contentType: "image/png" });
}

for (const { width, height, theme } of widths) {
  test(`mock placements, primary links and fixed banner at ${width}px in ${theme}`, async ({ page, baseURL }) => {
    const requests = await isolate(page, baseURL!);
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addInitScript(value => localStorage.setItem("hard-quiz-theme", value), theme);
    await gameFixture(page, { size: 1, signedIn: width === 390 || width === 1440 });
    await page.goto("/");
    await page.getByRole("button", { name: "Play Movies", exact: true }).click();
    const answer = page.getByRole("button", { name: gameAnswers[0], exact: true });
    await expect(answer).toBeEnabled();
    await expect(page.locator("[data-ad-placement]")).toHaveCount(0);
    await answer.click();
    await expect(page.getByText("Correct! +1 point", { exact: true })).toBeVisible();
    await page.clock.runFor(1000);
    await expect(page).toHaveURL(/\/result$/);
    await page.clock.resume();
    const display = slot(page, "display");
    await checkViewport(page, display);
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const replay = page.getByRole("link", { name: "Play again", exact: true });
    const card = await page.locator(".hq-result-card").boundingBox();
    const displayBounds = await display.boundingBox();
    if (width >= 960) {
      expect(displayBounds!.x).toBeGreaterThanOrEqual(card!.x + card!.width + 20);
      expect(displayBounds!.y).toBe(card!.y);
    } else {
      await checkOrder(page.locator(".hq-result-card"), display);
    }
    const creative = await display.locator("[data-ad-creative]").boundingBox();
    expect(creative).toMatchObject({ width: 300, height: 250 });
    if (width < 960) expect(Math.abs(creative!.x + 150 - width / 2)).toBeLessThan(2);
    // A loader can report no fill after the result is already on screen.
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    const actions = page.locator(".hq-result-actions");
    const actionsPosition = () => actions.evaluate(el => {
      const rect = el.getBoundingClientRect();
      return { top: rect.top, left: rect.left };
    });
    const originalPosition = await actionsPosition();
    await display.evaluate(el => { el.style.display = "none"; });
    expect(await actionsPosition()).toEqual(originalPosition);
    await display.evaluate(el => { el.style.removeProperty("display"); });
    expect(await actionsPosition()).toEqual(originalPosition);
    await screenshot(page, page.locator(".hq-result-card"), "display", width);
    await replay.press("Enter");
    await expect(answer).toBeEnabled();
    await expect(page.locator("[data-ad-placement]")).toHaveCount(0);

    await page.goto(article);
    const cta = page.locator(".hq-article-cta");
    const native = slot(page, "native");
    await checkViewport(page, native);
    await checkOrder(page.locator(".hq-article-more"), cta);
    await checkOrder(page.locator(".hq-article-prose p").nth(1), native);
    await checkOrder(native, page.locator(".hq-article-more"));
    await checkOrder(native, page.locator(".hq-article-back").last());
    await screenshot(page, page.locator(".hq-article-header"), "native", width);
    await cta.getByRole("link", { name: "Choose a game" }).press("Enter");
    await expect(page.getByRole("button", { name: "Play Movies", exact: true })).toBeVisible();
    await expect(page.locator("[data-ad-placement]")).toHaveCount(0);
    expect(requests).toEqual({ network: [], errors: [] });
  });
}

test("every article has one Native immediately after its second body paragraph", async ({ page, baseURL }) => {
  test.setTimeout(60_000);
  const requests = await isolate(page, baseURL!);
  await mockQuizApi(page);
  await page.goto("/blog");
  const cards = page.locator(".hq-blog-card-link");
  await expect(cards.first()).toBeAttached();
  const paths = await cards.evaluateAll(links => links.map(link => link.getAttribute("href")!));
  for (const path of paths) {
    await page.goto(path);
    await expect(slot(page, "native")).toHaveCount(1);
    const position = await page.locator(".hq-article-ad").evaluate(container => {
      const paragraphs = Array.from(document.querySelectorAll(".hq-article-prose p"))
        .filter(paragraph => !container.contains(paragraph));
      return {
        immediatelyAfterSecond: paragraphs[1]?.nextElementSibling === container,
        precedingParagraphs: paragraphs.filter(paragraph =>
          paragraph.compareDocumentPosition(container) & Node.DOCUMENT_POSITION_FOLLOWING).length,
      };
    });
    expect(position, path).toEqual({ immediatelyAfterSecond: true, precedingParagraphs: 2 });
  }
  expect(requests).toEqual({ network: [], errors: [] });
});

test("article navigation and browser history preserve editorial metadata and one mock slot", async ({ page, baseURL }) => {
  const requests = await isolate(page, baseURL!);
  await mockQuizApi(page);
  await page.goto(article);
  const next = page.locator(".hq-article-more .hq-article-card").first();
  const nextPath = await next.getAttribute("href");
  expect(nextPath).toMatch(/^\/blog\//);
  const checkArticle = async (path: string) => {
    const canonical = "https://hard-quiz.com" + path;
    await expect(slot(page, "native")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical);
    const posting = await page.locator('script[type="application/ld+json"]').evaluateAll(tags =>
      tags.map(tag => JSON.parse(tag.textContent || "{}")).filter(data => data["@type"] === "BlogPosting"));
    expect(posting).toHaveLength(1);
    expect(posting[0]).toMatchObject({ headline: await page.locator("h1").innerText(), url: canonical });
  };
  await checkArticle(article);
  await next.click();
  await checkArticle(nextPath!);
  await page.goBack();
  await checkArticle(article);
  await page.reload();
  await checkArticle(article);
  await page.locator(".hq-article-back").last().press("Enter");
  await expect(page).toHaveURL(/\/blog\/?$/);
  await expect(page.locator("[data-ad-placement]")).toHaveCount(0);
  expect(requests).toEqual({ network: [], errors: [] });
});

test("explicit advertising refusal and withdrawal remove the article preview and preserve navigation", async ({ page, baseURL }) => {
  const requests = await isolate(page, baseURL!);
  await mockConsent(page, { region: "other" });
  await mockHumanBrowser(page);
  await mockQuizApi(page);
  await page.goto(article);
  const dialog = page.getByRole("dialog");
  const settings = page.getByRole("button", { name: "Privacy settings" });
  await dialog.getByRole("button", { name: "Reject all" }).click();
  await expect(slot(page, "native")).toHaveCount(0);
  await settings.click();
  await dialog.getByRole("checkbox", { name: "Adsterra advertising" }).check();
  await dialog.getByRole("button", { name: "Save choices" }).click();
  await checkViewport(page, slot(page, "native"));
  await settings.press("Enter");
  await dialog.getByRole("checkbox", { name: "Adsterra advertising" }).uncheck();
  await dialog.getByRole("button", { name: "Save choices" }).press("Enter");
  await expect(slot(page, "native")).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Choose your next game" })).toBeVisible();
  await expect(slot(page, "native")).toHaveCount(0);
  expect(requests).toEqual({ network: [], errors: [] });
});

test("independent placement switches preserve result and article actions", async ({ page, baseURL }) => {
  const requests = await isolate(page, baseURL!);
  await mockQuizApi(page);
  await page.addInitScript(() => localStorage.setItem("hq:quiz:last:guest", JSON.stringify({
    id: "ad-preview", playKey: "fixture", userId: null, categoryId: 1, difficultyId: 1,
    score: 5, elapsedSecs: 50, finishReason: "completed", saveStatus: "device",
  })));
  await page.goto("/result");
  await expect(page.getByRole("link", { name: "Play again" })).toBeVisible();
  await expect(slot(page, "display")).toHaveCount(process.env.VITE_ADSTERRA_DISPLAY_MODE === "off" ? 0 : 1);
  await page.goto(article);
  await expect(page.getByRole("heading", { name: "Choose your next game" })).toBeVisible();
  await expect(slot(page, "native")).toHaveCount(process.env.VITE_ADSTERRA_NATIVE_MODE === "off" ? 0 : 1);
  await expect(page.locator('[data-ad-mode="live"]')).toHaveCount(0);
  expect(requests).toEqual({ network: [], errors: [] });
});
