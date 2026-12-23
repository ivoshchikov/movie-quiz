import { test, expect, type Page } from "@playwright/test";
import { readFileSync, existsSync, mkdtempSync, mkdirSync, copyFileSync, symlinkSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { mockQuizApi } from "./fixtures";

const articles = [
  { slug: "august-2025-new-movies-guide", title: "August 2025 Movie Releases: 7 Picks (US)", date: "2025-08-13", social: "/blog-assets/original/archive-august-2025-social.webp", films: 7 },
  { slug: "september-2025-new-movies-guide", title: "September 2025 Movie Releases: 9 Picks (US)", date: "2025-09-01", social: "/blog-assets/original/archive-september-2025-social.webp", films: 9 },
  { slug: "why-2-39-1-feels-more-cinematic", title: "Why 2.39:1 Feels More Cinematic", date: "2025-08-15", social: "/blog-assets/original/scope-guide-social.webp", films: 0 },
];
const relatedTitle = "Mystery Movies Under 100 Minutes for a Short Movie Night";
const url = (index: number) => "/blog/" + articles[index].slug;
async function open(page: Page, index = 0, suffix = "") {
  const calls = await mockQuizApi(page);
  await page.goto(url(index) + suffix);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(articles[index].title);
  return calls;
}
async function structuredArticle(page: Page) {
  return page.locator('script[type="application/ld+json"]').evaluateAll(elements => elements.map(element => JSON.parse(element.textContent || "{}")).filter(item => item["@type"] === "BlogPosting"));
}

test("every article opens off-site links in a new tab", async ({ page }) => {
  test.setTimeout(60_000);
  await mockQuizApi(page);
  await page.goto("/blog");
  const cards = page.locator(".hq-blog-card-link");
  await expect(cards.first()).toBeAttached();
  const urls = await cards.evaluateAll(elements => elements.map(element => (element as HTMLAnchorElement).href));

  for (const articleUrl of urls) {
    await page.goto(articleUrl);
    const article = page.locator(".hq-article");
    await expect(article).toBeAttached();
    const incorrect = await article.locator("a[href]").evaluateAll(elements => {
      const siteHosts = new Set([location.hostname, "hard-quiz.com", "www.hard-quiz.com"]);
      return (elements as HTMLAnchorElement[]).filter(link => {
        const destination = new URL(link.href);
        const offSite = ["http:", "https:"].includes(destination.protocol) && !siteHosts.has(destination.hostname);
        if (offSite) {
          return link.target !== "_blank" || !link.relList.contains("noopener") || !link.relList.contains("noreferrer");
        }
        return link.target !== "" && link.target !== "_self";
      }).map(link => ({ href: link.getAttribute("href"), target: link.target, rel: link.rel }));
    });
    expect(incorrect, articleUrl).toEqual([]);
  }
});

test("a source opens a separate tab and leaves the article open", async ({ page, context }) => {
  await open(page);
  const articleUrl = page.url();
  const source = page.locator(".hq-article-sources a").first();
  const destination = new URL((await source.getAttribute("href"))!, articleUrl);
  await context.route(url => url.origin === destination.origin, route =>
    route.fulfill({ contentType: "text/html", body: "<h1>Source fixture</h1>" }));
  const [newTab] = await Promise.all([context.waitForEvent("page"), source.click()]);
  await expect(newTab).toHaveURL(destination.href);
  expect(await newTab.evaluate(() => window.opener === null)).toBe(true);
  await expect(page).toHaveURL(articleUrl);
  await newTab.close();
});

test("December calendar distinguishes wide openings, previews and limited runs on a phone", async ({ page }) => {
  await mockQuizApi(page);
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/blog/december-2026-movie-releases");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("December 2026 Movie Releases: US Theater Dates");
  const table = page.getByRole("table", { name: "Selected U.S. theatrical openings and special screenings" });
  await expect(table.locator("tbody tr")).toHaveCount(10);
  const dune = table.getByRole("row").filter({ hasText: "Dune: Part Three" });
  const lookBack = table.getByRole("row").filter({ hasText: "Look Back" });
  await expect(dune.locator("time").first()).toHaveAttribute("datetime", "2026-12-18");
  await expect(dune.locator('time[datetime="2026-12-14"]')).toHaveCount(1);
  await expect(dune.locator('time[datetime="2026-12-15"]')).toHaveCount(1);
  await expect(lookBack).toContainText("Select theaters");
  await expect(lookBack.locator("time").first()).toHaveAttribute("datetime", "2026-12-30");
  await expect(lookBack.locator("time").last()).toHaveAttribute("datetime", "2027-01-15");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await dune.getByRole("link", { name: "Dune: Part Three", exact: true }).click();
  await expect(page).toHaveURL(/#dune-part-three$/);
  await expect(page.getByRole("heading", { name: "Dune: Part Three", exact: true })).toBeFocused();
  await expect(page.getByRole("link", { name: "CC0 1.0", exact: true })).toHaveAttribute("target", "_blank");
});

for (const [index, article] of articles.entries()) {
  test(article.slug + " has a clear header, true dates, contents and official sources", async ({ page }) => {
    const calls = await open(page, index);
    await expect(page.locator(".hq-article-meta time").first()).toHaveAttribute("datetime", article.date);
    await expect(page.locator(".hq-article-meta")).toContainText("Updated Nov 21, 2026");
    await expect(page.locator(".hq-article-meta")).toContainText(/~[1-9]\d* min read/);
    await expect(page.locator(".hq-article-topic")).toHaveText(article.films ? "Movie guides" : "Explainers");
    await expect(page.getByRole("complementary", { name: "Archive notice" })).toHaveCount(article.films ? 1 : 0);
    if (article.films) await expect(page.locator(".hq-article-archive")).toContainText("Dates are historical");
    const contents = page.getByRole("navigation", { name: "Article contents" });
    await contents.locator("summary").click();
    const targets = await contents.getByRole("link").evaluateAll(elements => elements.map(element => (element as HTMLAnchorElement).hash.slice(1)));
    expect(targets.length).toBe(article.films ? article.films + 3 : 7);
    for (const id of targets) await expect(page.locator('[id="' + id + '"]')).toHaveCount(1);
    const sources = page.locator(".hq-article-sources a");
    expect(await sources.count()).toBeGreaterThanOrEqual(3);
    for (const link of await sources.all()) expect(await link.getAttribute("href")).toMatch(/^https:\/\//);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    expect(calls).toEqual([]);
  });

  test(article.slug + " has the same clean SEO after JavaScript starts", async ({ page }) => {
    await open(page, index, "/?utm_source=fixture#sources");
    const canonical = "https://hard-quiz.com" + url(index);
    await expect(page).toHaveTitle(article.title + " | Hard Quiz");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    const image = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(new URL(image!).origin).toBe("https://hard-quiz.com");
    expect(new URL(image!).pathname).toBe(article.social);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", image!);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
    const json = await structuredArticle(page);
    expect(json).toHaveLength(1);
    expect(json[0]).toMatchObject({ headline: article.title, url: canonical, datePublished: article.date, dateModified: "2026-11-21", publisher: { name: "Hard Quiz" } });
    expect(json[0].author).toBeUndefined();
  });
}

test("release overviews link to all seven and nine films and reuse the same release dates", async ({ page }) => {
  await mockQuizApi(page);
  for (const [index, article] of articles.slice(0, 2).entries()) {
    await page.goto(url(index));
    const rows = page.locator(".hq-release-index tbody tr");
    await expect(rows).toHaveCount(article.films);
    await expect(page.locator(".hq-movie")).toHaveCount(article.films);
    for (const row of await rows.all()) {
      const hash = await row.getByRole("link").getAttribute("href");
      const movie = page.locator(".hq-movie").filter({ has: page.locator(hash!) });
      await expect(movie.locator("time")).toHaveAttribute("datetime", (await row.locator("time").getAttribute("datetime"))!);
    }
  }
});

test("the archived guides have verified directors, cast, titles and spoiler-free premises", async ({ page }) => {
  await open(page);
  await expect(page.getByRole("region", { name: "Nobody 2", exact: true })).toContainText("Timo Tjahjanto");
  await expect(page.getByRole("heading", { name: "Freakier Friday", exact: true })).toBeAttached();
  await expect(page.getByRole("region", { name: "Honey Don't!", exact: true })).toContainText("Aubrey Plaza, Chris Evans, Charlie Day");
  await expect(page.getByRole("region", { name: "Ne Zha II", exact: true })).toContainText("English-language version");
  await expect(page.getByRole("region", { name: "Ne Zha II", exact: true }).locator("time")).toHaveAttribute("datetime", "2025-08-22");
  await page.goto(url(1));
  await expect(page.getByRole("region", { name: "HIM", exact: true })).toContainText("young quarterback");
  await expect(page.getByRole("region", { name: "HIM", exact: true })).toContainText("Monkeypaw Productions");
  await expect(page.getByRole("region", { name: "The Long Walk", exact: true })).toContainText("Cooper Hoffman, David Jonsson, Mark Hamill");
  await expect(page.getByRole("region", { name: "Gabby's Dollhouse: The Movie", exact: true })).toContainText("Ryan Crego");
  await expect(page.getByRole("heading", { name: "Spinal Tap II: The End Continues", exact: true })).toBeAttached();
  await expect(page.locator(".hq-article-prose")).not.toContainText(/\bTBA\b|\bTBD\b|Blumhouse|supernatural-family|box.office forecast/i);
});

test("direct sections, keyboard contents and browser history retain usable focus", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, 0, "#nobody-2");
  const nobody = page.getByRole("heading", { name: "Nobody 2", exact: true });
  await expect(nobody).toBeInViewport(); await expect(nobody).toBeFocused();
  await page.reload(); await expect(nobody).toBeFocused();
  const contents = page.getByRole("navigation", { name: "Article contents" });
  await contents.locator("summary").focus(); await page.keyboard.press("Enter");
  const link = contents.getByRole("link", { name: "Weapons", exact: true });
  await link.focus(); expect(await link.evaluate(element => getComputedStyle(element).outlineStyle)).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#weapons$/);
  await expect(page.getByRole("heading", { name: "Weapons", exact: true })).toBeFocused();
  await page.goBack(); await expect(nobody).toBeInViewport(); await expect(nobody).toBeFocused();
  await page.goForward(); await expect(page.getByRole("heading", { name: "Weapons", exact: true })).toBeInViewport();
});

test("the explainer compares one image early, keeps shapes intact, and explains the capture math", async ({ page }) => {
  await open(page, 2);
  const panels = page.locator(".hq-frame-pair img");
  await expect(panels).toHaveCount(2);
  expect(await panels.nth(0).getAttribute("src")).toBe(await panels.nth(1).getAttribute("src"));
  const wide = await panels.nth(0).boundingBox(), narrow = await panels.nth(1).boundingBox();
  expect(wide!.width / wide!.height).toBeCloseTo(2.39, 2);
  expect(narrow!.width / narrow!.height).toBeCloseTo(1.778, 2);
  expect(wide!.height).toBeCloseTo(narrow!.height, 0);
  expect(wide!.y).toBeLessThan((await page.locator("#what-scope-means").boundingBox())!.y);
  for (const panel of await panels.all()) expect(await panel.evaluate(element => getComputedStyle(element).objectFit)).toBe("cover");
  await expect(page.locator("#scope-today + ul")).toContainText("Expanding a full 4:3 image by 2 gives about 2.67:1");
  await expect(page.locator(".hq-optics figcaption")).toContainText("Schematic illustrations");
  await expect(page.locator(".hq-optics [role=img]")).toHaveCount(2);
});

test("related articles use a common topic on movie guides and explainers", async ({ page }) => {
  await open(page);
  await expect(page.getByRole("heading", { name: "Related articles", exact: true })).toBeVisible();
  await expect(page.locator(".hq-article-card")).toHaveCount(2);
  await page.locator(".hq-article-card").filter({ hasText: relatedTitle }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(relatedTitle);
  const json = await structuredArticle(page); expect(json).toHaveLength(1); expect(json[0].headline).toBe(relatedTitle);
  await page.goto(url(2));
  await expect(page.getByRole("heading", { name: "Related articles", exact: true })).toBeVisible();
  const related = page.locator(".hq-article-card");
  await expect(related).toHaveCount(2);
  await expect(related.and(page.locator('a[href="/blog/directors-cut-vs-theatrical-cut"]'))).toHaveCount(1);
  await expect(related.and(page.locator('a[href="/blog/imax-vs-standard-cinema"]'))).toHaveCount(1);
  await expect(page.locator(".hq-article-prose").getByRole("link", { name: "guide to finding a movie from a frame or scene" })).toHaveAttribute("href", "/blog/find-a-movie-you-cant-remember");
});

test("Back restores an unfragmented article's reading position after a related link", async ({ page }) => {
  await open(page);
  const related = page.locator(".hq-article-card").filter({ hasText: relatedTitle });
  await related.scrollIntoViewIfNeeded();
  await related.evaluate(link => link.addEventListener("click", () => {
    document.documentElement.dataset.articleClickScroll = String(scrollY);
  }, { once: true }));
  await related.click();
  const position = await page.evaluate(() => Number(document.documentElement.dataset.articleClickScroll));
  expect(position).toBeGreaterThan(1000);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(relatedTitle);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(articles[0].title);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(position, 0);
  await expect(related).toBeInViewport();
});

test("a configured origin agrees across generated article metadata, RSS and sitemap", () => {
  const sandbox = mkdtempSync(path.join(tmpdir(), "hq-origin-"));
  const temp = path.join(sandbox, "frontend");
  const origin = "https://quiz.example.test";
  try {
    mkdirSync(path.join(temp, "dist"), { recursive: true });
    copyFileSync(path.resolve("index.html"), path.join(temp, "dist/index.html"));
    copyFileSync(path.resolve("vercel.json"), path.join(temp, "vercel.json"));
    symlinkSync(path.resolve("src"), path.join(temp, "src"), "dir");
    symlinkSync(path.resolve("node_modules"), path.join(temp, "node_modules"), "dir");
    symlinkSync(path.resolve("public"), path.join(temp, "public"), "dir");
    symlinkSync(path.resolve("../docs"), path.join(sandbox, "docs"), "dir");
    execFileSync(process.execPath, [path.resolve("scripts/generate-seo.cjs"), "dist"], { cwd: temp, env: { ...process.env, VITE_SITE_URL: origin }, stdio: "pipe" });
    for (const article of articles) {
      const html = readFileSync(path.join(temp, "dist/blog/" + article.slug + ".html"), "utf8");
      expect(html).toContain('rel="canonical" href="' + origin + '/blog/' + article.slug + '"');
      expect(html).toContain('property="og:url" content="' + origin + '/blog/' + article.slug + '"');
      expect(html).toContain('property="og:image" content="' + origin + article.social + '"');
      const structured = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1])).find(item => item["@type"] === "BlogPosting");
      expect(structured.publisher.url).toBe(origin);
      expect(structured.url).toBe(origin + "/blog/" + article.slug);
      for (const file of ["feed.xml", "sitemap.xml"]) expect(readFileSync(path.join(temp, "dist/" + file), "utf8")).toContain(origin + "/blog/" + article.slug);
    }
  } finally { rmSync(sandbox, { recursive: true, force: true }); }
});

