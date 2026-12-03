import { load } from "cheerio";
import { tutuEditorial } from "./editorials";

const sources = import.meta.glob<string>("../../../../public/tutu/guides/**/index.html", {
  eager: true,
  import: "default",
  query: "?raw",
});
const source = (route: string) => sources[`../../../../public/tutu${route}index.html`];
const previewSrc = (file: string) => `/tutu/assets/feature-previews/${file}.webp`;
const featurePreview = (file: string) => ({
  src: previewSrc(file),
  width: 900,
  height: 1000,
});
export const tutuFeaturePreviews = {
  startup: featurePreview("startup-mode"),
  cutout: featurePreview("subject-cutout"),
  sticker: featurePreview("photo-sticker"),
};
const guideCover = (file: string) => `/tutu/assets/guides/${file}.webp`;
const covers = [
  previewSrc("startup-mode-cover"),
  guideCover("remove"),
  guideCover("text"),
  guideCover("mosaic"),
  guideCover("watermark"),
  guideCover("annotate"),
  previewSrc("subject-cutout-cover"),
  tutuFeaturePreviews.sticker.src,
] as const;
const published = "2026-11-19";
const featured = [1, 3, 5];
const topics = [1, 2, 3, 4, 5, 6];

export function tutuGuides(locale: string) {
  const language = locale.startsWith("zh-") ? "zh-Hans" : "en";
  const chinese = language === "zh-Hans";
  const path = chinese ? "/guides/zh-hans/" : "/guides/";
  const $ = load(source(path));
  const date = new Intl.DateTimeFormat(language, {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(published));

  const entries = $("main article")
    .map((i, item) => {
      const anchor = $(item).find("h2 a");
      const route = anchor.attr("href")!;
      const slug = route.split("/")[2];
      const editorial = tutuEditorial(slug, language);
      if (editorial) {
        return {
          href: editorial.href,
          cover: editorial.cover,
          index: String(i + 1).padStart(2, "0"),
          title: editorial.title,
          description: editorial.description,
          category: chinese ? "指南" : "Guide",
          time: editorial.time,
        };
      }
      const article = load(source(route));
      const body = article("main article").text().trim() || article("main").text().trim();
      const words = chinese ? body.replace(/\s/g, "").length : body.split(/\s+/u).length;
      const minutes = Math.max(1, Math.ceil(words / (chinese ? 350 : 210)));
      return {
        href: `/tutu${route}`,
        cover: covers[i],
        index: String(i + 1).padStart(2, "0"),
        title: anchor.text().trim(),
        description: $(item).find("p").text().trim(),
        category: i === 0 ? (chinese ? "入门" : "Getting started") : chinese ? "指南" : "Guide",
        time: chinese ? `${minutes} 分钟阅读` : `${minutes} min read`,
      };
    })
    .get();

  return {
    language,
    href: `/tutu${path}`,
    title: $("main h1").text(),
    description: $("main .lead").text(),
    version: $("main .version").text(),
    entries,
    featured: featured.map((i) => entries[i]),
    topics: topics.map((i) => entries[i]),
    published,
    date,
    chinese,
  };
}

export type TutuGuideCatalog = ReturnType<typeof tutuGuides>;
