const origin = "https://ajigu.com";
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/macspacey/release-vote" || url.search)
      return new Response(null, { status: 404 });
    if (request.method !== "POST" || request.headers.get("origin") !== origin)
      return new Response(null, { status: 403 });
    const headers = { "Access-Control-Allow-Origin": origin, "Cache-Control": "no-store" };
    if (request.headers.get("content-length") !== "36")
      return new Response(null, { status: 400, headers });
    const id = await request.text();
    if (!uuid.test(id)) return new Response(null, { status: 400, headers });
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(id));
    const hash = Array.from(new Uint8Array(digest), (v) => v.toString(16).padStart(2, "0")).join(
      "",
    );
    await env.DB.prepare("INSERT OR IGNORE INTO release_votes (browser_hash) VALUES (?)")
      .bind(hash)
      .run();
    return new Response(null, { status: 204, headers });
  },
};