test("a failed image reserves its space, stops requests and resets on article navigation", async ({ page }) => {
  await mockQuizApi(page);
  let requests = 0;
  await page.route("**/*bad-guys-2*.webp", route => { requests++; return route.abort(); });
  await page.goto(url(0));
  const figure = page.getByRole("region", { name: "The Bad Guys 2", exact: true }).locator("figure");
  await figure.scrollIntoViewIfNeeded();
  await expect(figure.getByRole("img", { name: /Image unavailable/ })).toBeVisible();
  const box = await figure.locator(".hq-article-image").boundingBox();
  expect(box!.width / box!.height).toBeCloseTo(2 / 3, 2);
  await page.locator(".hq-article-card").filter({ hasText: relatedTitle }).click();
  await page.locator(".hq-article-image").first().scrollIntoViewIfNeeded();
  const replacement = page.locator(".hq-article-image img").first();
  await expect(replacement).toHaveAttribute("src", "/blog-assets/mystery-movies-under-100-minutes.webp");
  await expect.poll(() => replacement.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator(".hq-article-image img").first()).toHaveAttribute("decoding", "async");
  await expect(page.locator(".hq-article-image-fallback")).toHaveCount(0);
  expect(requests).toBe(1);
});

test("failed comparison images preserve both ratios and still explain the example", async ({ page }) => {
  await mockQuizApi(page);
  await page.route("**/tears-of-steel-conversation*.webp", route => route.abort());
  await page.goto(url(2));
  await expect(page.locator(".hq-frame-pair .hq-article-image-fallback")).toHaveCount(2);
  await expect(page.locator(".hq-frame-comparison figcaption")).toContainText("The source frame is 2.40:1");
  const boxes = await page.locator(".hq-frame-pair .hq-article-image").all();
  expect((await boxes[0].boundingBox())!.width / (await boxes[0].boundingBox())!.height).toBeCloseTo(2.39, 2);
});

