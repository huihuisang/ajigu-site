import { includesPage } from "./verification-targets.mjs";
import { visitProduct } from "./product-navigation.mjs";
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";
import { sites } from "../packages/site-kit/config/paths.mjs";
import { inspectMoodskFeatures } from "./moodsk-layout.mjs";

const output = process.env.TASK_ARTIFACT_DIR;
if (!output) throw new Error("Run layout checks through task-artifacts.");
const evidence = path.join(output, "layout");
await mkdir(evidence, { recursive: true });
const preview = await startPreview({
  ports: Object.fromEntries(Object.keys(sites).map((site) => [site, 0])),
  quiet: true,
});
const browser = await chromium.launch({
  channel: process.env.CI ? undefined : "chrome",
  headless: true,
});
const cases = [
  { site: "ajigu", route: "/nameplate/about/", language: "en" },
  { site: "ajigu", route: "/nameplate/about/zh-hans/", language: "zh-Hans" },
  ...(
    await Promise.all(
      ["loglift", "walkbox", "macspacey"].map(async (product) =>
        JSON.parse(
          await readFile(
            new URL(`../apps/ajigu/src/products/${product}/content/pages.json`, import.meta.url),
            "utf8",
          ),
        ),
      ),
    )
  ).flatMap((pages) =>
    pages.map(({ route, locale, sections }) => ({
      site: "ajigu",
      route,
      language: locale,
      downloadHref: sections?.find(({ id }) => id === "download")?.links?.[0]?.href,
    })),
  ),
  ...Object.entries({ en: "en", zh: "zh-Hans", zht: "zh-Hant", ja: "ja", ko: "ko" }).map(
    ([code, language]) => ({ site: "typenote", route: `/?lang=${code}`, language }),
  ),
];
for (const site of ["moodsk", "tutu", "gosleep", "dailyapod"]) {
  const pages = JSON.parse(
    await readFile(
      new URL(`../apps/ajigu/src/products/${site}/content/pages.json`, import.meta.url),
      "utf8",
    ),
  );
  cases.push(...pages.map(({ route, locale }) => ({ site, route, language: locale })));
}
const matrix = [],
  expanded = [],
  fallback = [],
  errors = [];
