import assert from "node:assert/strict";
import test from "node:test";
import { leafPlan, planChanges } from "../scripts/verification-plan.mjs";

const modified = (...files) => files.map((file) => "M\0apps/ajigu/" + file + "\0").join("");
test("shared, unknown, structural and malformed diffs keep the full suite", () => {
  const full = planChanges();
  assert.equal(full.suites.length, 8);
  assert.deepEqual(full.targets, []);
  for (const diff of [
    "",
    "M\0",
    "M\0x",
    "D\0apps/ajigu/src/content/home.json\0",
    "A\0apps/ajigu/src/content/home.json\0",
    modified("src/pages/[...route].astro"),
    modified("src/content/contact.json", "src/components/Unknown.astro"),
    "M\0packages/ui/src/styles/site.css\0",
    "M\0scripts/release/main.sh\0",
  ]) {
    assert.deepEqual(planChanges(diff), full);
  }
});
test("homepage, contact and product changes select the union of affected checks", () => {
  const contact = "src/content/contact.json";
  const home = "src/styles/gallery.css";
  assert.deepEqual(planChanges(modified(contact)).suites, ["contact"]);
  assert.deepEqual(planChanges(modified(home)).targets, ["home"]);
  const result = planChanges(
    modified(
      contact,
      home,
      "public/gallery/compact/macspacey-mockup.webp",
      "src/products/tutu/Page.astro",
    ),
  );
  assert.deepEqual(result.targets, ["home", "macspacey", "tutu"]);
  assert.deepEqual(result.suites, [
    "browser",
    "layout",
    "header",
    "visual",
    "contact",
    "locale",
    "store",
  ]);
});

test("product routing data keeps language and legacy URL coverage", () => {
  const result = planChanges(modified("src/products/gosleep/content/pages.json"));
  for (const suite of ["browser", "layout", "store", "locale", "redirects"])
    assert.ok(result.suites.includes(suite));
  assert.deepEqual(planChanges(modified("public/moodsk/assets/showcase/photo.png")).targets, [
    "home",
    "moodsk",
  ]);
});

test("focused checks combine only known consumers and changed languages", () => {
  const before = { en: { title: "Hello" }, ko: { title: "안녕" } };
  const diff = modified(
    "src/content/contact.json",
    "src/content/works-order.json",
    "public/gallery/compact/moodsk-mockup.webp",
  );
  const plan = leafPlan(diff, () => [before, { ...before, en: { title: "Hi" } }]);
  assert.deepEqual(plan.locales, { contact: ["en"] });
  assert.equal(plan.order, true);
  assert.deepEqual(plan.images, [{ id: "moodsk", compact: true }]);
  for (const en of [{ title: " " }, { title: "/new/" }, { title: "<span>" }, { added: "Hi" }, []]) {
    assert.equal(
      leafPlan(diff, () => [before, { ...before, en }]),
      null,
    );
  }
  assert.equal(
    leafPlan(diff + modified("src/shared.js"), () => [before, { ...before, en: { title: "Hi" } }]),
    null,
  );
  assert.equal(leafPlan(diff.replace(/^M/, "D")), null);
});
