import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";

const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const browser = await chromium.launch({ channel: process.env.CI ? undefined : "chrome" });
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
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(preview.origins.ajigu + route);
    const canvas = page.locator(".footer-icon-canvas");
    assert.equal(await canvas.count(), 1, route);
    const count = Number(await page.locator(".footer-icon-play").getAttribute("data-item-count"));
    assert.equal(count, route === "/" ? 9 : route === "/dailyapod/" ? 7 : 6, route);
    await canvas.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => {
      const canvas = document.querySelector(".footer-icon-canvas");
      const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
      return pixels.some((value, index) => index % 4 === 3 && value > 0);
    });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
      route,
    );
    const before = await canvas.evaluate((item) => item.toDataURL());
    await page.locator(".footer-icon-controls button").click();
    await page.waitForFunction(
      (prior) => document.querySelector(".footer-icon-canvas").toDataURL() !== prior,
      before,
    );
    assert.deepEqual(errors, [], route);
    await page.close();
  }
  const reduced = await browser.newPage({
    viewport: { width: 320, height: 844 },
    reducedMotion: "reduce",
  });
  await reduced.goto(preview.origins.ajigu + "/dailyapod/");
  const canvas = reduced.locator(".footer-icon-canvas");
  await canvas.scrollIntoViewIfNeeded();
  await reduced.waitForFunction(() => {
    const canvas = document.querySelector(".footer-icon-canvas");
    return canvas
      .getContext("2d")
      .getImageData(0, 0, canvas.width, canvas.height)
      .data.some((value, index) => index % 4 === 3 && value > 0);
  });
  assert.equal(await reduced.locator(".footer-icon-controls").isVisible(), false);
  const still = await canvas.evaluate((item) => item.toDataURL());
  await reduced.waitForTimeout(500);
  assert.equal(await canvas.evaluate((item) => item.toDataURL()), still);
  await reduced.goto(preview.origins.ajigu + "/dailyapod/guides/what-is-apod/");
  assert.equal(await reduced.locator(".footer-icon-play").count(), 0);
  await reduced.close();
  const noScript = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 844 },
  });
  await noScript.goto(preview.origins.ajigu + "/dailyapod/");
  assert.equal(await noScript.locator(".footer-icon-fallback span").count(), 7);
  await noScript.goto(preview.origins.ajigu + "/");
  assert.equal(await noScript.locator(".footer-icon-fallback img").count(), 9);
  const iconSources = await noScript
    .locator(".footer-icon-fallback img")
    .evaluateAll((items) => items.map((item) => item.getAttribute("src")));
  assert.equal(new Set(iconSources).size, iconSources.length);
  assert.equal(await noScript.locator(".footer-icon-controls").isVisible(), false);
  await noScript.close();
  console.log(
    "Footer icons passed: the homepage and nine products, interaction, responsive layout and reduced motion.",
  );
} finally {
  await browser.close();
  await preview.close();
}
