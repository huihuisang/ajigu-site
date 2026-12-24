import assert from "node:assert/strict";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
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
for (const id of ["dailyapod", "gosleep", "moodsk", "tutu", "loglift", "walkbox", "deskdeck"]) {
  const pages = await read(`../apps/ajigu/src/products/${id}/content/pages.json`);
  for (const { route, locale } of pages) {
    cases.push({
      id,
      route: ["loglift", "walkbox", "deskdeck"].includes(id) ? route : productPath(id, route),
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
const tutuLocales = { en: "", "zh-Hans": "zh-hans/", ja: "ja/", ko: "ko/" };
const tutuGuideContent = "../apps/ajigu/src/products/tutu/content";
const topics = await read(`${tutuGuideContent}/editorial-media.json`);
const tutuCopies = Object.fromEntries(
  await Promise.all(
    Object.keys(tutuLocales).map(async (locale) => [
      locale,
      await read(`${tutuGuideContent}/editorial-${locale.toLowerCase()}.json`),
    ]),
  ),
);
const moodskCatalog = {
  en: "/moodsk/tutorials/",
  "zh-Hans": "/moodsk/zh-hans/tutorials/",
  ja: "/moodsk/ja/tutorials/",
  ko: "/moodsk/ko/tutorials/",
};
const moodskArchive = [
  "change-folder-icons-on-mac",
  "customize-mac-desktop",
  "folder-color-system-on-mac",
  "folder-icons-with-text",
  "photo-widget-on-mac",
];
const moodskFiles = await Promise.all(
  Object.keys(moodskCatalog).map((locale) =>
    readdir(
      new URL(
        `../apps/ajigu/src/products/moodsk/content/guides/${locale.toLowerCase()}/`,
        import.meta.url,
      ),
    ),
  ),
);
assert.deepEqual(moodskFiles[0].sort(), moodskFiles[1].sort(), "Moodsk translation pairs");
const moodskSlugs = moodskFiles[0]
  .filter((file) => file.endsWith(".md"))
  .map((file) => file.slice(0, -3));
const moodskAllSlugs = [...moodskArchive, ...moodskSlugs].sort();
for (const files of moodskFiles.slice(2)) {
  assert.deepEqual(
    files.sort(),
    moodskAllSlugs.map((slug) => `${slug}.md`),
    "Moodsk translation coverage",
  );
}
const moodskAlternates = (slug = "") =>
  Object.fromEntries(
    Object.entries({ ...moodskCatalog, "x-default": moodskCatalog.en }).map(([lang, root]) => [
      lang === "en" && moodskArchive.includes(slug) ? "en-GB" : lang,
      `https://ajigu.com${root}${slug ? `${slug}/` : ""}`,
    ]),
  );
const dateStampSlug = "remove-date-stamp-from-photo-iphone";
const restoreSlug = "recover-deleted-photo-iphone";
const frameSlug = "save-video-frame-as-photo-iphone";
const photoDateSlug = "change-photo-date-time-iphone";
const squareSlug = "crop-photo-to-square-iphone";
const pdfPageSlug = "save-pdf-page-as-image-iphone";
const compressSlug = "compress-iphone-photo-for-upload";
const compareSlug = "put-two-photos-side-by-side-iphone";
const plateSlug = "hide-license-plate-iphone-photo";
const screenshotPdfSlug = "combine-iphone-screenshots-into-one-pdf";
const stillPhotoSlug = "live-photo-to-still-iphone";
const convertSlug = "convert-heic-to-jpg-on-iphone";
const cutoutTroubleshootingSlug = "iphone-copy-subject-not-working";
const markupTroubleshootingSlug = "iphone-markup-text-moves-after-saving";
const locationSlug = "remove-location-from-iphone-photos-before-sharing";
const privacySlug = "blur-part-of-picture-iphone";
const bugReportSlug = "annotate-iphone-screenshots-for-bug-reports";
const tutuAlternates = (slug = "") => {
  const base = "/tutu/guides/" + (slug ? `${slug}/` : "");
  return Object.fromEntries(
    [...Object.entries(tutuLocales), ["x-default", ""]].map(([locale, suffix]) => [
      locale,
      `https://ajigu.com${base}${suffix}`,
    ]),
  );
};
const alternates = (page) =>
  page
    .locator('link[rel="alternate"][hreflang]')
    .evaluateAll((links) => links.map((link) => [link.hreflang, link.href]));
const checkTutuSEO = async (page, expected, locale, sitemap) => {
  const canonical = expected[locale];
  assert.equal(await page.locator("html").getAttribute("lang"), locale);
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), canonical);
  const entries = await alternates(page);
  assert.equal(entries.length, Object.keys(expected).length, canonical);
  assert.deepEqual(Object.fromEntries(entries), expected, canonical);
  assert.ok(sitemap.has(canonical), canonical);
  const robots = await page
    .locator('meta[name="robots"]')
    .evaluateAll((tags) => tags.map((tag) => tag.content).join(" "));
  assert.doesNotMatch(robots, /noindex/i, canonical);
};

const checkTutuStore = async (page, locale) => {
  const market = locale === "ja" ? "jp" : "kr";
  const download = new URL(
    await page.locator("#download a[data-slot=button]").getAttribute("href"),
  );
  assert.equal(download.origin, "https://apps.apple.com");
  assert.match(download.pathname, new RegExp(`^/${market}/app/.*id6480340301$`));
};

try {
  const page = await browser.newPage({ locale: "en-US", reducedMotion: "reduce" });
  const errors = [];
  const sitemapResponse = await page.request.get(origin + "/sitemap.xml");
  assert.ok(sitemapResponse.ok());
  const sitemapXML = load(await sitemapResponse.text(), { xmlMode: true });
  const sitemap = new Set(
    sitemapXML("loc")
      .map((_, node) => sitemapXML(node).text())
      .get(),
  );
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
    if (entry.id === "moodsk") {
      const root = moodskCatalog[entry.locale === "en-GB" ? "en" : entry.locale];
      const slugs = ["photo-widget-on-mac", "video-wallpaper-on-mac"];
      const response = await page.request.get(url.href);
      assert.ok(response.ok(), url.href);
      const html = load(await response.text());
      const links = html("#features a.story-tour-guide").toArray();
      assert.deepEqual(
        links.map((link) => html(link).attr("href")),
        slugs.map((slug) => `${root}${slug}/`),
        entry.route,
      );
      for (const slug of slugs) {
        const href = `${root}${slug}/`;
        await page.locator(`#features a[href="${href}"]`).click();
        await page.waitForURL(origin + href);
        assert.equal(
          await page.locator('link[rel="canonical"]').getAttribute("href"),
          `https://ajigu.com${href}`,
        );
        await page.goto(url.href, { waitUntil: "domcontentloaded" });
      }
    }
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
    if (entry.id === "dailyapod") {
      const expectedCovers = {
        "what-is-apod": "/studio/screens/dailyapod-home.webp",
        "nasa-picture-on-my-birthday": "/dailyapod/assets/guide-covers/hubble-birthday.webp",
        "apod-widget-iphone": "/dailyapod/assets/img/shot3.jpg",
        "find-apod-by-date": "/dailyapod/assets/guide-covers/date-picker.webp",
        "apod-iphone-wallpaper": `/dailyapod/assets/guides/share-${entry.locale.toLowerCase()}.webp`,
        "apod-image-copyright": `/dailyapod/assets/guides/credit-${entry.locale.toLowerCase()}.webp`,
      };
      const cards = await page.locator(".story-guide-card").all();
      assert.equal(cards.length, 6, target);
      for (const card of cards) {
        const href = await card.locator("h2 a").getAttribute("href");
        const image = card.locator(".dailyapod-guide-cover img");
        assert.equal(await image.getAttribute("src"), expectedCovers[href.split("/")[3]], href);
        assert.ok(
          (await card.locator(".dailyapod-guide-cover-mark span").textContent()).trim(),
          href,
        );
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((item) => item.decode());
      }
    }
    if (entry.id === "tutu") {
      const guideLocale = entry.locale === "zh-Hant" ? "zh-Hans" : entry.locale;
      const expected = tutuAlternates();
      assert.equal(new URL(target).pathname, new URL(expected[guideLocale]).pathname);
      await checkTutuSEO(page, expected, guideLocale, sitemap);
      if (["ja", "ko"].includes(guideLocale)) {
        await checkTutuStore(page, guideLocale);
        const help = await page.request.get(origin + `/tutu/help/${guideLocale}/`);
        assert.ok(help.ok());
        const helpPage = load(await help.text());
        assert.equal(helpPage(".story-topic-panel a").attr("href"), new URL(target).pathname);
      }
    }
    assert.equal(await page.locator(".story-breadcrumb [aria-current=page]").count(), 1);
    const links = await page
      .locator(".story-guide-card h2 a")
      .evaluateAll((nodes) => nodes.map((a) => a.href));
    assert.ok(
      featured.every((href) => links.includes(href)),
      entry.route,
    );
    if (entry.id === "moodsk") {
      const guideLocale = entry.locale === "en-GB" ? "en" : entry.locale;
      const root = moodskCatalog[guideLocale];
      assert.deepEqual(
        links.map((link) => new URL(link).pathname).sort(),
        moodskAllSlugs.map((slug) => `${root}${slug}/`),
      );
      const directoryAlternates = await alternates(page);
      assert.deepEqual(Object.fromEntries(directoryAlternates), moodskAlternates());
      const languageRoutes = await page
        .locator("main .guide-languages a")
        .evaluateAll((items) => items.map((item) => item.getAttribute("href")));
      assert.deepEqual(languageRoutes, Object.values(moodskCatalog));
      assert.equal(
        await page.locator('main .guide-languages [aria-current="page"]').getAttribute("href"),
        root,
      );
      const covers = await page
        .locator(".story-guide-card img")
        .evaluateAll((images) => images.map((image) => image.getAttribute("src")));
      assert.deepEqual(
        covers.sort(),
        moodskAllSlugs.map((slug) => `/moodsk/assets/tutorials/covers/${slug}.webp`),
      );
    }
    if (entry.id === "tutu") {
      const guideLocale = entry.locale === "zh-Hant" ? "zh-Hans" : entry.locale;
      assert.equal(links.length, Object.keys(topics).length, target);
      for (const slug of [
        bugReportSlug,
        locationSlug,
        convertSlug,
        cutoutTroubleshootingSlug,
        markupTroubleshootingSlug,
        plateSlug,
        screenshotPdfSlug,
        stillPhotoSlug,
        compressSlug,
        compareSlug,
        squareSlug,
        pdfPageSlug,
        frameSlug,
        photoDateSlug,
        dateStampSlug,
        restoreSlug,
      ]) {
        const newGuide = tutuAlternates(slug)[guideLocale];
        assert.ok(links.includes(new URL(new URL(newGuide).pathname, origin).href), target);
      }
      const dates = await page
        .locator(".story-guide-card")
        .evaluateAll((cards) =>
          cards.map((card) => [
            new URL(card.querySelector("h2 a").href).pathname.split("/")[3],
            card.querySelector("time")?.dateTime,
          ]),
        );
      for (const [slug, date] of dates) {
        const fallback =
          guideLocale === "ja" || guideLocale === "ko" || tutuCopies[guideLocale][slug]
            ? "2026-12-03"
            : "2026-11-19";
        assert.equal(date, topics[slug]?.updated ?? fallback, slug);
      }
    }
    for (const href of links.filter((link) => !articles.has(link))) {
      const response = await page.request.get(href);
      assert.ok(response.ok(), href);
      const $ = load(await response.text());
      assert.equal($("h1").length, 1, href);
      const pathname = new URL(href).pathname;
      const archive = $("main.guide-article-page");
      assert.equal(archive.length, 1, href);
      if (/^\/typenote\/guides\/keyboard-sounds\//.test(pathname)) {
        const publicText = [
          archive.text(),
          $('meta[name="description"]').attr("content"),
          $('meta[property="og:description"]').attr("content"),
          ...$('script[type="application/ld+json"]')
            .map((_, script) => $(script).text())
            .get(),
        ].join(" ");
        assert.doesNotMatch(publicText, /8\s*(?:ms|milliseconds|毫秒)/i, href);
        assert.doesNotMatch(
          publicText,
          /smart mute keeps it quiet|智能静音会在你开会|スマートミュートで通話/i,
          href,
        );
        assert.match(publicText, /response varies|响应会因|応答はデバイス/i, href);
      }
      if (/\/dailyapod\/guides\/(?:apod-iphone-wallpaper|apod-image-copyright)\//.test(pathname)) {
        assert.ok(sitemap.has(`https://ajigu.com${pathname}`), href);
        assert.equal(archive.find(".workflow-steps li").length, 4, href);
        assert.ok(
          archive.find('.workflow-steps img[alt][src^="/dailyapod/assets/guides/"]').length,
          href,
        );
        assert.equal(
          $('link[rel="alternate"][hreflang]:not([hreflang="x-default"])').length,
          5,
          href,
        );
        const screenshot = archive.find(".workflow-steps img").first().attr("src");
        const kind = pathname.includes("apod-iphone-wallpaper") ? "share" : "credit";
        assert.equal(
          screenshot,
          `/dailyapod/assets/guides/${kind}-${$("html").attr("lang").toLowerCase()}.webp`,
          href,
        );
      }
      if (entry.id === "moodsk") {
        const slug = pathname.split("/").at(-2);
        const canonical = `https://ajigu.com${pathname}`;
        assert.equal($('link[rel="canonical"]').attr("href"), canonical);
        assert.ok(sitemap.has(canonical), canonical);
        assert.doesNotMatch($('meta[name="robots"]').attr("content") || "", /noindex/i);
        const alternateLinks = $('link[rel="alternate"][hreflang]')
          .map((_, tag) => [[$(tag).attr("hreflang"), $(tag).attr("href")]])
          .get();
        assert.deepEqual(Object.fromEntries(alternateLinks), moodskAlternates(slug), pathname);
        assert.equal(
          $('meta[property="og:image"]').attr("content"),
          `https://ajigu.com/moodsk/assets/tutorials/covers/${slug}.webp`,
        );
        const lang = Object.keys(moodskCatalog).find((language) =>
          pathname.startsWith(moodskCatalog[language]),
        );
        assert.equal(
          $("html").attr("lang"),
          lang === "en" && moodskArchive.includes(slug) ? "en-GB" : lang,
        );
        if (moodskSlugs.includes(slug) || ["ja", "ko"].includes(lang)) {
          const headings = archive.find(".guide-article-body h2[id]");
          assert.ok(headings.length >= 2, pathname);
          assert.deepEqual(
            archive
              .find(".guide-article-contents a")
              .map((_, a) => $(a).attr("href"))
              .get(),
            headings.map((_, h) => `#${$(h).attr("id")}`).get(),
            pathname,
          );
        }
      }
      assert.deepEqual(
        archive
          .children()
          .toArray()
          .map((element) => (element.tagName === "article" ? "article" : $(element).attr("id"))),
        ["article", "download", "related"],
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
      if (
        /^\/dailyapod\/guides\/(?:nasa-picture-on-my-birthday|find-apod-by-date|apod-widget-iphone)\//.test(
          pathname,
        )
      ) {
        assert.equal(archive.find(".guide-article-cover").length, 0, href);
      }
      if (
        /^\/dailyapod\/guides\/(?:what-is-apod|nasa-picture-on-my-birthday|find-apod-by-date|apod-widget-iphone)\//.test(
          pathname,
        )
      ) {
        const figure = archive.find(".guide-article-body figure.dailyapod-guide-image");
        assert.equal(figure.length, 1, href);
        assert.ok(figure.find("img").attr("alt"), href);
        assert.ok(figure.find("figcaption").text().trim(), href);
        assert.equal(
          figure.closest("section").attr("id"),
          pathname.includes("what-is-apod") ? "section-1" : "section-2",
          href,
        );
        if (pathname.includes("nasa-picture-on-my-birthday")) {
          const hubble = archive.find("#section-4 figure.dailyapod-hubble-image");
          assert.equal(hubble.length, 1, href);
          assert.match(hubble.find("img").attr("src"), /\/hubble-article-[\w-]+\.webp$/, href);
          assert.ok(
            hubble.find("img").attr("alt") && hubble.find("figcaption").text().trim(),
            href,
          );
        }
        if (
          pathname.includes("nasa-picture-on-my-birthday") ||
          pathname.includes("apod-widget-iphone")
        ) {
          const section = pathname.includes("nasa-picture-on-my-birthday")
            ? "#section-3"
            : "#section-5";
          assert.equal(archive.find(`${section} .dailyapod-guide-additions h3`).length, 2, href);
        }
      }
      if (pathname === "/dailyapod/guides/nasa-picture-on-my-birthday/") {
        const title = "NASA APOD on Your Birthday: Find the Picture by Date";
        assert.equal($("h1").text(), title);
        assert.equal($("title").text(), title + " | DailyApod");
        assert.equal($('meta[property="og:title"]').attr("content"), title);
        assert.equal(
          $('.guide-article-intro a[href="https://science.nasa.gov/apod/archive/"]').length,
          1,
        );
        assert.equal($('.guide-article-intro a[href="#section-2"]').length, 1);
        assert.equal($("#section-2").length, 1);
      }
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
      [
        "/tutu/guides/zh-hans/",
        "/tutu/guides/ja/",
        "/tutu/guides/ko/",
        "/dailyapod/guides/",
        "/loglift/guides/",
      ].includes(new URL(target).pathname)
    ) {
      for (const image of await page.locator(".story-guide-card img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((img) => img.decode());
      }
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await page.screenshot({
        path: path.join(evidence, `${entry.id}-${entry.locale}-directory.png`),
        fullPage: true,
      });
    }
  }
  for (const [slug, topic] of Object.entries(topics)) {
    for (const [locale, suffix] of Object.entries(tutuLocales)) {
      const route = `/tutu/guides/${slug}/${suffix}`;
      await page.setViewportSize({ width: 320, height: 840 });
      await page.goto(origin + route, { waitUntil: "domcontentloaded" });
      await checkTutuSEO(page, tutuAlternates(slug), locale, sitemap);
      const copy = tutuCopies[locale][slug];
      if (!copy) continue;
      const article = page.locator("article.guide-article-reading");
      const title = (await article.locator("h1").textContent()).trim();
      assert.equal(await page.title(), `${title} | TUTU`, route);
      assert.ok(await page.locator('meta[name="description"]').getAttribute("content"), route);
      assert.equal(await article.locator("#steps li").count(), copy.steps.length);
      assert.ok((await article.locator("#questions h3").count()) >= 2, route);
      for (const { id, title, paragraphs, image, links } of copy.sections) {
        const section = article.locator(`#${id}`);
        assert.equal(await section.locator("h2").innerText(), title, route);
        assert.deepEqual(await section.locator("p").allTextContents(), paragraphs, route);
        for (const { href, title: linkTitle } of links ?? []) {
          const link = section.locator(`a[href="${href}"]`);
          assert.equal(await link.textContent(), linkTitle, route);
          const url = new URL(href, origin);
          assert.equal(url.origin, origin);
          const related = await page.request.get(url.href);
          assert.ok(related.ok(), href);
          if (url.hash) assert.equal(load(await related.text())(url.hash).length, 1, href);
        }
        if (image) {
          const illustration = section.locator("figure img");
          assert.equal(await illustration.getAttribute("alt"), image.alt, route);
          assert.equal(await illustration.getAttribute("src"), image.src, route);
          assert.ok((await section.locator("figcaption").innerText()).includes(image.caption));
          await illustration.scrollIntoViewIfNeeded();
          await illustration.evaluate((element) => element.decode());
        }
      }
      const relatedGuideSlugs =
        {
          "annotate-screenshot-iphone": [
            bugReportSlug,
            markupTroubleshootingSlug,
            screenshotPdfSlug,
          ],
          [markupTroubleshootingSlug]: ["annotate-screenshot-iphone", bugReportSlug],
          "extract-subject-from-photo-iphone": [cutoutTroubleshootingSlug],
          [cutoutTroubleshootingSlug]: [
            "extract-subject-from-photo-iphone",
            "make-sticker-from-photo-iphone",
          ],
          [bugReportSlug]: ["annotate-screenshot-iphone"],
          [privacySlug]: [locationSlug, plateSlug],
          [plateSlug]: [privacySlug, locationSlug, stillPhotoSlug],
          [screenshotPdfSlug]: ["annotate-screenshot-iphone", bugReportSlug, privacySlug],
          [stillPhotoSlug]: ["make-sticker-from-photo-iphone", convertSlug],
          "make-sticker-from-photo-iphone": [stillPhotoSlug],
          [locationSlug]: [privacySlug, convertSlug],
          [convertSlug]: ["getting-started", locationSlug, compressSlug],
          [compressSlug]: [convertSlug, screenshotPdfSlug],
          [compareSlug]: ["remove-objects-from-photos-iphone", screenshotPdfSlug],
          [squareSlug]: [compressSlug, "watermark-photos-iphone", convertSlug],
          [pdfPageSlug]: [screenshotPdfSlug, "annotate-screenshot-iphone", compressSlug],
          [frameSlug]: [stillPhotoSlug, "annotate-screenshot-iphone", "getting-started"],
          [photoDateSlug]: ["getting-started", locationSlug, stillPhotoSlug],
          [dateStampSlug]: ["remove-text-from-picture-iphone", photoDateSlug, squareSlug],
          [restoreSlug]: ["getting-started", photoDateSlug, "remove-text-from-picture-iphone"],
          "remove-objects-from-photos-iphone": [compareSlug],
          "getting-started": [convertSlug],
        }[slug] ?? [];
      for (const related of relatedGuideSlugs) {
        assert.equal(
          await page.locator(`#related a[href="/tutu/guides/${related}/${suffix}"]`).count(),
          1,
          route,
        );
      }
      if (topic.illustration) {
        assert.equal(await article.locator(".editorial-meta").count(), 0, route);
        assert.equal(await article.locator("#demo img").getAttribute("alt"), copy.imageAlt, route);
      }
      if (["ja", "ko"].includes(locale)) {
        await checkTutuStore(page, locale);
        if (!topic.illustration)
          assert.match(
            await article.locator(".editorial-meta").textContent(),
            /1\.1\.2.*Premium/s,
            route,
          );
        if (topic.shot)
          assert.match(
            await article.locator("#demo img").getAttribute("src"),
            new RegExp(`/app-store-1\.1/${locale}/`),
            route,
          );
      }
      const anchors = await article
        .locator("nav a[href^='#']")
        .evaluateAll((links) => links.map((link) => document.querySelectorAll(link.hash).length));
      assert.ok(
        anchors.length === copy.sections.length + 4 && anchors.every((count) => count === 1),
        route,
      );
      await article.locator('nav a[href="#demo"]').click();
      const screenshot = article.locator("#demo img");
      await screenshot.scrollIntoViewIfNeeded();
      await screenshot.evaluate((image) => image.decode());
      const video = article.locator("#demo video");
      assert.equal(await video.count(), Number(Boolean(topic.video)));
      if (topic.video) {
        await video.evaluate((player) => player.play());
        await page.waitForFunction(() => document.querySelector("#demo video").currentTime > 0);
        await video.evaluate((player) => player.pause());
      }
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false,
        `${route}: viewport overflow`,
      );
      await page.setViewportSize({ width: 1440, height: 1000 });
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false,
        `${route}: viewport overflow`,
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
      editorials.push({ route, video: Boolean(topic.video) });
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
    `${editorials.length} editorial pages and ${editorials.filter(({ video }) => video).length} inline clips passed.`,
  );
} finally {
  await browser.close();
  await preview.close();
}
