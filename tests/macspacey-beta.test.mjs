import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = async (path) =>
  JSON.parse(await readFile(new URL(`../${path}`, import.meta.url), "utf8"));
const download = "https://ajigu.com/macspacey/downloads/MacSpacey-0.1.0-7.dmg";

test("MacSpacey beta and pricing are consistent in all locales", async () => {
  const pages = await read("apps/ajigu/src/products/deskdeck/content/pages.json");
  const home = await read("apps/ajigu/src/content/home.json");
  assert.deepEqual(
    pages.map(({ locale }) => locale),
    ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
  );
  for (const page of pages) {
    const closing = page.sections.find(({ id }) => id === "download");
    const faq = page.sections.find(({ id }) => id === "faq");
    assert.equal(closing.links[0].href, download);
    for (const content of [closing.body, faq.questions.map(({ answer }) => answer).join(" ")]) {
      assert.match(content, /29\.99/);
      assert.match(content, /1\.x/);
      assert.match(content, /30/);
    }
    assert.ok(page.footerLinks.some(({ href }) => href === "/macspacey/privacy/"));
    assert.ok(page.footerLinks.some(({ href }) => href === "/macspacey/terms/"));
    assert.ok(page.footerLinks.some(({ href }) => href === "mailto:support@ajigu.com"));
    const card = home
      .find(({ locale }) => locale === page.locale)
      .products.find(({ id }) => id === "deskdeck");
    assert.equal(card.url, page.route);
    assert.match(card.description, /30/);
  }
});
