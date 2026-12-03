import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { load } from "cheerio";
import { startPreview } from "../scripts/preview-workspace.mjs";
import { productPath } from "../packages/site-kit/config/urls.mjs";

const output = process.env.TASK_ARTIFACT_DIR;
if (!output) throw new Error("Run guide checks through task-artifacts.");
const evidence = path.join(output, "guides");
await mkdir(evidence, { recursive: true });
const read = async (file) => JSON.parse(await readFile(new URL(file, import.meta.url), "utf8"));
const cases = [];
for (const id of ["dailyapod", "gosleep", "moodsk", "tutu", "loglift", "walkbox"]) {
  const pages = await read(`../apps/ajigu/src/products/${id}/content/pages.json`);
  for (const { route, locale } of pages) {
    cases.push({
      id,
      route: ["loglift", "walkbox"].includes(id) ? route : productPath(id, route),
      locale,
    });
  }
}
const nameplate = await read("../apps/ajigu/src/content/nameplate.json");
for (const { route, locale } of nameplate) cases.push({ id: "nameplate", route, locale });
for (const [lang, locale] of Object.entries({
  en: "en",
  zh: "zh-Hans",
  zht: "zh-Hant",
  ja: "ja",
  ko: "ko",
})) {
  cases.push({ id: "typenote", route: `/typenote/?lang=${lang}`, locale });
}

const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const origin = preview.origins.ajigu;
const browser = await chromium.launch({ channel: process.env.CI ? undefined : "chrome" });
const destinations = new Set(),
  articles = new Set(),
  matrix = [],
  editorials = [];
