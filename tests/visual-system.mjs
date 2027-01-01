import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";

const output = process.env.TASK_ARTIFACT_DIR;
if (!output) throw new Error("Run visual checks through task-artifacts.");
const evidence = path.join(output, "visual-system");
await mkdir(evidence, { recursive: true });
import worksOrder from "../apps/ajigu/src/content/works-order.json" with { type: "json" };
const pages = JSON.parse(
  await readFile(new URL("../apps/ajigu/src/content/home.json", import.meta.url), "utf8"),
);
const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const browser = await chromium.launch({
  channel: process.env.CI ? undefined : "chrome",
  headless: true,
});
const matrix = [],
  errors = [],
  fonts = [];
try {
  const context = await browser.newContext({ locale: "en-US", reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.request().resourceType() === "font")
      fonts.push({ url: response.url(), status: response.status() });
  });
  for (const entry of pages) {
    for (const width of [320, 390, 620, 760, 761, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 960 });
      await page.goto(preview.origins.ajigu + entry.route, { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      const result = await page.evaluate(() => {
        const box = (e) => {
          const r = e.getBoundingClientRect();
          return {
            left: r.left,
            right: r.right,
            top: r.top,
            bottom: r.bottom,
            width: r.width,
            height: r.height,
          };
        };
        const style = (e) => {
          const s = getComputedStyle(e);
          return {
            font: s.fontFamily,
            size: s.fontSize,
            color: s.color,
            radius: s.borderRadius,
            corner: s.getPropertyValue("corner-shape"),
          };
        };
        const nav = document.querySelector(".studio-nav");
        for (const element of [document.body, document.querySelector(".studio-design")]) {
          if (getComputedStyle(element).backgroundColor !== "rgb(255, 254, 251)") {
            throw new Error("Unexpected page background");
          }
        }
        const footer = document.querySelector("footer");
        const links = [...footer.querySelectorAll("a")];
        for (const row of document.querySelectorAll("#works .row")) {
          if (
            !links.some(
              (link) =>
                link.href === row.href &&
                link.textContent.trim() === row.getAttribute("aria-label"),
            )
          ) {
            throw new Error("Missing footer product: " + row.href);
          }
        }
        if (
          footer.querySelector("a[aria-current=page]")?.lang !== document.documentElement.lang ||
          footer.querySelectorAll("a[lang]").length !== 5
        ) {
          throw new Error("Incorrect footer languages");
        }
        if (
          links.some(
            (link) =>
              link.getBoundingClientRect().right > innerWidth + 1 ||
              (innerWidth <= 700 && link.getBoundingClientRect().height < 44),
          )
        ) {
          throw new Error("Footer link outside viewport or too small");
        }
        const title = document.querySelector(".gallery-intro h1");
        const intro = document.querySelector(".gallery-intro p");
        const icons = [...document.querySelectorAll("#arc button")].filter(
          (button) =>
            getComputedStyle(button).visibility !== "hidden" && button.getClientRects().length,
        );
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          nav: box(nav),
          headline: title.textContent,
          title: { ...box(title), ...style(title) },
          body: { ...box(intro), ...style(intro) },
          controls: [...nav.querySelectorAll("a, button")]
            .filter((e) => e.getClientRects().length)
            .map(box),
          icons: icons.map((button) => ({
            ...box(button),
            selected: button.getAttribute("aria-pressed") === "true",
            loaded: button.querySelector("img").naturalWidth > 0,
          })),
          name: box(document.querySelector("#name")),
          prev: box(document.querySelector("#prev")),
          next: box(document.querySelector("#next")),
          preview: box(document.querySelector("#art img")),
          previewLoaded: document.querySelector("#art img").naturalWidth > 0,
          rows: [...document.querySelectorAll("#works .row[data-product-id]")].map((row) => ({
            ...box(row),
            icon: box(row.querySelector(".gallery-icon")),
            platform: box(row.querySelector(".gallery-platform")),
            clipped: row.scrollWidth > row.clientWidth + 1,
          })),
        };
      });
      const label = `${entry.locale}@${width}`;
      assert.equal(result.overflow, false, `${label}: page overflow`);
      assert.equal(result.headline.replace(/\s/g, ""), entry.headline.replace(/\s/g, ""), label);
      assert.ok(parseFloat(result.title.size) > parseFloat(result.body.size), label);
      assert.ok(result.nav.bottom <= result.title.top, `${label}: navigation overlaps headline`);
      assert.ok(result.title.bottom <= result.body.top, `${label}: headline overlaps intro`);
      for (const control of result.controls) {
        assert.ok(
          control.left >= -1 && control.right <= width + 1,
          `${label}: navigation clipping`,
        );
      }
      const selected = result.icons.filter((icon) => icon.selected);
      assert.equal(selected.length, 1, label);
      assert.ok(
        Math.abs(selected[0].left + selected[0].right - width) < 2,
        `${label}: selected icon centered`,
      );
      assert.ok(result.icons.length >= 5 && result.icons.length <= entry.products.length, label);
      if (width >= 1024) assert.equal(result.icons.length, entry.products.length, label);
      for (const icon of result.icons) {
        assert.ok(icon.loaded && icon.width > 0, label);
        assert.ok(icon.left >= -1 && icon.right <= width + 1, `${label}: icon clipped`);
        assert.ok(icon.top >= result.body.bottom, `${label}: icon overlaps intro`);
      }
      assert.ok(
        result.prev.right <= result.name.left && result.name.right <= result.next.left,
        `${label}: feature controls overlap`,
      );
      assert.ok(result.previewLoaded && result.preview.width > 0, label);
      assert.ok(result.preview.top > result.name.bottom, label);
      assert.equal(result.rows.length, entry.products.length, label);
      for (const [i, row] of result.rows.entries()) {
        assert.ok(
          !row.clipped && row.left >= 0 && row.right <= width + 1,
          `${label}: row ${i} clipped`,
        );
        assert.ok(
          row.top >= (i ? result.rows[i - 1] : result.preview).bottom - 1,
          `${label}: row ${i} overlaps content`,
        );
        assert.ok(row.icon.width > 0 && row.icon.right < row.platform.left, label);
        assert.ok(Math.abs(row.icon.left - result.rows[0].icon.left) < 1, label);
      }
      matrix.push({ locale: entry.locale, width, ...result });
      if ([390, 1440].includes(width) && ["en", "zh-Hans"].includes(entry.locale)) {
        await page.screenshot({
          path: path.join(evidence, `home-${entry.locale}-${width}.jpg`),
          fullPage: true,
        });
        await page.locator('#works [data-product-id="gosleep"]').screenshot({
          path: path.join(evidence, `row-${entry.locale}-${width}.jpg`),
        });
      }
    }
  }
  // The header and footer use separate SVG references and independent timelines.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(preview.origins.ajigu + "/zh-hans/", { waitUntil: "load" });
  const cats = page.locator(".shy-cat");
  assert.equal(await cats.count(), 2);
  assert.deepEqual(await cats.evaluateAll((buttons) => buttons.map((b) => b.disabled)), [
    true,
    true,
  ]);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const [i, location] of ["header", "footer"].entries()) {
    const cat = cats.nth(i);
    await cat.scrollIntoViewIfNeeded();
    await page.waitForFunction((i) => !document.querySelectorAll(".shy-cat")[i].disabled, i);
    assert.equal(await cat.locator("image").count(), 0);
    assert.equal(await cat.locator("clipPath").getAttribute("id"), "kit-" + location + "-opening");
    await cat.focus();
    await page.keyboard.press("Enter");
    const layers = await cat.evaluate((button) =>
      button.getAnimations({ subtree: true }).map((a) => a.effect.target.getAttribute("class")),
    );
    for (const part of ["head", "left", "right", "tail", "spark"]) {
      assert.ok(layers.includes("cat-" + part), location + " animates " + part);
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction((i) => {
      const button = document.querySelectorAll(".shy-cat")[i];
      return button.disabled && !button.getAnimations({ subtree: true }).length;
    }, i);
    await page.emulateMedia({ reducedMotion: "no-preference" });
  }
  await page.setViewportSize({ width: 1440, height: 960 });
  // Delay one preview so a later selection finishes first.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const [first, second, , fourth] = worksOrder;
  const slow = new RegExp("/gallery/(compact/)?" + second + "-mockup[.]webp$");
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  await page.route(slow, async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto(preview.origins.ajigu + "/", { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#art img");
  await page.locator("#next").click();
  assert.equal(await page.locator("#art img").getAttribute("src"), `/gallery/${first}-mockup.webp`);
  assert.equal(await page.locator("#art").evaluate((el) => el.getAnimations().length), 0);
  await page.locator("#next").click();
  await page.waitForSelector(`#art img[src="/gallery/${fourth}-mockup.webp"]`);
  const loaded = page.waitForResponse(slow);
  release();
  await (await loaded).finished();
  await page.waitForLoadState("networkidle");
  assert.equal(
    await page.locator("#art img").getAttribute("src"),
    `/gallery/${fourth}-mockup.webp`,
  );
  assert.equal(
    await page.locator("#name").innerText(),
    pages[0].products.find((p) => p.id === fourth).name,
  );
  await page.unroute(slow);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(preview.origins.typenote + "/?lang=en", { waitUntil: "load" });
  await page.waitForFunction(() => !document.querySelector('[data-note="3"]').disabled);
  const playingStyle = await page.locator('[data-note="3"]').evaluate(
    (button) =>
      new Promise((resolve) => {
        const initial = getComputedStyle(button).backgroundColor;
        const observer = new MutationObserver(() => {
          if (!button.classList.contains("is-playing")) return;
          const style = getComputedStyle(button);
          observer.disconnect();
          resolve({ initial, playing: style.backgroundColor, shadow: style.boxShadow });
        });
        observer.observe(button, { attributes: true, attributeFilter: ["class"] });
        button.click();
      }),
  );
  assert.notEqual(
    playingStyle.playing,
    playingStyle.initial,
    "Playing key retains its visual feedback",
  );
  assert.match(playingStyle.shadow, /inset/);
  assert.ok(fonts.length > 0);
  for (const font of fonts) {
    assert.equal(new URL(font.url).origin, preview.origins.ajigu, "Font is self-hosted");
    assert.equal(font.status, 200);
    assert.match(new URL(font.url).pathname, /\.woff2$/);
  }
  assert.deepEqual(errors, []);
  await writeFile(
    path.join(evidence, "results.json"),
    JSON.stringify({ matrix, fonts, playingStyle, errors }, null, 2) + "\n",
  );
  console.log(
    `${matrix.length} visual-system cases passed; local fonts, type, spacing, icon arc, index and navigation verified.`,
  );
} finally {
  await browser.close();
  await preview.close();
}