function near(actual, expected, label) {
  assert.ok(Math.abs(actual - expected) < 1, `${label}: ${actual} versus ${expected}`);
}
async function inspect(page, entry, width) {
  const metrics = await page.evaluate(() => {
    const box = (el) => {
      const rect = el.getBoundingClientRect();
      return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
    };
    const children = (el) =>
      [...el.children].flatMap((child) =>
        getComputedStyle(child).display === "contents"
          ? children(child)
          : child.getClientRects().length
            ? [child]
            : [],
      );
    const modules = [...document.querySelectorAll("main .studio-shell")]
      .filter((el) => !el.parentElement.closest(".studio-shell"))
      .map((el) => ({
        id: el.id || el.className,
        closing: el.matches("#download,.product-closing"),
        ...box(el),
        contentGaps: [el, ...el.querySelectorAll(".content-section,.demo-content")]
          .filter((root) => root.matches(".content-section,.studio-demo,.demo-content"))
          .flatMap((root) =>
            children(root)
              .slice(1)
              .map((child, i) => box(child).top - box(children(root)[i]).bottom),
          ),
        headings: [
          ...el.querySelectorAll(":scope > h2, :scope > :is(.demo-content,.content-section) > h2"),
        ]
          .filter(() => el.matches(".content-section,.studio-demo"))
          .map((h) => ({
            ...box(h),
            nextTop: children(h.parentElement)[
              children(h.parentElement).indexOf(h) + 1
            ]?.getBoundingClientRect().top,
          })),
      }));
    return {
      modules,
      hero: {
        heading: box(document.querySelector(".product-heading")),
        art: box(document.querySelector(".product-art")),
      },
      primaryAction: document.querySelector(".product-actions a[data-variant=default]").href,
      closingAction: document.querySelector(
        "main :is(#download,.product-closing) a[data-variant=default]",
      )?.href,
      steps: document.querySelectorAll(
        "#showcase :is(#how > .workflow-steps, #how + .workflow-steps) > li",
      ).length,
      footer: box(document.querySelector(".footer-inner")),
      headerLanguages: document.querySelectorAll(".studio-header .language-switcher").length,
      footerLanguages: document.querySelectorAll(".story-footer-languages a").length,
      footerBorder: getComputedStyle(document.querySelector(".footer-inner")).borderTopWidth,
      overflow: document.documentElement.scrollWidth > innerWidth,
    };
  });
  assert.ok(metrics.modules.length >= 4, `${entry.site}${entry.route}: missing modules`);
  const ids = metrics.modules.map(({ id }) => id);
  assert.deepEqual(ids, [
    "hero",
    ...(entry.site === "moodsk" ? [] : ["platforms"]),
    "showcase",
    "features",
    ...(["tutu", "dailyapod", "gosleep"].includes(entry.site) ? ["reviews"] : []),
    "guides",
    "download",
  ]);
  assert.equal(metrics.modules.at(-1).closing, true);
  if (entry.route.startsWith("/macspacey/")) {
    const href = entry.downloadHref;
    if (href?.startsWith("/")) {
      assert.equal(href, entry.route.slice("/macspacey".length) + "contact/");
    } else {
      assert.match(href, /^https:\/\/ajigu\.com\/macspacey\/downloads\/MacSpacey-[\w.-]+\.dmg$/);
    }
    assert.equal(metrics.primaryAction, "https://www.creem.io/product/prod_1mBqmblLmGvrN4Wh9F4J7w");
    assert.equal(metrics.closingAction, metrics.primaryAction);
    assert.equal(await page.locator('.product-actions a[href="#film"]').count(), 1);
    assert.equal(await page.locator("#download a.download").getAttribute("href"), href);
  } else {
    assert.equal(metrics.closingAction, metrics.primaryAction);
  }
  if (entry.site === "tutu" || entry.route.startsWith("/nameplate/about/")) {
    assert.equal(metrics.steps, 3);
  }
  const { heading, art } = metrics.hero;
  if (entry.site === "moodsk") {
    assert.equal(await page.locator("#hero .film-cover img[fetchpriority=high]").count(), 1);
    assert.equal(await page.locator(".film-chapters a[data-start]").count(), 3);
    const title = await page.locator("#hero h1").boundingBox();
    near(title.x + title.width / 2, width / 2, "Moodsk title center");
    near((art.left + art.right) / 2, width / 2, "Moodsk video center");
  }
  assert.ok(heading.bottom < art.top);
  assert.equal(metrics.headerLanguages, 0);
  assert.ok(metrics.footerLanguages >= 2);
  assert.equal(metrics.footerBorder, "0px");
  assert.equal(metrics.overflow, false, `${entry.site}${entry.route}@${width}: overflow`);
  const left = Math.max(width <= 760 ? 16 : 24, (width - 1080) / 2);
  const gap = width <= 760 ? 72 : Math.min(136, Math.max(88, width * 0.09));
  for (const [index, module] of metrics.modules.entries()) {
    const label = `${entry.site}${entry.route}@${width}/${module.id}`;
    near(module.left, left, `${label} left`);
    near(module.right, width - left, `${label} right`);
    if (index) {
      near(
        module.top - metrics.modules[index - 1].bottom,
        module.id === "platforms" ? gap * 0.45 : gap,
        `${label} gap`,
      );
    }
    for (const spacing of module.contentGaps) near(spacing, 24, `${label} content gap`);
    for (const heading of module.headings) {
      if (module.closing) {
        near((heading.left + heading.right) / 2, width / 2, `${label} heading center`);
      } else {
        near(heading.left, left, `${label} heading left`);
      }
      if (heading.nextTop !== undefined)
        near(heading.nextTop - heading.bottom, 24, `${label} heading gap`);
    }
  }
  near(metrics.footer.left, left, "footer left");
  near(metrics.footer.right, width - left, "footer right");
  near(metrics.footer.top - metrics.modules.at(-1).bottom, gap, "footer gap");
  return metrics;
}
try {
  const context = await browser.newContext({ locale: "en-US", reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  for (const entry of cases.filter(includesPage)) {
    for (const width of [1440, 1024, 768, 640, 390, 320]) {
      await page.setViewportSize({ width, height: 960 });
      await visitProduct(page, preview.origins[entry.site], entry.route);
      assert.equal(
        await page.locator("html").getAttribute("lang"),
        entry.language,
        `${entry.site}${entry.route} @ ${width}: ${page.url()}`,
      );
      if (entry.site !== "tutu") {
        await page.locator('#faq [data-slot="accordion-trigger"]').first().waitFor();
      }
      matrix.push({ ...entry, width, ...(await inspect(page, entry, width)) });
      if (entry.site === "moodsk") await inspectMoodskFeatures(page, `${entry.route}@${width}`);
      if (width !== 1440 && width !== 320) continue;
      const triggers = page.locator('.product-details [data-slot="accordion-trigger"]');
      for (let i = 0; i < (await triggers.count()); i++) {
        await triggers.nth(i).click();
        const bounds = await page
          .locator('.product-details [data-slot="accordion-item"][data-state="open"]')
          .evaluate((el) => {
            const outer = el.getBoundingClientRect();
            const content = el.querySelector(".content-section").getBoundingClientRect();
            return {
              left: content.left,
              right: content.right,
              outerLeft: outer.left,
              outerRight: outer.right,
            };
          });
        const inset = width <= 640 ? 17 : 25;
        near(bounds.left, bounds.outerLeft + inset, "expanded content left");
        near(bounds.right, bounds.outerRight - inset, "expanded content right");
        await inspect(page, entry, width);
        expanded.push({ ...entry, width, chapter: i, ...bounds });
        await triggers.nth(i).click();
      }
      if (entry.site === "tutu") {
        await page.locator("footer #faq").click();
        assert.match(page.url(), /\/tutu\/help\/(?:[\w-]+\/)?#faq$/);
      }
      const faq = page.locator('#faq [data-slot="accordion-trigger"]').first();
      await faq.focus();
      await page.keyboard.press("Enter");
      assert.equal(await faq.getAttribute("aria-expanded"), "false");
      await page.keyboard.press("Enter");
      assert.equal(await faq.getAttribute("aria-expanded"), "true");
    }
  }
  await context.close();
  const plain = await browser.newContext({ javaScriptEnabled: false });
  const pagePlain = await plain.newPage();
  for (const entry of cases
    .filter(includesPage)
    .filter((entry) => /^en(?:-|$)/.test(entry.language))) {
    for (const width of [1440, 320]) {
      await pagePlain.setViewportSize({ width, height: 960 });
      await pagePlain.goto(preview.origins[entry.site] + entry.route, { waitUntil: "load" });
      fallback.push({ ...entry, width, ...(await inspect(pagePlain, entry, width)) });
      if (entry.site === "tutu") await pagePlain.locator("footer #faq").click();
      assert.ok(await pagePlain.locator(".faq-static article").count());
    }
  }
  await plain.close();
  assert.deepEqual(errors, []);
  await writeFile(
    path.join(evidence, "results.json"),
    JSON.stringify({ matrix, expanded, fallback, errors }, null, 2) + "\n",
  );
  console.log(
    `${matrix.length} localized layouts, ${expanded.length} expanded chapters and ${fallback.length} no-script layouts passed.`,
  );
} finally {
  await browser.close();
  await preview.close();
}
