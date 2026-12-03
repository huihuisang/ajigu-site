// These archived indexes supply copy to Astro and remain in the legacy snapshots.
export const guideIndexes = {
  tutu: ["guides/index.html", "guides/zh-hans/index.html"],
  dailyapod: [
    "guides/index.html",
    ...["zh-hans", "zh-hant", "ja", "ko"].map((locale) => `guides/${locale}/index.html`),
  ],
  moodsk: ["tutorials/index.html", "zh-hans/tutorials/index.html"],
};

// The original documents remain in public for legacy hosts and supply the article body.
export function isArchivedGuide(site, file) {
  if (site === "moodsk") return /^(?:zh-hans\/)?tutorials\/[^/]+\/index\.html$/.test(file);
  return (
    ["tutu", "dailyapod", "gosleep", "typenote"].includes(site) &&
    !guideIndexes[site]?.includes(file) &&
    /^guides\/[^/]+\/(?:[a-z-]+\/)?index\.html$/.test(file)
  );
}

export function guideArchiveContent($) {
  const text = (selector) => $(selector).first().text().trim();
  const body =
    $(".article-body, .tutorial-body").first().length > 0
      ? $(".article-body, .tutorial-body").first()
      : $("main > article, body > .shell").first();
  const title = text("h1");
  const intro = $(".guide-lead, .tutorial-lede, .lead, .lede").first().html() || "";
  const byline = $(".article-meta, .tutorial-byline").first().clone();
  const updated = byline.find("time").attr("datetime");
  byline.find("time").remove();
  const version = $(".version").first().html() || "";
  const related = $(".related-guides a[href]")
    .map((_, link) => $(link).attr("href"))
    .get();
  const article = body.clone();
  article.find("h1, .lead, .lede, .version, .top, .cta-box, footer, script").remove();
  article
    .children("h2")
    .filter((_, heading) =>
      /^(?:Related guides|相关教程|相关指南)$/iu.test($(heading).text().trim()),
    )
    .each((_, heading) => {
      const list = $(heading).next("ul");
      related.push(
        ...list
          .find("a[href]")
          .map((_, link) => $(link).attr("href"))
          .get(),
      );
      list.remove();
      $(heading).remove();
    });
  const ids = new Set(
    article
      .find("[id]")
      .map((_, node) => $(node).attr("id"))
      .get(),
  );
  const contents = article
    .find("h2")
    .map((index, heading) => {
      const h = $(heading);
      let id = h.attr("id") || h.parent("section").attr("id");
      if (!id) {
        id = `guide-section-${index + 1}`;
        while (ids.has(id)) id = `${id}-heading`;
        ids.add(id);
        h.attr("id", id);
      }
      return { id, title: h.text().trim() };
    })
    .get();
  return {
    title,
    intro,
    byline: byline.text().trim(),
    updated,
    version,
    contents,
    related: [...new Set(related)],
    body: article.html() || "",
    bodyText: article.text(),
    closingNote: text(".app-card-note, .tutorial-cta p, .cta-box p"),
    footerLinks: $("footer a[href]")
      .filter((_, link) =>
        /privacy|terms|contact|support|stdeula/i.test($(link).attr("href") || ""),
      )
      .map((_, link) => ({ href: $(link).attr("href"), label: $(link).text().trim() }))
      .get(),
  };
}

export function guideIndexContent($, product) {
  const text = (selector) => $(selector).text().trim();
  const entries = (product === "moodsk" ? $("main .guide-cards a.guide-card") : $("main article"))
    .map((_, element) => {
      const item = $(element);
      return {
        href:
          product === "moodsk" ? item.attr("href") : item.find("h2 a, h3 a").first().attr("href"),
        title: item.find("h2, h3").first().text().trim(),
        description: item.find("p:not(.guide-number)").first().text().trim(),
      };
    })
    .get();
  return {
    title: text("main h1"),
    description: text("main .lead, main .guide-lead, main .tutorial-lede"),
    version: text("main .version, .app-card-note, .tutorial-cta p"),
    entries,
  };
}
