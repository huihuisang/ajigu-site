import type { LanguageLink, Metadata } from "@ajigu/site-kit/models";

export function resourceMetadata({
  route,
  title,
  description,
  languages,
  structuredData = [],
  product = "tutu",
  image,
}: {
  route: string;
  title: string;
  description: string;
  languages: LanguageLink[];
  product?: string;
  image?: string;
  structuredData?: Metadata["structuredData"];
}): Metadata {
  const base = "https://ajigu.com";
  const canonical = base + route;
  return {
    title,
    meta: [
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:image", content: base + (image ?? `/studio/icons/${product}.webp`) },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "icon", href: `/studio/icons/${product}.webp` },
      { rel: "canonical", href: canonical },
      ...languages.map(({ code, href }) => ({
        rel: "alternate",
        hreflang: code,
        href: base + href,
      })),
      { rel: "alternate", hreflang: "x-default", href: base + languages[0].href },
    ],
    structuredData,
  };
}
