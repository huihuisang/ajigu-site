import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import { startPreview } from "../scripts/preview-workspace.mjs";

export async function inspectMoodskFeatures(page, label) {
  assert.equal(await page.locator("#desktop-demo, .desktop-showcase").count(), 0, label);
  await page.locator('#hero a[href="#features"]').click();
  await page.waitForURL("**#features");
  assert.equal(await page.locator("#aquarium-preview[muted][controls]").count(), 1, label);
  assert.equal(await page.locator("#desktop-themes article").count(), 3, label);
  assert.equal(await page.locator(".tool-shots article").count(), 6, label);
  const previews = [];
  for (const link of await page.locator("#features a[data-shot]").all()) {
    await link.click();
    const preview = page.locator("#shot-viewer[open] img");
    const src = await preview.evaluate(async (img) => {
      await img.decode();
      return img.currentSrc;
    });
    assert.equal(src, await link.evaluate((a) => a.href), label);
    assert.ok(!previews.includes(src), label);
    previews.push(src);
    await page.keyboard.press("Escape");
    await page.locator("#shot-viewer").waitFor({ state: "hidden" });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label);
  }
  assert.equal(previews.length, 10, label);
  return previews;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const output = process.env.TASK_ARTIFACT_DIR;
  if (!output) throw new Error("Run Moodsk layout checks through task-artifacts.");
  const preview = await startPreview({ ports: { ajigu: 0 }, quiet: true });
  const browser = await chromium.launch({ channel: process.env.CI ? undefined : "chrome" });
  const matrix = [];
  try {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    for (const route of ["/", "/zh-hans/", "/ja/", "/ko/"]) {
      for (const width of [1440, 1024, 901, 900, 640, 390, 320]) {
        await page.setViewportSize({ width, height: 960 });
        await page.goto(preview.origins.moodsk + route, { waitUntil: "networkidle" });
        const features = await inspectMoodskFeatures(page, `${route}@${width}`);
        matrix.push({ route, width, features });
      }
    }
    await mkdir(path.join(output, "moodsk-layout"), { recursive: true });
    await writeFile(
      path.join(output, "moodsk-layout/results.json"),
      JSON.stringify(matrix, null, 2) + "\n",
    );
    console.log(`${matrix.length * 10} Moodsk feature previews passed.`);
  } finally {
    await browser.close();
    await preview.close();
  }
}
