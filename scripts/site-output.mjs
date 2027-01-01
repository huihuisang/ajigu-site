import { load } from "cheerio";
import legacySnippets from "../packages/site-kit/src/search/legacy.json" with { type: "json" };
import { cp, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  legacySites,
  origin,
  migrateURL,
  migrateText,
  migrateContent,
  productPath,
} from "../packages/site-kit/config/urls.mjs";

export async function files(directory, prefix = "") {
  const entries = await readdir(path.join(directory, prefix), { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? files(directory, path.join(prefix, entry.name))
          : [path.join(prefix, entry.name)],
      ),
    )
  ).flat();
}
/** Keep legacy navigation code in its original path space without changing global Location. */
export function namespaceNavigation(source, site) {
  const { base, domain } = legacySites[site];
  return `(function(location){\n${source}\n})({
    get pathname(){const p=window.location.pathname;return p===${JSON.stringify(base)}?'/':p.startsWith(${JSON.stringify(base + "/")})?p.slice(${base.length}):p;},
    get search(){return window.location.search;},
    get hash(){return window.location.hash;},
    get href(){return window.location.href;},
    replace(value){
      const p=this.pathname;
      const old=new URL(String(value),'https://${domain}'+p+this.search+this.hash);
      let target=old;
      if(old.hostname===${JSON.stringify(domain)}||old.hostname==='ajigu.com'){
        const pathname=old.hostname==='ajigu.com'?old.pathname:(old.pathname===${JSON.stringify(base)}||old.pathname.startsWith(${JSON.stringify(base + "/")})?old.pathname:${JSON.stringify(base)}+old.pathname);
        target=new URL(pathname+old.search+old.hash,window.location.origin);
      }
      const explicitKeys=new Set(target.searchParams.keys());
      for(const [key,value] of new URLSearchParams(window.location.search)){if(!explicitKeys.has(key))target.searchParams.append(key,value);}
      if(!target.hash)target.hash=window.location.hash;
      window.location.replace(target.href);
    }
  });\n`;
}
export function rewriteHTML(source, site, filename = "") {
  const $ = load(source);
  $("[href],[src],[poster],[action]").each((_, element) => {
    for (const attribute of ["href", "src", "poster", "action"]) {
      const value = $(element).attr(attribute);
      if (value) $(element).attr(attribute, migrateURL(value, site));
    }
  });
  $("meta[content]").each((_, element) => {
    const value = $(element).attr("content");
    if (/^(?:https?:\/\/|\/)[^\s]*$/.test(value))
      $(element).attr("content", migrateURL(value, site));
  });
  $("style").each((_, element) =>
    $(element).html(rewriteStatic($(element).html() || "", site, "inline.css")),
  );
  $("script").each((_, element) => {
    if ($(element).attr("src")) return;
    const text = $(element).html() || "";
    if ($(element).attr("type") === "application/ld+json") {
      $(element).html(
        JSON.stringify(migrateContent(JSON.parse(text), site)).replaceAll("<", "\\u003c"),
      );
    } else $(element).html(migrateText(text, site));
  });
  // The original Moodsk support and privacy documents lack a canonical link.
  if (
    site === "moodsk" &&
    ["support/index.html", "privacy/index.html"].includes(filename) &&
    !$('link[rel="canonical"]').length
  ) {
    const route = productPath(site, "/" + filename.replace(/index\.html$/, ""));
    $("<link>")
      .attr({ rel: "canonical", href: origin + route })
      .appendTo("head");
  }
  // Static support, privacy and about pages do not use the Astro layout.
  const canonical = $('link[rel="canonical"]').attr("href");
  const snippet = canonical && legacySnippets[new URL(canonical, origin).pathname];
  if (snippet?.title) {
    $("title").text(snippet.title);
    $('meta[property="og:title"], meta[name="twitter:title"]').attr("content", snippet.title);
  }
  if (snippet?.description)
    $(
      'meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]',
    ).attr("content", snippet.description);
  if (site === "gosleep") {
    $('a[href="https://github.com/huihuisang/snorz-site"]').attr(
      "href",
      "https://github.com/huihuisang",
    );
    $('a[href="https://github.com/huihuisang/snorz-site/security/advisories/new"]').attr(
      "href",
      "mailto:support@ajigu.com?subject=Go%20Sleep%20Private%20Report",
    );
  }
  return $.html();
}
export function rewriteStatic(source, site, filename) {
  if (filename.endsWith(".html")) return rewriteHTML(source, site, filename);
  if (filename.endsWith(".json"))
    return JSON.stringify(migrateContent(JSON.parse(source), site), null, 2) + "\n";
  if (filename.endsWith(".css"))
    return migrateText(source, site).replace(
      /url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g,
      (_, quote, value) => `url(${quote}${migrateURL(value, site)}${quote})`,
    );
  if (filename.endsWith(".js") && /(?:^|\/)lang(?:uage|-kit)\.js$/.test(filename))
    return namespaceNavigation(migrateText(source, site), site);
  return migrateText(source, site);
}
function escapeHTML(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}
export function redirectHTML(site, legacyPath, fallback = false) {
  const { base } = legacySites[site];
  const target = origin + productPath(site, legacyPath);
  const encoded = JSON.stringify(target).replaceAll("<", "\\u003c");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Moved to ajigu</title><link rel="canonical" href="${escapeHTML(target)}"><script>let target=new URL(${encoded});${fallback ? `target.pathname=${JSON.stringify(base)}+(location.pathname.startsWith('/')?location.pathname:'/'+location.pathname);` : ""}target.search=location.search;target.hash=location.hash;location.replace(target.href);</script><meta http-equiv="refresh" content="0;url=${escapeHTML(target)}"></head><body><p>This page has moved to <a href="${escapeHTML(target)}">${escapeHTML(target)}</a>.</p></body></html>\n`;
}
export async function writeRedirects(root, output, revision) {
  for (const [site, { domain }] of Object.entries(legacySites)) {
    const source = path.join(root, "apps/ajigu/public", site);
    const destination = path.join(output, "redirects", site);
    await mkdir(destination, { recursive: true });
    await cp(source, destination, { recursive: true });
    for (const folder of ["studio", "licenses", "gallery"]) {
      await cp(path.join(output, "ajigu", folder), path.join(destination, folder), {
        recursive: true,
      });
    }
    const sitemap = await readFile(path.join(source, "sitemap.xml"), "utf8");
    const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      ([, value]) => new URL(value).pathname,
    );
    for (const file of await files(source)) {
      if (file.endsWith(".html"))
        paths.push(file.endsWith("index.html") ? "/" + file.slice(0, -10) : "/" + file);
    }
    for (const route of new Set(paths)) {
      const file = path.join(destination, route, route.endsWith("/") ? "index.html" : "");
      await mkdir(path.dirname(file), { recursive: true });
      await writeFile(file, redirectHTML(site, route));
    }
    await writeFile(path.join(destination, "404.html"), redirectHTML(site, "/", true));
    await writeFile(path.join(destination, "CNAME"), domain + "\n");
    await writeFile(path.join(destination, ".nojekyll"), "");
    await writeFile(
      path.join(destination, "site-release.json"),
      JSON.stringify({
        sourceRepository: "huihuisang/ajigu-site",
        sourceRevision: revision,
        site,
        domain,
        mode: "redirect",
        targetBase: origin + legacySites[site].base + "/",
      }) + "\n",
    );
  }
}

// New-site product facts are maintained separately from the frozen legacy assets.
export async function writeProductLLMDocuments(root, directory) {
  for (const site of Object.keys(legacySites)) {
    const source = path.join(root, "apps/ajigu/src/content/llms", `${site}.txt`);
    await cp(source, path.join(directory, site, "llms.txt"));
  }
}

export async function transformPublic(root, directory) {
  const allURLs = [];
  const robotRules = [];
  const rootSitemap = await readFile(path.join(directory, "sitemap.xml"), "utf8");
  allURLs.push(...[...rootSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => value));
  const homes = JSON.parse(
    await readFile(path.join(root, "apps/ajigu/src/content/home.json"), "utf8"),
  );
  allURLs.push(
    ...homes.flatMap(({ route }) => [`${origin}${route}contact/`, `${origin}${route}explore/`]),
  );
  for (const site of Object.keys(legacySites)) {
    const product = path.join(directory, site);
    const sitemap = await readFile(path.join(product, "sitemap.xml"), "utf8");
    allURLs.push(
      ...[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => migrateURL(value, site)),
    );
    for (const file of await files(product)) {
      if (/\.(?:html|css|js|mjs|json|xml|txt)$/.test(file) && !/006457.*\.txt$/.test(file)) {
        const target = path.join(product, file);
        let text = await readFile(target, "utf8");
        text = rewriteStatic(text, site, file);
        if (file === "robots.txt") {
          text = text.replace(
            /^(Allow|Disallow):\s*(\/.*)$/gm,
            (_, rule, value) => `${rule}: ${productPath(site, value)}`,
          );
          robotRules.push(text.replace(/^Sitemap:.*$/gm, "").trim());
        }
        await writeFile(target, text);
      }
    }
  }
  const canonical = [...new Set(allURLs)];
  const guideUpdates = JSON.parse(
    await readFile(path.join(root, "apps/ajigu/src/content/dailyapod-guide-updates.json"), "utf8"),
  );
  const lastmod = new Map(
    Object.entries(guideUpdates).map(([route, date]) => [origin + route, date]),
  );
  for (const [url, date] of lastmod) {
    if (!canonical.includes(url) || !/^\d{4}-\d{2}-\d{2}$/.test(date))
      throw new Error(`Invalid explicit sitemap modification: ${url}`);
  }
  const entries = canonical
    .map((url) => {
      const updated = lastmod.get(url);
      return `<url><loc>${escapeHTML(url)}</loc>${updated ? `<lastmod>${updated}</lastmod>` : ""}</url>`;
    })
    .join("");
  await writeFile(
    path.join(directory, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>\n`,
  );
  const robots = path.join(directory, "robots.txt");
  await writeFile(robots, (await readFile(robots, "utf8")) + "\n" + robotRules.join("\n\n") + "\n");
  const llms = path.join(directory, "llms.txt");
  await writeFile(llms, migrateText(await readFile(llms, "utf8"), "ajigu"));
  await writeProductLLMDocuments(root, directory);
}
