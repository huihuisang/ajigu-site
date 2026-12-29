import { createHash } from "node:crypto";
import { readFile, writeFile, appendFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { setTimeout as delay } from "node:timers/promises";
import { load } from "cheerio";

const origin = "https://ajigu.com";
const keyFile = "006457a8747962bd1d5a650d6b9a5365.txt";

function localPath(url) {
  const parsed = new URL(url);
  if (parsed.origin !== origin || origin + parsed.pathname !== url || !url.endsWith("/"))
    throw Error("Unexpected sitemap URL: " + url);
  return parsed.pathname;
}

// Compare searchable content, not generated CSS classes, island props or asset hashes.
export function fingerprint(html) {
  const $ = load(html);
  const values = (selector, attr) =>
    $(selector)
      .toArray()
      .map((el) => $(el).attr(attr) ?? "");
  const metadata = [
    $("html").attr("lang"),
    $("title").text(),
    values('meta[name="description"],meta[name="robots"],meta[property^="og:"]', "content"),
    $('link[rel="canonical"],link[hreflang]')
      .toArray()
      .map((el) => [$(el).attr("hreflang"), $(el).attr("href")]),
    $('script[type="application/ld+json"]')
      .toArray()
      .map((el) => JSON.parse($(el).html())),
  ];
  $("script,style,template,svg").remove();
  const content = [
    $("body").text().replace(/\s+/g, " ").trim(),
    values("body a[href]", "href"),
    values("body img[alt]", "alt"),
  ];
  return createHash("sha256")
    .update(JSON.stringify([metadata, content]))
    .digest("hex");
}

export async function manifest(root) {
  const xml = load(await readFile(join(root, "sitemap.xml"), "utf8"), { xml: true });
  const pages = {};
  for (const loc of xml("urlset > url > loc").toArray()) {
    const url = xml(loc).text().trim();
    const path = localPath(url);
    if (Object.hasOwn(pages, url)) throw Error("Duplicate URL: " + url);
    pages[url] = fingerprint(await readFile(join(root, path, "index.html"), "utf8"));
  }
  if (!pages[origin + "/"]) throw Error("Missing homepage in sitemap");
  return pages;
}

export function changes(before, after) {
  if (!before[origin + "/"] || !after[origin + "/"])
    throw Error("Missing baseline or current homepage");
  const urls = new Set([...Object.keys(before), ...Object.keys(after)]);
  const result = [];
  for (const url of urls) {
    localPath(url);
    if (before[url] !== after[url]) result.push(url);
  }
  return result.sort();
}

export async function retry(operation, wait = delay) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt === 3 || error.permanent) throw error;
      console.warn("Retrying IndexNow check:", error.message);
      await wait(5000 * 2 ** attempt);
    }
  }
}

export async function submit(urlList, key, request = fetch, wait = delay) {
  if (!urlList.length) return;
  urlList.forEach(localPath);
  if (urlList.length > 10000 || key + ".txt" !== keyFile)
    throw Error("Invalid IndexNow batch or key");
  return retry(async () => {
    const response = await request("https://www.bing.com/indexnow", {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: "ajigu.com",
        key,
        keyLocation: origin + "/" + keyFile,
        urlList,
      }),
    });
    const status = response.status;
    if (status === 200 || status === 202) return status;
    throw Object.assign(Error("Bing HTTP " + status), {
      permanent: status < 500 && ![408, 429].includes(status),
    });
  }, wait);
}

async function main() {
  const [site, previous, output] = process.argv.slice(2);
  const before = previous.endsWith(".json")
    ? JSON.parse(await readFile(previous, "utf8"))
    : await manifest(previous);
  const after = await manifest(site);
  const urls = changes(before, after);
  const sha = process.env.GITHUB_SHA;
  if (
    !sha ||
    JSON.parse(await readFile(join(site, "site-release.json"), "utf8")).sourceRevision !== sha
  )
    throw Error("Unexpected build revision");
  const get = async (path) => {
    const response = await fetch(origin + "/" + path + "?release=" + sha, {
      redirect: "error",
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw Error("Production HTTP " + response.status);
    return response.text();
  };
  await retry(async () => {
    if (JSON.parse(await get("site-release.json")).sourceRevision !== sha)
      throw Error("Production revision not ready");
  });
  console.log(Object.keys(after).length, "canonical pages,", urls.length, "changed", urls);
  if (urls.length) {
    await retry(async () => {
      if ((await get(keyFile)).trim() + ".txt" !== keyFile) throw Error("IndexNow key mismatch");
    });
  }
  const status = await submit(urls, keyFile.slice(0, -4));
  const message = status
    ? "Bing IndexNow HTTP " + status + " for " + urls.length + " URLs"
    : "No URL changes. Skipped Bing IndexNow.";
  console.log(message);
  if (process.env.GITHUB_STEP_SUMMARY)
    await appendFile(process.env.GITHUB_STEP_SUMMARY, message + "\n");
  await writeFile(output, JSON.stringify(after));
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
