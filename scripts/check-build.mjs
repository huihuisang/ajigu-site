import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { load } from "cheerio";
import { studioPaths } from "../packages/site-kit/config/paths.mjs";
import {
  legacySites,
  origin,
  migrateURL,
  productPath,
  migrateContent,
} from "../packages/site-kit/config/urls.mjs";
import {
  guideArchiveContent,
  guideIndexes,
  guideIndexContent,
  isArchivedGuide,
} from "../packages/site-kit/config/guide-indexes.mjs";
import { addMoodskAbout, files } from "./site-output.mjs";
import { migrateText } from "../packages/site-kit/config/urls.mjs";
import { experiments } from "../apps/ajigu/src/content/experiments.ts";
import { correctTypeNoteGuide } from "../apps/ajigu/src/content/typenote-guide-presentation.ts";
import tutuEn from "../apps/ajigu/src/products/tutu/content/editorial-en.json" with { type: "json" };
import tutuZh from "../apps/ajigu/src/products/tutu/content/editorial-zh-hans.json" with { type: "json" };

import {
  birthdayGuideDescription,
  birthdayGuidePath,
  birthdayGuideTitle,
  omitUnrelatedGuideCover,
} from "../apps/ajigu/src/content/dailyapod-guide-presentation.ts";

const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const json = async (file) => JSON.parse(await readFile(file, "utf8"));
const guideEntries = ($) =>
  $(".story-guide-card")
    .map((_, article) => ({
      title: $(article).find("h2 a").text().trim(),
      href: $(article).find("h2 a").attr("href"),
      description: $(article).find("h2 + p").text().trim(),
    }))
    .get();
const urlFile = (directory, pathname) =>
  path.join(directory, decodeURIComponent(pathname), pathname.endsWith("/") ? "index.html" : "");
