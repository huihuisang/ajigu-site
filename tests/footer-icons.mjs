import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";

const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const browser = await chromium.launch({
  channel: process.env.CI ? undefined : "chrome",
});
try {
  for (const route of [
    "/",
    "/dailyapod/",
    "/nameplate/about/zh-hans/",
    "/typenote/",
    "/tutu/",
    "/moodsk/",
    "/gosleep/",
    "/loglift/",
    "/macspacey/",
    "/walkbox/",
  ]) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(preview.origins.ajigu + route);
    await page.locator("footer").first().waitFor({ state: "attached" });
    assert.equal(
      await page
        .locator(
          ".footer-icon-play, .footer-icon-canvas, .footer-icon-controls, .footer-icon-fallback",
        )
        .count(),
      0,
      route,
    );
    assert.ok(await page.locator("footer a").count(), route);
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
      route,
    );
    assert.deepEqual(errors, [], route);
    await page.close();
  }
  console.log("Verified navigation and wave-free footers on the homepage and nine products.");
} finally {
  await browser.close();
  await preview.close();
}
