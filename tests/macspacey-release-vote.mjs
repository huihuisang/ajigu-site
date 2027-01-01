import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";
import labels from "../apps/ajigu/src/products/macspacey/content/launch.json" with { type: "json" };

const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const root = preview.origins.ajigu + "/macspacey/";
const browser = await chromium.launch({
  headless: true,
  channel: process.env.CI ? undefined : "chrome",
});
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  const href = "https://www.creem.io/product/prod_1mBqmblLmGvrN4Wh9F4J7w";
  await page.clock.setFixedTime(new Date("2027-01-02T00:00:00Z"));
  await page.addInitScript(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (value) => {
          window.copied = value;
        },
      },
    }),
  );
  for (const [locale, { buy }] of Object.entries(labels)) {
    await page.goto(root + (locale === "en" ? "" : locale.toLowerCase() + "/"));
    const link = page.locator(`a[href="${href}"]`).first();
    await expect(link).toBeVisible();
    await expect(link).toContainText(buy);
    await expect(link.locator("[data-sale]")).toBeVisible();
    await expect(link.locator("[data-sale]")).toContainText(/9[.,]99/);
    const ticket = page.locator("button[data-launch]").first();
    await ticket.click();
    await expect(ticket).toHaveAttribute("data-state", "copied");
    assert.equal(await page.evaluate(() => window.copied), "MACSTART");
    await page.evaluate(() => {
      navigator.clipboard.writeText = async () => {
        throw new Error("denied");
      };
    });
    await ticket.click();
    await expect(ticket).toHaveAttribute("data-state", "manual");
    assert.equal(await page.evaluate(() => window.getSelection().toString()), "MACSTART");
    await expect(page.locator("#release-vote")).toHaveCount(0);
    await expect(page.locator("[data-launch]").first()).toBeVisible();
    await expect(page.locator("[data-launch]").first()).toContainText("MACSTART");
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      locale,
    );
  }
  await page.clock.setFixedTime(new Date("2027-01-16T12:00:00Z"));
  await page.goto(root);
  await expect(page.locator("[data-launch]:visible")).toHaveCount(0);
  await expect(page.locator("[data-sale]:visible")).toHaveCount(0);
  await expect(page.locator(".buy .regular").first()).toHaveText("$14.99");
  const noJS = await browser.newPage({ javaScriptEnabled: false });
  await noJS.goto(root);
  await expect(noJS.locator("[data-launch]:visible")).toHaveCount(0);
  await expect(noJS.locator("#download a").first()).toBeVisible();
  await expect(noJS.locator(`a[href="${href}"]`).first()).toBeVisible();
  console.log("MacSpacey checkout, promotion expiry and no-script fallback passed.");
} finally {
  await browser.close();
  await preview.close();
}