export async function checkBuild() {
  const locations = studioPaths("ajigu"),
    expected = process.env.STUDIO_REVISION || process.env.GITHUB_SHA;
  assert.equal((await readFile(path.join(locations.site, "CNAME"), "utf8")).trim(), "ajigu.com");
  await access(path.join(locations.site, ".nojekyll"));
  const favicon = await readFile(path.join(locations.site, "favicon.ico"));
  assert.equal(favicon.readUInt16LE(2), 1);
  assert.equal(
    digest(favicon.subarray(22)),
    digest(await readFile(path.join(locations.root, "assets/favicon.png"))),
  );
  if (expected)
    assert.deepEqual(await json(path.join(locations.site, "site-release.json")), {
      sourceRepository: "huihuisang/ajigu-site",
      sourceRevision: expected,
      site: "ajigu",
      domain: "ajigu.com",
      mode: "site",
    });
  for (const filename of ["BingSiteAuth.xml", "006457a8747962bd1d5a650d6b9a5365.txt"])
    assert.equal(
      digest(await readFile(path.join(locations.site, filename))),
      digest(await readFile(path.join(locations.root, filename))),
    );
  const sitemap = await readFile(path.join(locations.site, "sitemap.xml"), "utf8");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  const rootSitemap = await readFile(path.join(locations.root, "sitemap.xml"), "utf8");
  const expectedURLs = [...rootSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  const homes = await json(path.join(locations.root, "apps/ajigu/src/content/home.json"));
  expectedURLs.push(
    ...homes.flatMap(({ route }) => [`${origin}${route}contact/`, `${origin}${route}explore/`]),
  );
  for (const [site] of Object.entries(legacySites)) {
    const source = await readFile(
      path.join(locations.root, "apps/ajigu/public", site, "sitemap.xml"),
      "utf8",
    );
    expectedURLs.push(
      ...[...source.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => migrateURL(url, site)),
    );
  }
  assert.deepEqual([...urls].sort(), [...new Set(expectedURLs)].sort());
  assert.equal(new Set(urls).size, urls.length);
  const guideUpdates = await json(
    path.join(locations.root, "apps/ajigu/src/content/dailyapod-guide-updates.json"),
  );
  const $sitemap = load(sitemap, { xml: true });
  const datedEntries = $sitemap("url")
    .toArray()
    .filter((entry) => $sitemap(entry).find("lastmod").length);
  assert.equal(datedEntries.length, Object.keys(guideUpdates).length);
  for (const entry of datedEntries) {
    const $entry = $sitemap(entry);
    const route = new URL($entry.find("loc").text()).pathname;
    const date = guideUpdates[route];
    assert.ok(date, `Unexpected sitemap lastmod: ${route}`);
    assert.equal($entry.find("lastmod").length, 1, route);
    assert.equal($entry.find("lastmod").text(), date, route);
    const $page = load(await readFile(urlFile(locations.site, route), "utf8"));
    assert.equal($page("time[datetime]").first().attr("datetime"), date, route);
    const article = $page("script[type='application/ld+json']")
      .toArray()
      .map((element) => JSON.parse($page(element).html()))
      .filter((entity) => entity["@type"] === "Article");
    assert.equal(article.length, 1, route);
    assert.equal(article[0].dateModified, date, route);
  }

  // Guide indexes, support pages and policies may be linked outside the sitemap.
  const canonicalPages = new Set(urls);
  for (const file of await files(locations.site)) {
    if (path.basename(file) !== "index.html") continue;
    const url = new URL(file.slice(0, -"index.html".length), origin + "/").href;
    if (canonicalPages.has(url)) continue;
    const $ = load(await readFile(path.join(locations.site, file), "utf8"));
    if (!$('meta[http-equiv="refresh"]').length) canonicalPages.add(url);
  }
  const titles = new Set();
  const descriptions = new Set();
  for (const url of canonicalPages) {
    assert.equal(new URL(url).origin, origin);
    const html = await readFile(urlFile(locations.site, new URL(url).pathname), "utf8"),
      $ = load(html);
    assert.deepEqual(
      $("link[rel=canonical]")
        .map((_, el) => $(el).attr("href"))
        .get(),
      [url],
    );
    assert.equal($("h1").length, 1, url);
    for (const [selector, seen, min, max] of [
      ["title", titles, 10, 60],
      ['meta[name="description"]', descriptions, 70, 160],
    ]) {
      const element = $(selector);
      assert.equal(element.length, 1, url + " " + selector);
      const value = (selector === "title" ? element.text() : element.attr("content") || "").trim();
      assert(
        value.length >= min && value.length <= max,
        url + " " + selector + " length " + value.length,
      );
      assert(!seen.has(value), url + " duplicate " + selector);
      seen.add(value);
    }
    for (const text of $("script[type='application/ld+json']")
      .map((_, el) => $(el).html())
      .get())
      JSON.parse(text);
    for (const el of $(
      "a[href],img[src],script[src],link[href],source[src],video[src],video[poster]",
    ).toArray()) {
      const href = $(el).attr("src") || $(el).attr("href") || $(el).attr("poster");
      if (!href || /^(?:data:|#|mailto:|tel:|javascript:)/.test(href)) continue;
      const target = new URL(href, url);
      assert.ok(
        !Object.values(legacySites).some((site) => site.domain === target.hostname),
        `${url}: old-host dependency ${href}`,
      );
      if (target.origin === origin) await access(urlFile(locations.site, target.pathname));
    }
  }
  const entries = experiments.toSorted((a, b) => b.date.localeCompare(a.date));
  assert.ok(entries.length > 0);
  assert.equal(new Set(entries.map((entry) => entry.href)).size, entries.length);
  for (const { route, locale } of homes) {
    const explore = route + "explore/";
    for (const href of [route, route + "contact/", explore]) {
      const $ = load(await readFile(urlFile(locations.site, href), "utf8"));
      const link = $("header a").filter((_, a) => $(a).attr("href") === explore);
      assert.equal(link.length, 1, href);
      if (href !== explore) continue;
      assert.equal(link.attr("aria-current"), "page");
      assert.equal($("html").attr("lang"), locale);
      assert.equal($("meta[property='og:url']").attr("content"), origin + explore);
      assert.deepEqual(
        $("link[hreflang]")
          .map((_, a) => $(a).attr("href"))
          .get(),
        [...homes, homes[0]].map((h) => origin + h.route + "explore/"),
      );
      const cards = $("main article");
      assert.equal(cards.length, entries.length);
      for (const [i, entry] of entries.entries()) {
        const card = cards.eq(i);
        assert.equal(card.find("h2").text().trim(), entry.text[locale].title);
        assert.equal(card.find("a").attr("href"), entry.href);
        assert.equal(card.find("a").attr("target"), "_blank");
        assert.equal(card.find("time").attr("datetime"), entry.date);
        await access(urlFile(locations.site, entry.poster));
        if (entry.preview) {
          const video = card.find("video");
          assert.equal(video.attr("poster"), entry.poster);
          assert.equal(video.attr("preload"), "none");
          assert.equal(video.attr("src"), entry.preview);
          assert.ok(!video.is("[autoplay]"));
        } else assert.equal(card.find("img").attr("src"), entry.poster);
      }
    }
  }
  const summaries = [];
  for (const [site, { domain, base }] of Object.entries(legacySites)) {
    const source = path.join(locations.root, "apps/ajigu/public", site);
    const contract = await json(
      path.join(locations.root, `apps/ajigu/src/products/${site}/compatibility.json`),
    );
    const marketing =
      site === "typenote"
        ? [{ route: "/", locale: "en" }]
        : await json(
            path.join(locations.root, `apps/ajigu/src/products/${site}/content/pages.json`),
          );
    for (const page of marketing) {
      const route = productPath(site, page.route),
        html = await readFile(urlFile(locations.site, route), "utf8"),
        $ = load(html);
      assert.equal($("html").attr("lang"), page.locale);
      assert.equal($("main.detail-flow").length, 1);
      assert.equal($(".product-art").length, 1);
      if (page.actions) {
        const links = $("a[href]")
          .map((_, el) => $(el).attr("href"))
          .get();
        for (const action of page.actions)
          assert.ok(links.includes(migrateURL(action.href, site)), `${route}: missing action`);
      }
      if (site !== "typenote") {
        const metadata = migrateContent(page.metadata, site);
        assert.deepEqual(
          $("link[hreflang]")
            .map((_, el) => $(el).attr("href"))
            .get(),
          metadata.links.filter((link) => link.hreflang).map((link) => link.href),
        );
      }
    }
    const legacyDirectory = path.join(locations.output, "redirects", site);
    assert.equal((await readFile(path.join(legacyDirectory, "CNAME"), "utf8")).trim(), domain);
    const marker = await json(path.join(legacyDirectory, "site-release.json"));
    assert.equal(marker.mode, "redirect");
    assert.equal(marker.domain, domain);
    assert.equal(marker.targetBase, origin + base + "/");
    if (expected) assert.equal(marker.sourceRevision, expected);
    const oldSitemap = await readFile(path.join(source, "sitemap.xml"), "utf8");
    const oldURLs = [...oldSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
    for (const url of oldURLs) {
      const route = new URL(url).pathname,
        $ = load(await readFile(urlFile(legacyDirectory, route), "utf8"));
      assert.equal($("link[rel=canonical]").attr("href"), migrateURL(url, site));
      assert.match($("meta[http-equiv=refresh]").attr("content"), /^0;url=https:\/\/ajigu.com\//);
      assert.equal($("astro-island").length, 0);
    }
    for (const file of await files(source)) {
      await access(path.join(locations.site, site, file));
      if (file.endsWith(".html")) {
        const originalHTML = await readFile(path.join(source, file), "utf8");
        const route = `/${site}/${file.replace(/index\.html$/, "")}`;
        const original = load(correctTypeNoteGuide(route, originalHTML));
        const transformed = load(await readFile(path.join(locations.site, site, file), "utf8"));
        original("script,style").remove();
        transformed("script,style").remove();
        const editorialSlug =
          site === "tutu" && file.match(/^guides\/([^/]+)\/(?:zh-hans\/)?index\.html$/)?.[1];
        const editorials = site === "tutu" ? (file.includes("/zh-hans/") ? tutuZh : tutuEn) : {};
        if (editorialSlug && Object.hasOwn(editorials, editorialSlug)) {
          const article = editorials[editorialSlug];
          assert.equal(transformed("article h1").text(), article.title, file);
          assert.equal(transformed("article #steps li").length, article.steps.length, file);
          for (const { id, title } of article.sections) {
            assert.equal(transformed(`#${id} h2`).text(), title, file);
          }
        } else if (guideIndexes[site]?.includes(file)) {
          const expected = guideIndexContent(original, site);
          assert.equal(transformed("main h1").text(), expected.title);
          assert.equal(transformed(".story-library-heading p").text(), expected.description);
          const archivedSlugs = new Set(expected.entries.map(({ href }) => href.split("/")[2]));
          const archivedEntries = expected.entries.map((entry) => {
            const slug = entry.href.split("/")[2];
            const editorial = Object.hasOwn(editorials, slug) ? editorials[slug] : undefined;
            const href = migrateURL(entry.href, site);
            return {
              title:
                href === birthdayGuidePath ? birthdayGuideTitle : (editorial?.title ?? entry.title),
              href,
              description:
                href === birthdayGuidePath
                  ? birthdayGuideDescription
                  : (editorial?.description ?? entry.description),
            };
          });
          const localizedSuffix = file.includes("/zh-hans/") ? "zh-hans/" : "";
          const editorialEntries = Object.entries(editorials)
            .filter(([slug]) => !archivedSlugs.has(slug))
            .map(([slug, { title, description }]) => ({
              title,
              href: `/tutu/guides/${slug}/${localizedSuffix}`,
              description,
            }));
          const publishedEntries = guideEntries(transformed);
          // These products keep archived entries first and append new guides.
          const retainedEntries =
            site === "moodsk" || site === "dailyapod"
              ? publishedEntries.slice(0, archivedEntries.length)
              : publishedEntries;
          assert.deepEqual(retainedEntries, [...archivedEntries, ...editorialEntries], file);
        } else if (isArchivedGuide(site, file)) {
          const expected = guideArchiveContent(original);
          const normalize = (text) => text.replace(/\s+/g, "");
          const body = transformed(".guide-article-body");
          const archiveOnly = body.clone();
          const addedFigures = archiveOnly.find("figure.dailyapod-guide-image");
          const hubbleFigures = archiveOnly.find("figure.dailyapod-hubble-image");
          const additions = archiveOnly.find(".dailyapod-guide-additions");
          if (site === "dailyapod") {
            assert.equal(addedFigures.length, 1, `${file}: expected one app screenshot`);
            const image = addedFigures.find("img");
            const widget = file.includes("apod-widget-iphone/");
            assert.equal(
              image.attr("src"),
              widget ? "/dailyapod/assets/img/shot3.jpg" : "/studio/screens/dailyapod-home.webp",
              file,
            );
            assert.ok(image.attr("alt") && addedFigures.find("figcaption").text().trim(), file);
            addedFigures.remove();
            const birthday = file.includes("nasa-picture-on-my-birthday/");
            assert.equal(additions.length, birthday || widget ? 1 : 0, file);
            if (birthday || widget) {
              assert.equal(additions.find("h3").length, 2, file);
              additions.remove();
            }
            assert.equal(hubbleFigures.length, birthday ? 1 : 0, file);
            if (birthday) {
              assert.equal(hubbleFigures.closest("section").attr("id"), "section-4", file);
              assert.match(
                hubbleFigures.find("img").attr("src"),
                /\/hubble-article-[\w-]+\.webp$/,
                file,
              );
              assert.ok(
                hubbleFigures.find("img").attr("alt") &&
                  hubbleFigures.find("figcaption").text().trim(),
                file,
              );
              hubbleFigures.remove();
            }
          } else {
            assert.equal(addedFigures.length, 0, file);
            assert.equal(hubbleFigures.length, 0, file);
            assert.equal(additions.length, 0, file);
          }
          const route = `/${site}/${file.replace(/index\.html$/, "")}`;
          assert.equal(
            transformed(".guide-article-reading h1").text(),
            route === birthdayGuidePath ? birthdayGuideTitle : expected.title,
            file,
          );
          if (omitUnrelatedGuideCover(route))
            assert.equal(transformed(".guide-article-cover").length, 0, file);
          if (route === birthdayGuidePath) {
            assert.equal(transformed("title").text(), `${birthdayGuideTitle} | DailyApod`);
            assert.equal(
              transformed('meta[name="description"]').attr("content"),
              birthdayGuideDescription,
            );
            assert.equal(
              transformed('.guide-article-intro a[href="https://science.nasa.gov/apod/archive/"]')
                .length,
              1,
            );
            assert.equal(transformed('.guide-article-intro a[href="#section-2"]').length, 1);
          }
          assert.equal(
            normalize(archiveOnly.text()),
            normalize(migrateText(expected.bodyText, site)),
            `${site}: changed guide body ${file}`,
          );
          const attachments = ($, root) =>
            $(root)
              .find("img[src], video[src], video[poster], source[src]")
              .toArray()
              .flatMap((item) =>
                ["src", "poster"].map((attribute) => $(item).attr(attribute)).filter(Boolean),
              );
          const archiveBody = load(`<div id="article">${expected.body}</div>`);
          assert.deepEqual(
            attachments(transformed, archiveOnly),
            attachments(archiveBody, archiveBody("#article")).map((href) => migrateURL(href, site)),
            `${site}: guide media ${file}`,
          );
          const links = ($, root) =>
            $(root)
              .find("a[href]")
              .map((_, anchor) => $(anchor).attr("href"))
              .get();
          assert.deepEqual(
            links(transformed, archiveOnly),
            links(archiveBody, archiveBody("#article")).map((href) => migrateURL(href, site)),
            `${site}: guide body links ${file}`,
          );
          for (const link of original('link[rel="alternate"][hreflang]').toArray()) {
            const locale = original(link).attr("hreflang");
            assert.equal(
              transformed(`link[rel="alternate"][hreflang="${locale}"]`).attr("href"),
              migrateURL(original(link).attr("href"), site),
              `${site}: guide language ${file}`,
            );
          }
        } else {
          const normalize = (text) => text.replace(/\s+/g, "");
          if (site === "moodsk" && /^(?:(?:ja|ko|zh-hans)\/)?about\/index\.html$/.test(file)) {
            const before = original("#about p").length;
            addMoodskAbout(original, file);
            assert.equal(transformed("#about p").length, before + 2, file);
          }
          assert.equal(
            normalize(transformed("body").text()),
            normalize(migrateText(original("body").text(), site)),
            `${site}: changed document content ${file}`,
          );
        }
      }
      if (file !== "CNAME" && !file.endsWith(".html"))
        assert.equal(
          digest(await readFile(path.join(source, file))),
          digest(await readFile(path.join(legacyDirectory, file))),
          `${site}: legacy resource ${file}`,
        );
      if (!/\.(?:html|css|js|mjs|json|xml|txt)$/.test(file))
        assert.equal(
          digest(await readFile(path.join(source, file))),
          digest(await readFile(path.join(locations.site, site, file))),
          `${site}: binary resource ${file}`,
        );
    }
    for (const [file, sha] of Object.entries(contract.legacyStudio || {}))
      assert.equal(
        digest(await readFile(path.join(legacyDirectory, file))),
        sha,
        `${site}: shared legacy resource ${file}`,
      );
    summaries.push({
      site,
      canonicalBase: origin + base + "/",
      pages: oldURLs.length,
      redirectDomain: domain,
      resources: "passed",
    });
  }
  return [
    {
      site: "ajigu",
      domain: "ajigu.com",
      pages: urls.length,
      products: summaries,
      canonical: "passed",
    },
  ];
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url))
  console.log(JSON.stringify({ buildChecks: await checkBuild() }, null, 2));
