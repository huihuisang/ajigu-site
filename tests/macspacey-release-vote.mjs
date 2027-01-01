// Build with PUBLIC_MACSPACEY_RELEASE_VOTE=1. This UI test intercepts requests locally.
import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";
import labels from "../apps/ajigu/src/products/deskdeck/content/release-vote.json" with { type: "json" };

const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const root = preview.origins.ajigu + "/macspacey/";
const browser = await chromium.launch({
  headless: true,
  channel: process.env.CI ? undefined : "chrome",
});
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 800 } });
  const button = page.locator("#release-vote");
  const requests = [];
  await page.route("**/api/macspacey/release-vote", async (route) => {
    const request = route.request();
    assert.equal(request.method(), "POST");
    assert.equal(request.headers().referer, undefined);
    requests.push(request.postData());
    await route.fulfill({ status: requests.length === 1 ? 503 : 204 });
  });
  for (const [locale, [label]] of Object.entries(labels)) {
    await page.goto(root + (locale === "en" ? "" : locale.toLowerCase() + "/"));
    await expect(button).toBeVisible();
    await expect(button).toHaveAccessibleName(label);
    assert.ok(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      locale,
    );
  }
  assert.equal(requests.length, 0);
  await page.goto(root + "zh-hans/");
  await button.click();
  await expect(button).toHaveText(labels["zh-Hans"][3]);
  await page.reload();
  await button.click();
  await expect(button).toBeDisabled();
  await expect(button).toHaveText(labels["zh-Hans"][2]);
  assert.match(requests[0], /^[0-9a-f-]{36}$/);
  assert.equal(requests[0], requests[1]);
  await page.goto(root);
  await expect(button).toBeDisabled();
  await expect(button).toHaveText(labels.en[2]);
  assert.equal(requests.length, 2);
  const noJS = await browser.newPage({ javaScriptEnabled: false });
  await noJS.goto(root);
  await expect(noJS.locator("#release-vote")).toBeHidden();
  await expect(noJS.locator("#download a").first()).toBeVisible();
  console.log("Release vote UI passed across 10 locales, retry, reload and no-script fallback.");
} finally {
  await browser.close();
  await preview.close();
}
