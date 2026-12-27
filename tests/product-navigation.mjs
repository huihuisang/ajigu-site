// Autoplay can keep a video range request open after the page is ready.
export async function visitProduct(page, origin, route) {
  const film = route.startsWith("/macspacey/");
  const response = await page.goto(origin + route, {
    waitUntil: film ? "load" : "networkidle",
  });
  if (film) {
    await page.locator("#film img").evaluate(async (poster) => {
      await Promise.all([document.fonts.ready, poster.decode()]);
    });
  }
  return response;
}