test("reading estimates follow rendered prose and agree with the collection", async ({ page }) => {
  await open(page, 1);
  const values = await page.evaluate(async () => {
    const { posts } = await import(new URL("/src/blog/index.ts", location.origin).href);
    const { estimateReadingMinutes } = await import(new URL("/src/blog/reading.ts", location.origin).href);
    return { minutes: posts.map((post: { readingMinutes: number }) => post.readingMinutes), short: estimateReadingMinutes("words ".repeat(100)), long: estimateReadingMinutes("words ".repeat(601)) };
  });
  expect(values.short).toBe(1); expect(values.long).toBe(4);
  const text = await page.locator(".hq-article-meta").innerText();
  await page.getByRole("link", { name: "← Back to blog" }).first().click();
  const card = page.locator(".hq-blog-card").filter({ hasText: articles[1].title });
  const minutes = (await card.innerText()).match(/~\d+ min read/)![0];
  expect(text).toContain(minutes);
  expect(values.minutes.every((value: number) => value > 0 && Number.isInteger(value))).toBe(true);
});

test("editorial data checks reject impossible update dates, duplicate sections and unsafe sources", async ({ page }) => {
  await open(page);
  const failures = await page.evaluate(async () => {
    const { posts } = await import(new URL("/src/blog/index.ts", location.origin).href);
    const { validateBlogPosts } = await import(new URL("/src/blog/presentation.ts", location.origin).href);
    const failures: string[] = [];
    for (const change of [{ modified: "2026-02-30" }, { modified: "2024-01-01" }, { contents: [{ id: "one", label: "One" }, { id: "one", label: "Again" }] }, { sources: [{ label: "Unsafe", url: "javascript:alert(1)" }] }]) {
      try { validateBlogPosts([{ ...posts[0], ...change }]); } catch (error) { failures.push(String(error)); }
    }
    return failures;
  });
  expect(failures).toHaveLength(4);
});

