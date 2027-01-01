import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";
import { sites } from "../packages/site-kit/config/paths.mjs";

const preview = await startPreview({
  ports: Object.fromEntries(Object.keys(sites).map((name) => [name, 0])),
  quiet: true,
});
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  const url = "https://ajigu.com/macspacey/downloads/MacSpacey-1.0.2-10.dmg";
  for (const locale of ["", "zh-hans/", "zh-hant/", "ja/", "ko/"]) {
    for (const route of [`/macspacey/${locale}`, `/macspacey/guides/switch-spaces/${locale}`]) {
      await page.goto(preview.origins.ajigu + route);
      for (const href of [
        url,
        "/macspacey/privacy/",
        "/macspacey/terms/",
        "mailto:support@ajigu.com",
      ]) {
        assert.ok(await page.locator(`a[href="${href}"]`).count(), `${route}: ${href}`);
      }
      assert.equal(await page.locator('#download a[href$=".dmg"]').getAttribute("href"), url);
    }
    await page.goto(preview.origins.ajigu + `/${locale}`);
    const card = page.locator('[data-product-id="macspacey"]');
    assert.equal(await card.getAttribute("aria-label"), "MacSpacey");
    assert.match(await card.getAttribute("data-description"), /\b100\b/);
    assert.equal(await card.getAttribute("href"), `/macspacey/${locale}`);
    await card.click();
    await page.waitForURL(preview.origins.ajigu + `/macspacey/${locale}`);
    assert.match(await page.locator("#download").innerText(), /\b100\b/);
  }
  for (const locale of ["de", "fr", "es", "it", "pt-br"]) {
    await page.goto(preview.origins.ajigu + `/macspacey/${locale}/`);
    assert.match(await page.locator("#download").innerText(), /\b100\b/);
  }
  const response = await page.request.get(
    preview.origins.ajigu + "/macspacey/downloads/MacSpacey-1.0.2-10.dmg",
  );
  assert.equal(response.status(), 200);
  assert.equal((await response.body()).length, 13179186);
} finally {
  await browser.close();
  await preview.close();
}
