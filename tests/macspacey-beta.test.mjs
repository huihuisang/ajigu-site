import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = async (path) =>
  JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), "utf8"));
const download = "https://ajigu.com/macspacey/downloads/MacSpacey-1.0.2-10.dmg";

test("MacSpacey download and pricing are consistent in all locales", async () => {
  const pages = await read("apps/ajigu/src/products/macspacey/content/pages.json");
  const home = await read("apps/ajigu/src/content/home.json");
  const landing = await read("apps/ajigu/src/products/macspacey/content/landing.json");
  for (const { trial } of Object.values(landing)) {
    assert.match(trial, /\b100\b/);
    assert.doesNotMatch(trial, /1\.x/);
    assert.match(trial, /(?:einen|un|um) Mac/);
  }
  const facts = await read("apps/ajigu/src/content/product-facts.json");
  assert.match(facts.macspacey.note, /100 free switches/);
  assert.deepEqual(
    pages.map(({ locale }) => locale),
    ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
  );
  for (const page of pages) {
    const closing = page.sections.find(({ id }) => id === "download");
    const faq = page.sections.find(({ id }) => id === "faq");
    assert.equal(closing.links[0].href, download);
    assert.equal(closing.links[1].href, "https://www.creem.io/product/prod_1mBqmblLmGvrN4Wh9F4J7w");
    assert.doesNotMatch(closing.body, /MACSTART/);
    for (const content of [closing.body, faq.questions.map(({ answer }) => answer).join(" ")]) {
      assert.match(content, /14\.99/);
      assert.doesNotMatch(content, /1\.x/);
      assert.match(content, /one Mac|1 台 Mac|Mac 1台|Mac 1대/);
      assert.match(content, /\b100\b/);
    }
    assert.ok(page.footerLinks.some(({ href }) => href === "/macspacey/privacy/"));
    assert.ok(page.footerLinks.some(({ href }) => href === "/macspacey/terms/"));
    assert.ok(page.footerLinks.some(({ href }) => href === "mailto:support@ajigu.com"));
    const card = home
      .find(({ locale }) => locale === page.locale)
      .products.find(({ id }) => id === "macspacey");
    assert.equal(card.url, page.route);
    assert.match(card.description, /\b100\b/);
  }
});
