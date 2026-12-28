import assert from "node:assert/strict";
import test from "node:test";
import { filmSources } from "../apps/ajigu/src/products/moodsk/content/film.ts";

const ids = { youtube: "test_video1", bilibili: "BV1234567890" };

test("Moodsk uses the site locale and matching player chapter parameters", () => {
  for (const locale of ["en-GB", "ja", "ko", "zh-Hant", "zh-Hans"]) {
    const sources = filmSources(locale, ids);
    assert.deepEqual(
      sources.map(({ label }) => label),
      locale === "zh-Hans" ? ["Bilibili", "YouTube"] : ["YouTube", "Bilibili"],
    );
    for (const { label, url } of sources) {
      const player = new URL(url + 24);
      const youtube = label === "YouTube";
      assert.equal(player.hostname, youtube ? "www.youtube-nocookie.com" : "player.bilibili.com");
      assert.equal(player.searchParams.get(youtube ? "start" : "t"), "24");
    }
  }
});

test("Moodsk omits unpublished and invalid video sources", () => {
  assert.deepEqual(filmSources("zh-Hans", { youtube: "", bilibili: "" }), []);
  assert.deepEqual(
    filmSources("en-GB", { youtube: "https://example.org", bilibili: "BV1234567890&x" }),
    [],
  );
});
