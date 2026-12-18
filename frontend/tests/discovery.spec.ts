import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { mockQuizApi } from "./fixtures";
import { pickFixture } from "./this-that-fixture";

const warmups = [
  ["movie-quiz", "A Trip to the Moon", "Arrival of a Train at La Ciotat", "Workers Leaving the Lumière Factory"],
  ["actor-quiz", "Tom Hanks", "Ben Affleck", "Idris Elba"],
  ["actress-quiz", "Emma Stone", "Amy Adams", "Lupita Nyong’o"],
  ["tv-series-quiz", "Terra X", "NOVA", "Planet Earth III"],
];

for (const [slug, ...answers] of warmups) test(slug + " warm-up keeps first guesses, resets and starts no session", async ({ page }) => {
  const calls = await mockQuizApi(page);
  await page.setViewportSize({ width: 320, height: 750 });
  await page.goto("/" + slug);
  const scope = page.locator("#warm-up");
  for (const [step, answer] of answers.entries()) {
    const choices = scope.getByRole("group");
    await expect(choices.getByRole("button")).toHaveCount(4);
    if (slug !== "tv-series-quiz" || step === 0) {
      const photo = scope.locator(".hq-category-example-image img");
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(200);
    }
    if (step === 0) {
      await choices.getByRole("button").filter({ hasNotText: answer }).first().click();
      await expect(scope.getByRole("status")).toContainText("The answer is");
    }
    await choices.getByRole("button", { name: answer, exact: true }).press("Enter");
    await expect(scope.getByRole("status")).toContainText("Correct");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    if (step < 2) await scope.getByRole("button", { name: "Next question" }).press("Enter");
  }
  await expect(scope.getByRole("status")).toContainText("2 out of 3");
  await scope.getByRole("button", { name: "Try again" }).click();
  await expect(scope).toContainText("0 / 3 correct");
  expect(calls.filter(c => c.name === "quiz_start")).toEqual([]);
});

test("pair practice stays local and resets with the board", async ({ page }) => {
  const d = await pickFixture(page);
  await page.goto("/this-or-that");
  const demo = page.locator(".hq-pair-demo");
  for (const name of ["Tom Hanks", "Ben Affleck", "Tom Hanks"]) await demo.getByRole("button", { name }).click();
  await expect(demo).toContainText("Tom Hanks won both matchups");
  await page.getByRole("radio", { name: "Actresses", exact: true }).click();
  await expect(demo).toContainText("Pair 1 of 3");
  await expect(demo).toContainText("Amy Adams");
  await expect(demo).not.toContainText("Tom Hanks");
  expect(d.games.size).toBe(0);
  expect(d.accepted).toBe(0);
});

test("live bank and difficulty example are distinct from the dated study", async ({ page }) => {
  await mockQuizApi(page);
  await page.goto("/actor-quiz");
  await expect(page.locator(".hq-bank-note")).toContainText("200 questions");
  await expect(page.locator(".hq-bank-note")).toContainText("leaves 4 lives");
  await page.getByRole("radio", { name: "Medium" }).click();
  await expect(page.locator(".hq-bank-note")).toContainText("leaves 2 lives");
  await page.getByRole("radio", { name: "Hard" }).click();
  await expect(page.locator(".hq-bank-note")).toContainText("is too late");
  await page.getByText("Compare all four categories and see the method").click();
  await expect(page.locator("#quiz-statistics")).toBeInViewport();
  await expect(page.locator("#quiz-statistics")).toContainText("4,481");
  const html = readFileSync("dist/how-to-play.html", "utf8");
  for (const stat of ["917 of 1,352", "13 of 90", "5 of 71"]) expect(html).toContain(stat);
});

test("Classic share copies a safe challenge when native share is unavailable", async ({ page }) => {
  await mockQuizApi(page);
  await page.addInitScript(() => {
    localStorage.setItem("hq:quiz:last:guest", JSON.stringify({ id: "stored-run", playKey: "private-play", userId: null,
      categoryId: 1, difficultyId: 1, rulesVersion: 2, score: 17, elapsedSecs: 83, finishReason: "exit", saveStatus: "device" }));
    Object.defineProperty(navigator, "share", { value: undefined });
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async (text: string) => { document.title = text; } } });
  });
  await page.goto("/result?ignored=private");
  await expect(page.getByText("Movies · Easy")).toBeVisible();
  await page.getByRole("button", { name: "Share result" }).click();
  await expect(page).toHaveTitle("I scored 17 points in Hard Quiz Classic · Movie quiz · Easy. Can you beat it? https://hard-quiz.com/movie-quiz");
});

test("sharing honours cancellation and works without clipboard access", async ({ page }) => {
  await mockQuizApi(page);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", { configurable: true, value: () => { throw new DOMException("cancel", "AbortError"); } });
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.goto("/how-to-play#quiz-statistics");
  const btn = page.getByRole("button", { name: "Share the comparison" });
  await btn.click();
  await expect(page.locator(".hq-share textarea")).toHaveCount(0);
  await page.evaluate(() => { Object.defineProperty(navigator,"share",{value:undefined}); });
  await btn.click();
  await expect(page.locator(".hq-share textarea")).toHaveValue(/https:\/\/hard-quiz.com\/how-to-play#quiz-statistics$/);
});

for (const slug of ["a-christmas-carol-movie-versions", "best-horror-movies-2026", "best-thriller-movies-2026", "is-whalefall-based-on-a-book"]) {
  test("reader round at 320px · " + slug, async ({ page }) => {
    const calls = await mockQuizApi(page);
    await page.setViewportSize({width:320,height:680});
    await page.goto("/blog/" + slug + "#reader-quiz");
    const quiz = page.locator("#reader-quiz");
    await expect(quiz).toBeInViewport();
    for (let i=0; i<3; i++) {
      if (i) await quiz.getByRole("button", { name: "Next question" }).click();
      await quiz.getByRole("group").getByRole("button").first().click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
    await expect(quiz.getByRole("status")).toContainText("First tries");
    expect(calls.some(c => c.name === "quiz_start")).toBe(false);
    expect(readFileSync("dist/blog/" + slug + ".html","utf8")).toContain('id="reader-quiz"');
  });
}

test("thriller calculator handles a break, midnight and incomplete times", async ({ page }) => {
  await mockQuizApi(page);
  await page.goto("/blog/best-thriller-movies-2026");
  const planner = page.locator(".hq-end-time");
  await expect(planner.getByRole("status")).toContainText("110 minutes");
  await expect(planner.getByRole("link")).toHaveCount(2);
  await planner.getByLabel("Start").fill("23:00");
  await planner.getByLabel("Finish by").fill("00:48");
  await expect(planner.getByRole("status")).toContainText("98 minutes for the film (finish tomorrow)");
  await expect(planner.getByRole("link")).toHaveText("Apex");
  await planner.getByLabel("Breaks").selectOption("15");
  await expect(planner.getByRole("status")).toContainText("None fit");
  await planner.getByLabel("Finish by").fill("");
  await expect(planner.getByRole("status")).toContainText("Enter both times");
  await expect(planner.getByRole("link")).toHaveCount(0);
});
