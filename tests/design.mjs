import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";
import { sites, legacySites } from "../packages/site-kit/config/paths.mjs";
const output = process.env.TASK_ARTIFACT_DIR;
if (!output) throw new Error("Run design checks through task-artifacts.");
const evidence = path.join(output, "design");
await mkdir(evidence, { recursive: true });
const preview = await startPreview({
  ports: Object.fromEntries(Object.keys(sites).map((name) => [name, 0])),
  quiet: true,
});
const browser = await chromium.launch({
  channel: process.env.CI ? undefined : "chrome",
  headless: true,
});
const errors = [],
  widths = [];
try {
  const context = await browser.newContext({
    viewport: { width: 1200, height: 900 },
    recordVideo: { dir: evidence, size: { width: 1200, height: 900 } },
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(preview.origins.ajigu + "/zh-hans/", { waitUntil: "networkidle" });
  for (const width of [320, 360, 640, 687, 688, 1011, 1012, 1335, 1336, 1384, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const metric = await page.locator(".work-gallery").evaluate((el) => ({
      width: el.getBoundingClientRect().width,
      columns: getComputedStyle(el).gridTemplateColumns.split(" ").length,
      overflow: document.documentElement.scrollWidth > innerWidth,
    }));
    assert.equal(metric.overflow, false);
    assert.ok(metric.width <= 1360);
    assert.equal(metric.columns, width > 760 ? 2 : 1);
    widths.push({ viewport: width, ...metric });
  }
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.goto(preview.origins.tutu + "/", { waitUntil: "networkidle" });
  // The translated name is verified independently of the visual comparison.
  assert.ok(await page.locator('[role="slider"]').getAttribute("aria-label"));
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (let repeat = 0; repeat < 2; repeat++) {
    await page.locator('a[href="#how"]').first().click();
    await page.waitForFunction(() => {
      const heading = document.querySelector("#showcase #how h2").getBoundingClientRect();
      const headerBottom = document.querySelector(".studio-header").getBoundingClientRect().bottom;
      return (
        location.hash === "#how" && heading.top >= headerBottom && heading.bottom <= innerHeight
      );
    });
    assert.equal(await page.locator("#showcase #how + ol > li").count(), 3);
  }
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const features = page.locator(".story-tour-option button");
  const dots = page.locator(".story-tour-dots button");
  const tourAssets = [
    "text-erase",
    "mosaic",
    "watermark",
    "annotation",
    "subject-cutout",
    "photo-sticker",
    "startup-mode",
  ];
  for (const [i, asset] of tourAssets.entries()) {
    await features.nth(i + 1).click();
    assert.equal(await dots.nth(i + 1).getAttribute("aria-pressed"), "true");
    const screenshot = page.locator("#feature-preview > img").nth(i);
    assert.ok(await screenshot.isVisible());
    assert.ok((await screenshot.getAttribute("src")).endsWith(`/${asset}.webp`));
    const size = await screenshot.evaluate(async (img) => {
      await img.decode();
      return [img.naturalWidth, img.naturalHeight];
    });
    if (i >= 4) {
      assert.deepEqual(size, [900, 1000]);
      await screenshot.screenshot({ path: path.join(evidence, `tutu-feature-${asset}.png`) });
    }
  }
  await dots.first().click();
  assert.ok(await page.locator("#feature-preview [role=slider]").isVisible());
  assert.deepEqual(
    await page.locator("#feature-preview .compare-viewport img").evaluateAll((images) =>
      Promise.all(
        images.map(async (image) => {
          await image.decode();
          return [image.getAttribute("src"), image.naturalWidth, image.naturalHeight];
        }),
      ),
    ),
    ["before", "after"].map((phase) => [
      `/tutu/assets/app-store-1.1/erase-${phase}.webp`,
      800,
      800,
    ]),
  );
  await page.setViewportSize({ width: 390, height: 844 });
  const comparison = await page.locator("#feature-preview .demo-surface").boundingBox();
  const controls = await page.locator(".story-tour-dots").boundingBox();
  assert.ok(controls.y >= comparison.y + comparison.height, "Mobile controls overlap the preview");
  const videoRequests = [];
  const recordVideo = (request) => {
    if (new URL(request.url()).pathname.endsWith("/preview.mp4")) videoRequests.push(request.url());
  };
  page.on("request", recordVideo);
  for (const [route, language] of [
    ["/?lang=en", "en-US"],
    ["/zh-hans/", "zh-Hans"],
    ["/zh-hant/", "zh-Hant"],
    ["/ja/", "ja"],
    ["/ko/", "ko"],
  ]) {
    await page.goto(preview.origins.tutu + route, { waitUntil: "networkidle" });
    const source = `/tutu/assets/app-store-1.1/${language}`;
    const shots = page.locator(".tutu-store-art img");
    assert.deepEqual(
      await shots.evaluateAll((images) =>
        Promise.all(
          images.map(async (image) => {
            await image.decode();
            return [image.getAttribute("src"), image.naturalWidth, image.naturalHeight];
          }),
        ),
      ),
      ["mosaic", "erase", "annotation"].map((shot) => [`${source}/${shot}.webp`, 600, 1304]),
    );
    const watch = page.locator("tutu-app-preview a");
    assert.equal(await watch.getAttribute("href"), `${source}/preview.mp4`);
    assert.equal(videoRequests.length, 0, "App preview video loads before interaction");
    if (language === "zh-Hans") {
      await page.locator("#hero").screenshot({
        path: path.join(evidence, "tutu-app-store-hero-mobile.png"),
      });
    }
    await watch.click();
    const player = page.locator("tutu-app-preview dialog");
    assert.ok(await player.isVisible());
    await page.waitForFunction(() => {
      const video = document.querySelector("tutu-app-preview video");
      return !video.paused && video.currentTime > 0;
    });
    assert.equal(await player.locator("video").getAttribute("poster"), `${source}/poster.webp`);
    if (language === "zh-Hans") {
      await player.screenshot({ path: path.join(evidence, "tutu-app-preview-mobile.png") });
    }
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.querySelector("tutu-app-preview video").paused);
    assert.equal(await player.isVisible(), false);
    assert.ok(await watch.evaluate((link) => document.activeElement === link));
    videoRequests.length = 0;
  }
  page.off("request", recordVideo);
  await page.setViewportSize({ width: 1440, height: 1120 });
  await page.goto(preview.origins.tutu + "/zh-hans/", { waitUntil: "networkidle" });
  await page.locator("#hero").screenshot({ path: path.join(evidence, "tutu-app-store-hero.png") });
  await page.locator("#features .compare-viewport").screenshot({
    path: path.join(evidence, "tutu-app-store-comparison.png"),
  });
  await page.setViewportSize({ width: 1200, height: 900 });
  for (const section of ["hero", "download"]) {
    const qr = page.locator(`#${section} .story-qr-trigger`);
    const dialog = page.locator(`#${section} .story-qr`);
    await qr.click();
    assert.ok(await dialog.isVisible());
    assert.ok(
      await dialog.locator("img").evaluate(async (img) => {
        await img.decode();
        return img.naturalWidth > 0;
      }),
    );
    await page.keyboard.press("Escape");
    assert.equal(await dialog.isVisible(), false);
  }
  for (const locale of ["en", "zh-hans"]) {
    const suffix = locale === "en" ? "" : "zh-hans/";
    await page.goto(preview.origins.tutu + `/${suffix}?lang=${locale}`, {
      waitUntil: "networkidle",
    });
    const hotLinks = await page
      .locator("#guides .story-guide-card a")
      .evaluateAll((links) => links.map((link) => link.pathname));
    await page.locator(".story-all-guides a").click();
    assert.equal(new URL(page.url()).pathname, `/tutu/guides/${suffix}`);
    assert.equal(await page.locator(".story-breadcrumb [aria-current=page]").count(), 1);
    assert.equal(await page.locator(".story-topic-panel a").count(), 7);
    const cards = page.locator(".story-guide-card");
    assert.equal(await cards.count(), 8);
    assert.equal(await cards.locator("h2 + p + p time").count(), 8);
    for (const [width, columns] of [
      [1200, 3],
      [768, 2],
      [390, 1],
      [320, 1],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      const grid = await page.locator(".story-guide-grid").evaluate((el) => ({
        columns: getComputedStyle(el).gridTemplateColumns.split(" ").length,
        overflow: document.documentElement.scrollWidth > innerWidth,
      }));
      assert.deepEqual(grid, { columns, overflow: false });
    }
    await page.setViewportSize({ width: 1200, height: 900 });
    const links = await cards.locator("a").evaluateAll((anchors) => anchors.map((a) => a.href));
    for (const target of hotLinks)
      assert.ok(links.some((href) => new URL(href).pathname === target));
    for (const href of new Set(links)) assert.ok((await page.request.get(href)).ok());
    for (const cover of await page.locator(".story-guide-grid img").all()) {
      await cover.scrollIntoViewIfNeeded();
      await cover.evaluate((img) => img.decode());
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await page.screenshot({
      path: path.join(evidence, `tutu-guides-${locale}.png`),
      fullPage: true,
    });
  }
  await page.goto(preview.origins.tutu + "/#%", { waitUntil: "networkidle" });
  await page.goto(preview.origins.dailyapod + "/", { waitUntil: "networkidle" });
  await page.locator('a[href="#gallery"]').first().click();
  assert.ok(await page.locator("#gallery [data-gallery-demo]").isVisible());
  await page.goto(preview.origins.moodsk + "/zh-hans/", { waitUntil: "networkidle" });
  const stage = page.locator(".moodsk-onboarding");
  await stage.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => document.querySelector(".moodsk-onboarding").dataset.active === "true",
  );
  await page.waitForTimeout(1600);
  await page.locator("#pause").click();
  for (let i = 0; i < 6; i++) {
    await page.locator(".moodsk-onboarding nav button").nth(i).click();
    assert.equal(
      await page.locator(".moodsk-onboarding nav button").nth(i).getAttribute("aria-current"),
      "step",
    );
    assert.ok((await page.locator("#title").innerText()).length > 0);
  }
  await page.locator(".moodsk-onboarding nav button").nth(3).click();
  await page.locator('[data-effect="1"]').click();
  assert.equal(await page.locator('[data-effect="1"]').getAttribute("data-state"), "on");
  assert.equal(await page.locator("[data-color]").count(), 0);
  assert.equal(await page.locator("[data-effect]").count(), 3);
  await stage.focus();
  await page.keyboard.press("ArrowLeft");
  assert.equal(
    await page.locator(".moodsk-onboarding nav button").nth(2).getAttribute("aria-current"),
    "step",
  );
  await page.locator("#replay").click();
  await page.waitForTimeout(1200);
  await page.locator("footer.site-footer").scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => document.querySelector(".moodsk-onboarding").dataset.active === "false",
  );
  await page.waitForFunction(() =>
    [...document.querySelector(".moodsk-onboarding").getAnimations({ subtree: true })].every(
      (animation) => animation.playState !== "running",
    ),
  );
  assert.equal(
    await stage.evaluate(
      (root) =>
        root.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
    ),
    0,
  );
  await stage.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => document.querySelector(".moodsk-onboarding").dataset.active === "true",
  );
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable: true, value: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForFunction(
    () => document.querySelector(".moodsk-onboarding").dataset.active === "false",
  );
  await page.evaluate(() => {
    delete document.hidden;
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.waitForFunction(
    () => document.querySelector(".moodsk-onboarding").dataset.active === "true",
  );
  const cdp = await context.newCDPSession(page);
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 0.25 });
  await page.locator("#replay").click();
  await page.waitForTimeout(2400);
  await cdp.send("Animation.setPlaybackRate", { playbackRate: 1 });
  await page.locator(".studio-signature").click();
  await page.waitForTimeout(700);
  assert.equal(await page.locator(".studio-signature").getAttribute("data-delight"), "idle");
  const video = page.video();
  await context.close();
  await video.saveAs(path.join(evidence, "motion-normal-and-slow.webm"));
  const reduced = await browser.newContext({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  const staticPage = await reduced.newPage();
  staticPage.on("pageerror", (error) => errors.push(error.message));
  await staticPage.goto(preview.origins.moodsk + "/zh-hans/", { waitUntil: "networkidle" });
  await staticPage.locator(".moodsk-onboarding nav button").nth(3).click();
  await staticPage.locator('[data-effect="1"]').click();
  assert.equal(await staticPage.locator('[data-effect="1"]').getAttribute("data-state"), "on");
  await staticPage.locator("#pause").click();
  assert.equal(await staticPage.locator(".moodsk-onboarding").getAttribute("data-active"), "false");
  assert.equal(
    await staticPage
      .locator(".moodsk-onboarding")
      .evaluate(
        (root) =>
          root.getAnimations({ subtree: true }).filter((a) => a.playState === "running").length,
      ),
    0,
  );
  await reduced.close();
  const plain = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 844 },
  });
  const fallback = await plain.newPage();
  for (const site of ["ajigu", ...Object.keys(legacySites)]) {
    await fallback.goto(preview.origins[site] + "/", { waitUntil: "networkidle" });
    const overflow = await fallback.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: innerWidth,
      nodes: [...document.querySelectorAll("main *,header *")]
        .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
        .slice(0, 6)
        .map((el) => ({ tag: el.tagName, class: el.className, text: el.textContent.slice(0, 80) })),
    }));
    assert.ok(
      overflow.width <= overflow.viewport,
      `${site}: no-JS overflow ${JSON.stringify(overflow)}`,
    );
    const languageSelector =
      site === "ajigu" ? ".language-fallback a" : ".story-footer-languages a";
    assert.ok((await fallback.locator(languageSelector).count()) > 1);
  }
  await plain.close();
  assert.deepEqual(errors, []);
  await writeFile(
    path.join(evidence, "results.json"),
    JSON.stringify(
      {
        widths,
        allSixScenes: true,
        keyboard: true,
        repeatedHash: true,
        malformedHash: true,
        realGalleryAnchor: true,
        tutuFeatureSwitching: true,
        tutuLocalizedAppPreviews: true,
        tutuStoreQr: true,
        tutuGuideDirectories: true,
        offscreenPause: true,
        visibilityEventSimulation: true,
        noJS320: true,
        reducedMotion: true,
        recording: "motion-normal-and-slow.webm",
        errors,
      },
      null,
      2,
    ) + "\n",
  );
  console.log(
    "11 responsive widths, anchor navigation, six scenes, keyboard, offscreen pause, reduced motion and recording passed.",
  );
} finally {
  await browser.close();
  await preview.close();
}