try {
  const page = await browser.newPage({ locale: "en-US", reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const entry of cases) {
    await page.setViewportSize({ width: 390, height: 900 });
    const url = new URL(entry.route, origin);
    if (!url.search && /^en(?:-|$)/.test(entry.locale)) url.searchParams.set("lang", entry.locale);
    await page.goto(url.href, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(
      (language) => document.documentElement.lang === language,
      entry.locale,
    );
    const featured = await page
      .locator("#guides .story-guide-card a")
      .evaluateAll((links) => links.map((link) => link.href));
    assert.ok(featured.length >= 1 && featured.length <= 3, entry.route);
    const all = page.locator("#guides .story-all-guides a");
    const target = await all.evaluate((link) => link.href);
    if (destinations.has(target)) continue;
    await all.click();
    await page.waitForURL(target);
    destinations.add(target);
    assert.equal(await page.locator(".story-breadcrumb [aria-current=page]").count(), 1);
    const links = await page
      .locator(".story-guide-card h2 a")
      .evaluateAll((nodes) => nodes.map((a) => a.href));
    assert.ok(
      featured.every((href) => links.includes(href)),
      entry.route,
    );
    for (const href of links.filter((link) => !articles.has(link))) {
      const response = await page.request.get(href);
      assert.ok(response.ok(), href);
      const $ = load(await response.text());
      assert.equal($("h1").length, 1, href);
      const pathname = new URL(href).pathname;
      const archive = $("main.guide-article-page");
      assert.equal(archive.length, 1, href);
      assert.deepEqual(
        archive
          .children()
          .toArray()
          .map((element) => (element.tagName === "article" ? "article" : $(element).attr("id"))),
        ["article", "related", "download"],
        href,
      );
      assert.equal(archive.find("#related > header a").attr("href"), new URL(target).pathname);
      const recommended = archive
        .find("#related .story-guide-card h3 a")
        .map((_, a) => $(a).attr("href"))
        .get();
      assert.equal(recommended.length, Math.min(3, links.length - 1), href);
      assert.equal(new Set(recommended).size, recommended.length, href);
      assert.ok(
        recommended.every(
          (link) => link !== pathname && links.includes(new URL(link, origin).href),
        ),
        href,
      );
      assert.ok(archive.find("#download a[data-slot=button]").length > 0, href);
      const navigation = archive.find(".guide-article-contents a");
      assert.ok(
        navigation.toArray().every((link) => $($(link).attr("href")).length === 1),
        href,
      );
      articles.add(href);
    }
    for (const [width, columns] of [
      [320, 1],
      [768, 2],
      [1440, 3],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      const layout = await page.locator(".story-guide-grid").evaluate((grid) => ({
        columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
        overflow: document.documentElement.scrollWidth > innerWidth,
      }));
      assert.deepEqual(layout, { columns, overflow: false }, `${target} @ ${width}`);
    }
    assert.equal(await page.locator(".studio-header .language-switcher").count(), 0);
    assert.ok(await page.locator(".story-footer-languages a[aria-current=page]").isVisible());
    matrix.push({
      route: entry.route,
      directory: new URL(target).pathname,
      articles: links.length,
    });
    if (
      ["/tutu/guides/zh-hans/", "/dailyapod/guides/", "/loglift/guides/"].includes(
        new URL(target).pathname,
      )
    ) {
      for (const image of await page.locator(".story-guide-card img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((img) => img.decode());
      }
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.screenshot({
        path: path.join(evidence, `${entry.id}-directory.png`),
        fullPage: true,
      });
    }
  }
  const topics = await read("../apps/ajigu/src/products/tutu/content/editorial-media.json");
  for (const [slug, topic] of Object.entries(topics)) {
    for (const [locale, suffix] of [
      ["en", ""],
      ["zh-Hans", "zh-hans/"],
    ]) {
      const route = `/tutu/guides/${slug}/${suffix}`;
      await page.setViewportSize({ width: 320, height: 840 });
      await page.goto(origin + route, { waitUntil: "domcontentloaded" });
      const article = page.locator("article.guide-article-reading");
      assert.equal(await page.locator("html").getAttribute("lang"), locale);
      assert.equal(
        await page.locator('link[rel="canonical"]').getAttribute("href"),
        `https://ajigu.com${route}`,
      );
      const alternatives = await page
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((links) =>
          Object.fromEntries(links.map((link) => [link.hreflang, link.href])),
        );
      assert.deepEqual(alternatives, {
        en: `https://ajigu.com/tutu/guides/${slug}/`,
        "zh-Hans": `https://ajigu.com/tutu/guides/${slug}/zh-hans/`,
        "x-default": `https://ajigu.com/tutu/guides/${slug}/`,
      });
      assert.equal(await article.locator("#steps li").count(), 4);
      const anchors = await article
        .locator("nav a[href^='#']")
        .evaluateAll((links) => links.map((link) => document.querySelectorAll(link.hash).length));
      assert.ok(anchors.length >= 7 && anchors.every((count) => count === 1));
      await article.locator('nav a[href="#demo"]').click();
      const screenshot = article.locator("#demo img");
      await screenshot.scrollIntoViewIfNeeded();
      await screenshot.evaluate((image) => image.decode());
      const video = article.locator("#demo video");
      assert.equal(await video.count(), Number(topic.video));
      if (topic.video) {
        await video.evaluate((player) => player.play());
        await page.waitForFunction(() => document.querySelector("#demo video").currentTime > 0);
        await video.evaluate((player) => player.pause());
      }
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false,
      );
      await page.setViewportSize({ width: 1440, height: 1000 });
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false,
      );
      if (topic.shot === "mosaic" && locale === "zh-Hans") {
        await page
          .locator("#related")
          .screenshot({ path: path.join(evidence, "tutu-more-guides.png") });
        await page
          .locator("#download")
          .screenshot({ path: path.join(evidence, "tutu-guide-download.png") });
        await article
          .locator("#demo")
          .screenshot({ path: path.join(evidence, "tutu-privacy-demo.png") });
        await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await page.screenshot({ path: path.join(evidence, "tutu-privacy-article.png") });
      }
      editorials.push({ route, video: topic.video });
    }
  }
  assert.deepEqual(errors, []);
  await writeFile(
    path.join(evidence, "results.json"),
    JSON.stringify({ destinations: matrix, articles: articles.size, editorials }, null, 2) + "\n",
  );
  console.log(
    `${cases.length} product entries, ${destinations.size} directories and ${articles.size} article links passed.`,
  );
  console.log(
    `${editorials.length} bilingual editorial pages and ${editorials.filter(({ video }) => video).length} inline clips passed.`,
  );
} finally {
  await browser.close();
  await preview.close();
}