for (const missing of ["not-a-real-article", "nested/missing", "_not-found.html"]) test("unknown article " + missing + " remains a readable noindex page", async ({ page }) => {
  await mockQuizApi(page); await page.goto("/blog/" + missing);
  await expect(page).toHaveURL("http://localhost:5173/blog/" + missing);
  await expect(page.getByRole("heading", { name: "Article not found", exact: true })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  expect(await structuredArticle(page)).toEqual([]);
  await page.getByRole("link", { name: "Back to blog", exact: true }).click();
  await expect(page).toHaveURL("http://localhost:5173/blog");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "index, follow");
});

test("article actions explain guest access and do not start a quiz or Daily attempt", async ({ page }) => {
  const calls = await open(page);
  await expect(page.locator(".hq-article-cta")).toContainText("Classic, Time Attack, This or That or Daily.");
  await page.getByRole("link", { name: "Choose a game", exact: true }).click();
  await expect(page.getByRole("button", { name: "Play Movies", exact: true })).toBeVisible();
  await page.getByRole("radio", { name: "Daily", exact: true }).click(); await page.getByRole("link", { name: "Play Daily", exact: true }).click();
  await expect(page).toHaveURL("http://localhost:5173/daily");
  expect(calls.filter(call => ["quiz_start", "daily_begin", "submit_daily_answer", "quiz_finish"].includes(call.name))).toEqual([]);
});

