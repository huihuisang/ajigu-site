import { ready } from "./product-navigation.mjs";
import { includesPage } from "./verification-targets.mjs";
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";
import { productPath } from "../packages/site-kit/config/urls.mjs";

const output = process.env.TASK_ARTIFACT_DIR;
if (!output) throw new Error("Run header checks through task-artifacts.");
const evidence = path.join(output, "header");
await mkdir(evidence, { recursive: true });
const home = JSON.parse(
  await readFile(new URL("../apps/ajigu/src/content/home.json", import.meta.url)),
);
const cases = home.map(({ route, locale }) => ({ route, locale }));
let fallbackLanguages;
for (const product of ["loglift", "moodsk", "gosleep", "dailyapod", "tutu"]) {
  const pages = JSON.parse(
    await readFile(
      new URL(`../apps/ajigu/src/products/${product}/content/pages.json`, import.meta.url),
    ),
  );
  if (product === "gosleep") fallbackLanguages = pages[0].languages;
  cases.push(
    ...pages.map(({ route, locale }) => ({
      route: product === "loglift" ? route : productPath(product, route),
      locale,
    })),
  );
}
for (const [code, locale] of Object.entries({
  en: "en",
  zh: "zh-Hans",
  zht: "zh-Hant",
  ja: "ja",
  ko: "ko",
})) {
  cases.push({ route: `/typenote/?lang=${code}`, locale });
}
cases.push({ route: "/nameplate/about/", locale: "en" });
cases.push({ route: "/nameplate/about/zh-hans/", locale: "zh-Hans" });
const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const browser = await chromium.launch({
  channel: process.env.CI ? undefined : "chrome",
  headless: true,
});
const matrix = [],
  errors = [];
