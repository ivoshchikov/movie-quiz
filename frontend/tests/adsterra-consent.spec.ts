import { expect, test, type Page } from "@playwright/test";
import { mockConsent } from "./privacy-fixtures";
import { mockHumanBrowser, mockQuizApi } from "./fixtures";

const key = "hq_adsterra_consent_v1";
const consentModule = "/src/privacy/consent.ts";

async function state(page: Page) {
  return page.evaluate(async path => (await import(path)).getConsent(), consentModule);
}

async function setup(page: Page, region: "europe" | "other" = "other") {
  await mockHumanBrowser(page);
  await mockConsent(page, { region, granted: true });
  await mockQuizApi(page);
  await page.addInitScript(() => {
    if (window !== window.top) return;
    window.__gpp = (command, callback) => {
      if (command !== "addEventListener") return;
      window.addEventListener("fixture-gpp", event => {
        callback({ pingData: (event as CustomEvent).detail }, true);
      });
    };
    if (!localStorage.getItem("hq_privacy_v1")) localStorage.setItem("hq_privacy_v1", JSON.stringify({
      version: 1, at: Date.now(), measurement: true, analytics: true,
    }));
  });
}

async function signal(page: Page, applicableSections: number[], cmpDisplayStatus = "hidden") {
  await page.evaluate(({ applicableSections, cmpDisplayStatus }) => {
    window.dispatchEvent(new CustomEvent("fixture-gpp", { detail: {
      cmpStatus: "loaded", signalStatus: "ready", cmpDisplayStatus, applicableSections,
    } }));
  }, { applicableSections, cmpDisplayStatus });
}

test("live advertising requires a separate opt-in and settled provider signals, and respects subsequent GPP updates", async ({ page }) => {
  await setup(page);
  await page.goto("/");
  await expect.poll(async () => (await state(page)).status).toBe("ready");
  await signal(page, [-1]);
  expect(await state(page)).toMatchObject({ analytics: true, advertising: false, advertisingChoice: "unset" });
  await page.getByRole("button", { name: "Privacy settings", exact: true }).click();
  await page.getByRole("checkbox", { name: "Adsterra advertising" }).check();
  await page.getByRole("button", { name: "Save choices" }).click();
  expect(await state(page)).toMatchObject({ advertising: true, advertisingChoice: "accepted", analytics: false });
  for (const invalid of [[], [0], [8], [-1, 7]]) {
    await signal(page, invalid);
    expect((await state(page)).advertising).toBe(false);
  }
  await signal(page, [-1], "visible");
  expect((await state(page)).advertising).toBe(false);
  await page.reload();
  await expect.poll(async () => (await state(page)).status).toBe("ready");
  expect(await state(page)).toMatchObject({ advertisingChoice: "accepted", advertising: false });
  await signal(page, [-1]);
  expect((await state(page)).advertising).toBe(true);
  await page.getByRole("button", { name: "Privacy settings", exact: true }).click();
  expect((await state(page)).advertising).toBe(false);
  await page.getByRole("button", { name: "Reject all" }).click();
  expect(await state(page)).toMatchObject({ advertisingChoice: "declined", advertising: false });
});

test("TCF publisher analytics purposes never enable Adsterra in Europe", async ({ page }) => {
  await setup(page, "europe");
  await page.addInitScript(key => {
    if (window === window.top) localStorage.setItem(key, JSON.stringify({ version: 1, at: Date.now(), allowed: true }));
  }, key);
  await page.goto("/");
  await expect.poll(async () => (await state(page)).analytics).toBe(true);
  await signal(page, [-1]);
  expect(await state(page)).toMatchObject({ advertisingChoice: "accepted", advertising: false, region: "europe" });
});

test("a local grant expires while the page remains open", async ({ page }) => {
  await setup(page);
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  await page.clock.install();
  await page.goto("/");
  await expect.poll(async () => (await state(page)).status).toBe("ready");
  await page.evaluate(({ key, lifetime }) => {
    localStorage.setItem(key, JSON.stringify({ version: 1, at: Date.now() - lifetime + 60_000, allowed: true }));
    window.dispatchEvent(new StorageEvent("storage", { key }));
  }, { key, lifetime });
  await signal(page, [-1]);
  expect((await state(page)).advertising).toBe(true);
  await page.clock.fastForward(65_000);
  expect(await state(page)).toMatchObject({ advertisingChoice: "unset", advertising: false });
});

test("corrupt preferences and withdrawal from the policy page propagate to other tabs", async ({ page, context }) => {
  await setup(page);
  await page.goto("/");
  await expect.poll(async () => (await state(page)).status).toBe("ready");
  await signal(page, [-1]);
  const other = await context.newPage();
  await mockQuizApi(other);
  await other.goto("/privacy");
  const at = await page.evaluate(() => Date.now());
  await other.evaluate(({ key, at }) => localStorage.setItem(key, JSON.stringify({ version: 1, at, allowed: true })), { key, at });
  await expect.poll(() => state(page)).toMatchObject({ advertisingChoice: "accepted", advertising: true });
  await other.evaluate(key => localStorage.setItem(key, "{invalid"), key);
  await expect.poll(async () => (await state(page)).advertisingChoice).toBe("unset");
  await other.getByRole("button", { name: "Turn off advertising" }).click();
  await expect.poll(async () => (await state(page)).advertisingChoice).toBe("declined");
  expect((await state(page)).advertising).toBe(false);
});