for (const size of [{ width: 1440, height: 900 }, { width: 768, height: 1024 }, { width: 390, height: 844 }, { width: 320, height: 568 }, { width: 844, height: 390 }]) {
  for (const [index, article] of articles.entries()) test(article.slug + " reflows at " + size.width + "x" + size.height, async ({ page }) => {
    await page.setViewportSize(size); await open(page, index);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator(".hq-article-contents summary").click();
    for (const link of await page.locator(".hq-article-contents a").all()) expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    if (article.films) {
      const poster = await page.locator(".hq-movie-poster").first().boundingBox();
      expect(poster!.width).toBeLessThanOrEqual(190);
      expect((await page.locator(".hq-movie-heading").first().boundingBox())!.y).toBeLessThan(poster!.y);
    } else {
      const round = await page.locator(".hq-optics-lights:not(.hq-optics-ovals) span").first().boundingBox();
      const oval = await page.locator(".hq-optics-ovals span").first().boundingBox();
      expect(round!.width / round!.height).toBeCloseTo(1, 2);
      expect(oval!.height / oval!.width).toBeCloseTo(2, 2);
    }
    for (const link of await page.locator(".hq-article-actions a").all()) { await link.scrollIntoViewIfNeeded(); expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44); }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  });
}

test("large text reflows in the smallest layout without clipping facts, comparison or actions", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 }); await mockQuizApi(page);
  for (const [index] of articles.entries()) {
    await page.goto(url(index));
    await page.addStyleTag({ content: ".hq-article-prose, .hq-movie-facts, .hq-release-index th, .hq-release-index td { font-size: 26px !important } .hq-article h1 { font-size: 42px !important } .hq-article-meta { font-size: 24px !important }" });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(articles[index].title);
    await page.getByRole("link", { name: "Choose a game", exact: true }).scrollIntoViewIfNeeded();
    await expect(page.getByRole("link", { name: "Choose a game", exact: true })).toBeInViewport();
  }
});

