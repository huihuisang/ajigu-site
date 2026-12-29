// Wait for eagerly hydrated controls, without waiting for unrelated video requests.
export async function ready(page) {
  await page.waitForLoadState("load");
  await page.waitForFunction(() => !document.querySelector('astro-island[client="load"][ssr]'));
  await page.evaluate(() => document.fonts.ready);
}
export async function visitProduct(page, origin, route) {
  const response = await page.goto(origin + route);
  await ready(page);
  if (route.startsWith("/macspacey/")) {
    await page.locator("#film img").evaluate((poster) => poster.decode());
  }
  return response;
}
