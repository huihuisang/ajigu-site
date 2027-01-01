// Only modified, known leaf files can narrow verification. A rename is a delete + add.
const products = new Set([
  "dailyapod",
  "macspacey",
  "gosleep",
  "loglift",
  "moodsk",
  "nameplate",
  "tutu",
  "typenote",
  "walkbox",
]);
const home = new Set([
  "components/HomePage.astro",
  "components/home-gallery.js",
  "styles/gallery.css",
  "content/home.json",
  "content/gallery.json",
]);
const full = {
  suites: ["browser", "layout", "redirects", "header", "visual", "contact", "locale", "store"],
  targets: [],
};

export function planChanges(diff = "") {
  const fields = diff.split("\0");
  if (fields.pop() !== "" || !fields.length || fields.length % 2) return full;
  const targets = new Set();
  const suites = new Set();
  for (let i = 0; i < fields.length; i += 2) {
    if (fields[i] !== "M") return full;
    const file = fields[i + 1];
    if (file.startsWith("apps/ajigu/src/") && home.has(file.slice("apps/ajigu/src/".length))) {
      targets.add("home");
      for (const suite of ["browser", "visual", "header", "locale", "contact"]) suites.add(suite);
      continue;
    }
    if (
      /^apps\/ajigu\/src\/(content\/contact\.json|components\/ContactPage\.astro|styles\/contact\.css)$/.test(
        file,
      )
    ) {
      suites.add("contact");
      continue;
    }
    const gallery = file.match(
      /^apps\/ajigu\/public\/gallery\/(?:compact\/)?([a-z]+)-mockup\.webp$/,
    );
    const asset = file.match(
      /^apps\/ajigu\/public\/([a-z]+)\/assets\/.+\.(?:png|webp|jpg|jpeg|avif)$/,
    );
    const product =
      gallery?.[1] ??
      asset?.[1] ??
      file.match(
        /^apps\/ajigu\/src\/products\/([a-z]+)\/(?:Page\.astro|components\/[\w-]+\.(?:astro|tsx)|content\/(?:pages|editor|translations|story|landing)\.json)$/,
      )?.[1];
    if (!products.has(product)) return full;
    targets.add(product);
    targets.add("home");
    for (const suite of ["browser", "layout", "visual", "header"]) suites.add(suite);
    if (file.endsWith("/pages.json")) {
      suites.add("locale");
      suites.add("redirects");
    }
    if (product === "tutu" || product === "gosleep") suites.add("store");
  }
  return { suites: full.suites.filter((s) => suites.has(s)), targets: [...targets].sort() };
}

// Narrow data-only changes only when every file has a known consumer.
export function leafPlan(diff, versions) {
  const fields = diff.split("\0");
  if (fields.pop() !== "" || !fields.length || fields.length % 2) return null;
  const result = { order: false, images: [], locales: {}, json: [] };
  for (let i = 0; i < fields.length; i += 2) {
    const file = fields[i + 1];
    if (fields[i] !== "M") return null;
    const image = file.match(/^apps\/ajigu\/public\/gallery\/(compact\/)?([a-z]+)-mockup\.webp$/);
    if (image && products.has(image[2])) {
      result.images.push({ id: image[2], compact: !!image[1] });
      continue;
    }
    result.json.push(file);
    if (file === "apps/ajigu/src/content/works-order.json") {
      result.order = true;
      continue;
    }
    const product =
      file === "apps/ajigu/src/content/contact.json"
        ? "contact"
        : file.match(/^apps\/ajigu\/src\/products\/(moodsk|tutu)\/content\/story\.json$/)?.[1];
    if (!product) return null;
    const [before, after] = versions(file);
    if (!sameStructure(before, after)) return null;
    const locales = Object.keys(after).filter(
      (key) => JSON.stringify(before[key]) !== JSON.stringify(after[key]),
    );
    if (!locales.length) return null;
    result.locales[product] = locales;
  }
  return result;
}

function sameStructure(a, b) {
  if (a === b) return true;
  if (typeof a === "string" && typeof b === "string") {
    return !!b.trim() && ![a, b].some((v) => /https?:|^[/#]|mailto:|<[^>]+>/i.test(v));
  }
  if (
    !a ||
    !b ||
    typeof a !== "object" ||
    typeof b !== "object" ||
    Array.isArray(a) !== Array.isArray(b)
  )
    return false;
  return (
    Object.keys(a).length === Object.keys(b).length &&
    Object.keys(a).every((key) => Object.hasOwn(b, key) && sameStructure(a[key], b[key]))
  );
}