const inspect = (page) =>
  page.locator(".studio-nav").evaluate((nav) => {
    const box = (element) => {
      const r = element.getBoundingClientRect();
      return {
        left: r.left,
        right: r.right,
        top: r.top,
        width: r.width,
        height: r.height,
        center: r.top + r.height / 2,
      };
    };
    const textBox = (element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return box(range);
    };
    const trigger = nav.querySelector(".language-switcher");
    const story = nav.classList.contains("studio-story-nav");
    const storyLinks = nav.querySelector(".story-nav-links");
    const action = nav.querySelector('[data-variant="default"]');
    const footerLanguages = document.querySelector(".story-footer-languages");
    return {
      story,
      linkGroup: storyLinks ? box(storyLinks) : null,
      action: action ? box(action) : null,
      footerLanguages: footerLanguages ? box(footerLanguages) : null,
      footer: box(document.querySelector(".footer-inner, .studio-colophon")),
      nav: box(nav),
      trigger: trigger ? box(trigger) : null,
      language: trigger?.textContent,
      label:
        trigger && getComputedStyle(trigger.querySelector(".language-label")).display !== "none"
          ? textBox(trigger.querySelector(".language-label"))
          : null,
      links: [...nav.querySelectorAll('[data-slot="navigation-menu-link"]')].map((link) => ({
        ...box(link),
        text: textBox(link),
        decoration: getComputedStyle(link).textDecorationLine,
      })),
      fallback: [...nav.querySelectorAll(".language-fallback a")].filter(
        (e) => e.getClientRects().length,
      ).length,
      overflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
try {
  for (const entry of cases.filter(includesPage)) {
    for (const width of [320, 390, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: 960 },
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      page.on("pageerror", (error) => errors.push(error.message));
      let release;
      const gate = new Promise((resolve) => {
        release = resolve;
      });
      await page.route("**/*", async (route) => {
        if (route.request().resourceType() === "script") await gate;
        await route.continue();
      });
      try {
        await page.goto(preview.origins.ajigu + entry.route, { waitUntil: "commit" });
        await page.locator(".studio-nav").waitFor({ state: "visible" });
        await page.waitForFunction(() =>
          ["flex", "grid"].includes(
            getComputedStyle(document.querySelector(".studio-nav")).display,
          ),
        );
        await page.evaluate(() => document.fonts.ready);
        const before = await inspect(page);
        assert.equal(before.fallback, 0, "Fallback links do not flash before hydration");
        release();
        await ready(page);
        if (!before.story) {
          assert.ok(before.trigger);
          await page.getByRole("button", { name: "Language", exact: true }).click();
          await page.getByRole("menu").waitFor({ state: "visible" });
          await page.keyboard.press("Escape");
        } else if (width <= 390) {
          await page.locator(".story-nav-menu").click();
          await page.getByRole("menu").waitFor({ state: "visible" });
          await page.keyboard.press("Escape");
        }
        const after = await inspect(page);
        if (after.story) {
          const homeLink = page.locator(".studio-home-shortcut");
          assert.equal(await homeLink.count(), 1, entry.route);
          assert.ok(await homeLink.isVisible(), entry.route);
          const homeHref = await homeLink.getAttribute("href");
          assert.ok(
            ["/?lang=en", "/zh-hans/", "/zh-hant/", "/ja/", "/ko/"].includes(homeHref),
            entry.route,
          );
          const bounds = await page.evaluate(() => {
            const brand = document.querySelector(".studio-product-brand").getBoundingClientRect();
            const menu = document.querySelector(".story-nav-menu").getBoundingClientRect();
            return { brandRight: brand.right, menuLeft: menu.left, menuVisible: menu.width > 0 };
          });
          if (bounds.menuVisible) assert.ok(bounds.brandRight <= bounds.menuLeft + 1, entry.route);
        }
        assert.equal(after.overflow, false);
        if (after.story) {
          assert.equal(after.trigger, null);
          assert.ok(after.action.right <= after.nav.right);
          assert.ok(Math.abs(after.footerLanguages.right - after.footer.right) < 1);
          if (width === 1440) {
            assert.ok(
              Math.abs(
                after.linkGroup.left + after.linkGroup.right - after.nav.left - after.nav.right,
              ) < 2,
            );
            for (const link of after.links)
              assert.ok(Math.abs(link.center - after.action.center) < 1);
          }
        } else {
          for (const key of ["left", "top", "width", "height"]) {
            assert.ok(Math.abs(before.trigger[key] - after.trigger[key]) < 1);
          }
          for (const link of after.links) {
            assert.ok(Math.abs(link.center - after.trigger.center) < 1);
            assert.equal(link.decoration, "none");
          }
        }
        for (const key of ["left", "top", "width", "height"]) {
          assert.ok(
            Math.abs(before.nav[key] - after.nav[key]) < 1,
            `${entry.route}@${width}: stable header ${key}`,
          );
        }
        matrix.push({ ...entry, width, before, after });
        if (entry.route === "/" || entry.route === "/gosleep/") {
          await page.locator(".studio-nav").screenshot({
            path: path.join(
              evidence,
              `header-${entry.route === "/" ? "home" : "detail"}-${width}.jpg`,
            ),
          });
        }
      } finally {
        release();
        await context.close();
      }
    }
  }
  const plain = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 960 },
  });
  const page = await plain.newPage();
  await page.goto(preview.origins.ajigu + "/gosleep/");
  assert.equal(await page.locator(".story-footer-languages a").count(), fallbackLanguages.length);
  for (const language of fallbackLanguages) {
    const actual = new URL(
      await page.locator(`.story-footer-languages a[lang="${language.code}"]`).getAttribute("href"),
      preview.origins.ajigu,
    );
    const expected = new URL(productPath("gosleep", language.href), preview.origins.ajigu);
    assert.equal(actual.pathname, expected.pathname);
    if (/^en(?:-|$)/.test(language.code))
      assert.equal(actual.searchParams.get("lang"), language.code);
  }
  for (const link of await page.locator(".story-footer-languages a").all())
    assert.ok(await link.isVisible());
  assert.equal(await page.locator(".language-switcher").isVisible(), false);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await page.locator('.story-footer-languages a[lang="ja"]').click();
  await page.waitForURL("**/gosleep/ja/");
  assert.equal(await page.locator("html").getAttribute("lang"), "ja");
  await plain.close();
  assert.deepEqual(errors, []);
  await writeFile(
    path.join(evidence, "results.json"),
    JSON.stringify({ matrix, noJavaScript: "passed", errors }, null, 2) + "\n",
  );
  console.log(
    `${matrix.length} header cases passed; pre-hydration geometry, text alignment, menus and no-JavaScript language links verified.`,
  );
} finally {
  await browser.close();
  await preview.close();
}