test("generated articles are complete without JavaScript, preserve RSS URLs, and route unknown articles to HTTP 404", async ({ browser }) => {
  test.skip(!existsSync(path.resolve("dist/blog/" + articles[0].slug + ".html")), "The build job checks generated article HTML.");
  const routes = JSON.parse(readFileSync(path.resolve("vercel.json"), "utf8")).routes as { has?: unknown; src?: string; dest?: string; status?: number; headers?: Record<string, string> }[];
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.route("**/assets/**", route => route.abort());
  await page.route("**/storage/**", route => route.abort());
  await page.route("http://localhost:5173/blog/**", route => {
    const pathname = new URL(route.request().url()).pathname;
    const rule = routes.find(rule => !rule.has && rule.src && new RegExp(rule.src).test(pathname));
    if (!rule?.dest) return route.abort();
    const destination = pathname.replace(new RegExp(rule.src!), rule.dest);
    return route.fulfill({ status: rule.status || 200, contentType: "text/html", body: readFileSync(path.resolve("dist" + destination), "utf8") });
  });
  for (const [index, article] of articles.entries()) {
    await page.goto(url(index));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(article.title);
    await expect(page.locator(".hq-movie")).toHaveCount(article.films);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://hard-quiz.com" + url(index));
    const json = await structuredArticle(page); expect(json).toHaveLength(1); expect(json[0].datePublished).toBe(article.date);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    expect(readFileSync(path.resolve("dist/feed.xml"), "utf8")).toContain("https://hard-quiz.com" + url(index));
    const redirect = routes.find(rule => !rule.has && rule.src && new RegExp(rule.src).test(url(index) + ".html"));
    expect(redirect?.status).toBe(301);
    const sitemap = readFileSync(path.resolve("dist/sitemap.xml"), "utf8");
    expect(sitemap).toContain("<loc>https://hard-quiz.com" + url(index) + "</loc><lastmod>2026-11-21</lastmod>");
    await expect(page.locator(".hq-article-sources a").first()).toBeVisible();
  }
  await page.setViewportSize({ width: 320, height: 900 });
  const cutsPath = "/blog/directors-cut-vs-theatrical-cut";
  expect((await page.goto(cutsPath))!.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Director’s Cut vs. Theatrical Cut: Which Version Should You Watch?");
  await expect(page.getByRole("table").locator("tbody tr")).toHaveCount(3);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://hard-quiz.com" + cutsPath);
  const cutsJson = await structuredArticle(page);
  expect(cutsJson).toHaveLength(1);
  expect(cutsJson[0]).toMatchObject({ datePublished: "2026-12-23", url: "https://hard-quiz.com" + cutsPath });
  await expect(page.getByAltText(/^Original diagram of two film timelines/)).toHaveAttribute("src", "/blog-assets/directors-cut-vs-theatrical-cut.svg");
  await expect(page.locator(".hq-article-sources a").first()).toHaveAttribute("target", "_blank");
  expect(readFileSync(path.resolve("dist/feed.xml"), "utf8")).toContain("https://hard-quiz.com" + cutsPath);
  expect(readFileSync(path.resolve("dist/sitemap.xml"), "utf8")).toContain("<loc>https://hard-quiz.com" + cutsPath + "</loc>");

  const response = await page.goto("/blog/not-a-real-article");
  expect(response!.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Article not found", exact: true })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  expect(await structuredArticle(page)).toEqual([]);
  await context.close();
});
