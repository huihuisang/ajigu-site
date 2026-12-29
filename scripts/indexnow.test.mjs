import assert from "node:assert/strict";
import test from "node:test";
import { changes, fingerprint, submit } from "./indexnow.mjs";
const home = "https://ajigu.com/";
const key = "006457a8747962bd1d5a650d6b9a5365";
test("IndexNow ignores presentation but detects searchable changes", () => {
  const html =
    '<title>App</title><meta name="description" content="Study"><style>.a{color:red}</style><main class="a"><a href="/a/">Read</a><img alt="Sun" src="icon.png"></main><script type="application/ld+json">{"name":"Book"}</script>';
  assert.equal(
    fingerprint(html),
    fingerprint(
      html.replace("red", "blue").replace('class="a"', 'class="b"').replace("icon.png", "new.png"),
    ),
  );
  for (const term of ["App", "Study", "Read", "/a/", "Sun", "Book"])
    assert.notEqual(fingerprint(html), fingerprint(html.replace(term, "new")));
});
test("IndexNow selects only added, modified and deleted translations", () => {
  const old = { [home]: "same", [home + "ja/"]: "x", [home + "ko/"]: "gone" };
  assert.deepEqual(
    changes(old, { [home]: "same", [home + "ja/"]: "y", [home + "zh-hans/"]: "new" }),
    ["ja/", "ko/", "zh-hans/"].map((p) => home + p),
  );
  assert.throws(() => changes({}, old));
  assert.throws(() => changes(old, { ...old, "https://elsewhere.example/": "x" }));
});
test("IndexNow skips unchanged releases, retries transient errors and rejects invalid batches", async () => {
  let calls = 0;
  const request = async (url, options) => {
    assert.equal(url, "https://www.bing.com/indexnow");
    assert.deepEqual(JSON.parse(options.body), {
      host: "ajigu.com",
      key,
      keyLocation: home + key + ".txt",
      urlList: [home],
    });
    return { status: ++calls === 1 ? 503 : 202 };
  };
  await submit([], key, request);
  assert.equal(calls, 0);
  assert.equal(await submit([home], key, request, async () => {}), 202);
  assert.equal(calls, 2);
  await assert.rejects(
    submit([home], key, async () => ({ status: 422 })),
    /422/,
  );
  let failed = 0;
  await assert.rejects(
    submit(
      [home],
      key,
      async () => {
        failed++;
        throw Error("offline");
      },
      async () => {},
    ),
    /offline/,
  );
  assert.equal(failed, 4);
});
