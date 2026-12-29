import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { startPreview } from "../scripts/preview-workspace.mjs";
import { migrateURL, productPath } from "../packages/site-kit/config/urls.mjs";
import { visitProduct } from "./product-navigation.mjs";
import homes from "../apps/ajigu/src/content/home.json" with { type: "json" };
import order from "../apps/ajigu/src/content/works-order.json" with { type: "json" };

const plan = JSON.parse(process.argv[2]);
const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const browser = await chromium.launch({ channel: process.env.CI ? undefined : "chrome" });
const errors = [];
const origin = preview.origins.ajigu;
let checked = 0;
const routes = new Map();
if (plan.order || plan.images.length) for (const home of homes) routes.set(home.route, home);
for (const [id, locales] of Object.entries(plan.locales)) {
  const pages =
    id === "contact"
      ? homes
      : JSON.parse(readFileSync("apps/ajigu/src/products/" + id + "/content/pages.json", "utf8"));
  for (const locale of locales) {
    const entry = pages.find((p) => p.locale === locale);
    assert.ok(entry, id + " missing " + locale);
    routes.set(id === "contact" ? entry.route + "contact/" : productPath(id, entry.route), {
      locale,
    });
    if (id !== "contact") {
      const home = homes.find(
        (h) => h.locale === locale || (locale === "en-GB" && h.locale === "en"),
      );
      assert.ok(home);
      routes.set(home.route, home);
    }
  }
}
try {
  assert.ok(routes.size > 0);
  for (const width of [320, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      deviceScaleFactor: width === 320 ? 2 : 1.5,
      reducedMotion: "reduce",
      locale: "en-US",
    });
    page.on("pageerror", (e) => errors.push(e.message));
    for (const [route, entry] of routes) {
      const response = await visitProduct(page, origin, route);
      assert.equal(response.status(), 200);
      assert.equal(await page.locator("html").getAttribute("lang"), entry.locale);
      assert.equal(await page.locator("main h1").count(), 1);
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false,
        route,
      );
      if (entry.products) {
        const rows = await page
          .locator("#works .row")
          .evaluateAll((nodes) =>
            nodes.map((n) => [n.dataset.productId, n.href, n.getAttribute("aria-label")]),
          );
        assert.deepEqual(
          rows.map((r) => r[0]),
          order,
        );
        for (const [id, url, label] of rows) {
          const product = entry.products.find((p) => p.id === id);
          assert.equal(label, product.name);
          assert.equal(url, new URL(migrateURL(product.url), origin).href);
        }
        const ids = await page
          .locator("#arc button")
          .evaluateAll((nodes) => nodes.map((n) => n.dataset.id));
        assert.deepEqual(ids, [
          ...order.filter((_, i) => i > 0 && i % 2 === 0).reverse(),
          order[0],
          ...order.filter((_, i) => i % 2),
        ]);
        assert.equal(
          await page.locator('#arc button[aria-pressed="true"]').getAttribute("data-id"),
          order[0],
        );
        assert.equal(await page.locator("#name").innerText(), rows[0][2]);
        await page
          .locator("#art img")
          .first()
          .evaluate((img) => img.decode());
        for (const { id, compact } of plan.images) {
          if (compact !== (width === 320)) continue;
          await page.locator('#arc button[data-id="' + id + '"]').evaluate((b) => b.click());
          const image = page.locator('#art img[src="/gallery/' + id + '-mockup.webp"]');
          await image.evaluate((img) => img.decode(), undefined, { timeout: 5000 });
          assert.equal(
            new URL(await image.evaluate((img) => img.currentSrc)).pathname,
            "/gallery/" + (compact ? "compact/" : "") + id + "-mockup.webp",
          );
        }
      }
      checked++;
    }
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log(checked + " focused page/viewport checks passed.");
} finally {
  await browser.close();
  await preview.close();
}
