import assert from "node:assert/strict";
import { load } from "cheerio";
import { startPreview } from "../scripts/preview-workspace.mjs";
import { chromium } from "@playwright/test";

const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
const origin = preview.origins.ajigu;
const site = "https://ajigu.com";
const root = "/macspacey/";
const languages = ["en", "zh-Hans", "zh-Hant", "ja", "ko", "de", "fr", "es", "pt-BR", "it"];
const pages = new Map(),
  links = [],
  external = new Set(),
  titles = new Set();
const browser = await chromium.launch({
  headless: true,
  channel: process.env.CI ? undefined : "chrome",
});
try {
  const map = await (await fetch(origin + "/sitemap.xml")).text();
  assert(!map.includes("/deskdeck/"));
  const paths = [...map.matchAll(/<loc>https:\/\/ajigu\.com(\/macspacey\/[^<]*)<\/loc>/g)].map(
    (m) => m[1],
  );
  assert.equal(paths.length, 160);
  assert.equal(new Set(paths).size, 160);
  let tables = 0;
  for (const path of paths) {
    const res = await fetch(origin + path);
    assert.equal(res.status, 200, path);
    const $ = load(await res.text());
    pages.set(path, $);
    assert.equal($("h1").length, 1, path);
    assert.equal($('link[rel="canonical"]').attr("href"), site + path);
    assert.equal($('meta[property="og:url"]').attr("content"), site + path);
    assert.doesNotMatch($("meta[name=robots]").attr("content") || "", /noindex/);
    assert($("meta[name=description]").attr("content")?.trim(), path);
    assert(!titles.has($("title").text()), path);
    titles.add($("title").text());
    const locale = $("html").attr("lang");
    assert(languages.includes(locale));
    const suffix = locale === "en" ? "" : locale.toLowerCase() + "/";
    const base = path.slice(0, path.length - suffix.length);
    assert.equal($("link[hreflang]").length, 11);
    for (const language of [...languages, "x-default"]) {
      const dest =
        base + (["en", "x-default"].includes(language) ? "" : language.toLowerCase() + "/");
      assert(paths.includes(dest), dest);
      assert.equal($('link[hreflang="' + language + '"]').attr("href"), site + dest);
      if (language !== "x-default")
        assert(
          $('a[data-language="' + language + '"]')
            .toArray()
            .some((a) => new URL($(a).attr("href"), site + path).pathname === dest),
          path + " -> " + dest,
        );
    }
    const targets = $("a[href]")
      .toArray()
      .map((a) => $(a).attr("href"));
    for (const cat of ["blog", "guides"])
      assert(targets.includes(root + cat + "/" + suffix), path + " " + cat);
    if (base !== root) {
      const type = base.startsWith(root + "blog/") ? "blog" : "guides";
      const dir = root + type + "/";
      if (base === dir) {
        const posts = new Set(
          $("main a[href]")
            .toArray()
            .map((a) => $(a).attr("href"))
            .filter((a) => a.startsWith(dir) && a !== path),
        );
        assert.equal(posts.size, type === "blog" ? 6 : 7, path);
      } else {
        const schemas = $('script[type="application/ld+json"]')
          .toArray()
          .map((a) => JSON.parse($(a).text()));
        assert(
          schemas.some(
            (s) =>
              s["@type"] === (type === "blog" ? "BlogPosting" : "Article") &&
              s.mainEntityOfPage === site + path &&
              s.inLanguage === locale,
          ),
          path,
        );
        const other = root + (type === "blog" ? "guides" : "blog") + "/";
        assert(
          targets.some((h) => h.startsWith(other) && h !== other + suffix && h.endsWith(suffix)),
          path,
        );
        if ($("table").length) {
          tables++;
          assert($("tbody tr").length >= 3);
        }
      }
    }
    for (const el of $(
      'a[href],img[src],source[src],video[src],video[poster],link[href],script[src],meta[property="og:image"]',
    ).toArray()) {
      for (const key of ["src", "href", "poster", "content"]) {
        const href = $(el).attr(key);
        if (!href || /^(mailto:|data:)/.test(href)) continue;
        const target = new URL(href, site + path);
        if (target.origin === site) links.push([path, target.pathname, target.hash]);
        else external.add(target.href);
      }
    }
  }
  assert.equal(tables, 30);
  const cache = new Map();
  for (const [path, dest, hash] of links) {
    if (!pages.has(dest) && !cache.has(dest)) {
      const res = await fetch(origin + dest);
      assert(res.ok, path + " -> " + dest);
      if (res.headers.get("content-type")?.includes("text/html"))
        cache.set(dest, load(await res.text()));
      else {
        await res.body?.cancel();
        cache.set(dest, null);
      }
    }
    if (hash) {
      const $ = pages.get(dest) || cache.get(dest);
      assert(
        $('[id="' + decodeURIComponent(hash.slice(1)) + '"]').length,
        path + " -> " + dest + hash,
      );
    }
  }
  for (const path of [
    ...paths.filter((p) => !p.startsWith(root + "blog/") && !/\/(de|fr|pt-br|es|it)\/$/.test(p)),
    root + "terms/",
    root + "privacy/",
  ]) {
    const $ = load(await (await fetch(origin + path.replace(root, "/deskdeck/"))).text());
    assert.equal($("meta[http-equiv=refresh]").attr("content"), "0;url=" + path);
  }
  console.log({
    pages: paths.length,
    links: links.length,
    anchors: links.filter((l) => l[2]).length,
    tables,
    external: external.size,
  });
  const errors = [];
  for (const width of [320, 1280]) {
    const page = await browser.newPage({
      viewport: { width, height: 840 },
      reducedMotion: "reduce",
      locale: "en-US",
    });
    page.on("pageerror", (e) => errors.push(e.message));
    for (const path of paths) {
      await page.goto(origin + path, { waitUntil: "domcontentloaded" });
      await page.evaluate(() => document.fonts.ready);
      const issues = await page.evaluate(() =>
        [
          document.documentElement,
          ...document.querySelectorAll("main h1,main h2,main p,table,.studio-nav"),
        ]
          .filter((el) => el.scrollWidth > el.clientWidth + 3 && el.clientWidth > 0)
          .map((el) => [el.tagName, el.scrollWidth, el.clientWidth]),
      );
      if (issues.length) errors.push([path, width, issues]);
      if (
        process.env.PROOF &&
        [
          root + "blog/",
          root + "blog/mission-control-vs-macspacey/zh-hans/",
          root + "guides/it/",
          root + "pt-br/",
        ].includes(path)
      ) {
        await page.screenshot({
          path: process.env.PROOF + "/" + width + path.replaceAll("/", "-") + ".png",
        });
      }
    }
    await page.close();
  }
  console.log(
    "Viewport checks",
    paths.length * 2,
    errors.length,
    JSON.stringify(errors.slice(0, 8)),
  );
  assert.equal(errors.length, 0);
  const page = await browser.newPage({
    viewport: { width: 1280, height: 880 },
    reducedMotion: "reduce",
    locale: "en-US",
  });
  for (const code of languages) {
    const suffix = code === "en" ? "" : code.toLowerCase() + "/";
    const route = "/macspacey/" + suffix;
    if (["en", "zh-Hans", "zh-Hant", "ja", "ko"].includes(code)) {
      await page.goto(origin + "/" + suffix);
      await page.locator('[data-product-id="macspacey"]').click();
      await page.waitForURL(origin + route);
    } else await page.goto(origin + route);
    const blog = "/macspacey/blog/" + suffix;
    const post = "/macspacey/blog/mission-control-vs-macspacey/" + suffix;
    await page.locator('header .story-nav-links a[href="' + blog + '"]').click();
    await page.waitForURL(origin + blog);
    await page.locator('main a[href="' + post + '"]').click();
    await page.waitForURL(origin + post);
    assert.equal(await page.locator("table").count(), 1);
    await page.locator(".further a").first().click();
    await page.waitForURL(origin + "/macspacey/guides/mission-control/" + suffix);
    assert.equal(await page.locator("html").getAttribute("lang"), code);
    await page
      .locator('main a[href="' + post + '"]')
      .first()
      .click();
    await page.waitForURL(origin + post);
    await page.locator('#languages [lang="en"]').click();
    await page.waitForURL(origin + "/macspacey/blog/mission-control-vs-macspacey/?lang=en");
    console.log(code, "passed");
  }
  await page.close();
} finally {
  await browser.close();
  await preview.close();
}
