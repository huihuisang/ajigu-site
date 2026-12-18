import { load } from "cheerio";
import { getStoryCopy } from "@ajigu/site-kit/story-copy";
import type { GuideEntry } from "@ajigu/site-kit/models";
import {
  tutuEditorial,
  tutuEditorialDate,
  tutuEditorialRoutes,
  tutuGuideDirectoryPath,
  tutuGuideLocale,
} from "./editorials";
import story from "./story.json";
import editor from "./editor.json";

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
const archivePublished = "2026-11-19";
const featured = [1, 3, 5];
const topics = [1, 2, 3, 4, 5, 6];

export const tutuGuideVersions = {
  en: "The TUTU examples show the iPhone editor. TUTU 1.1.2 for iPhone requires iOS 17 or later. You can try editing for free. Saving edits to Photos on iPhone or exporting them on Mac requires Premium.",
  "zh-Hans":
    "TUTU 素材展示 iPhone 编辑器。iPhone 版 TUTU 1.1.2 需要 iOS 17 或更新版本。可以免费试用编辑功能。在 iPhone 上保存到「照片」或在 Mac 上导出编辑图需要 Premium。",
  ja: "TUTUの画面例はiPhone版です。iPhone版TUTU 1.1.2はiOS 17以降に対応し、編集は無料で試せます。iPhoneで写真ライブラリに保存する場合や、Macで書き出す場合はPremiumが必要です。",
  ko: "TUTU 예시 화면은 iPhone 편집기입니다. iPhone용 TUTU 1.1.2는 iOS 17 이상이 필요하며 편집은 무료로 체험할 수 있습니다. iPhone 사진 앱에 저장하거나 Mac에서 내보내려면 Premium이 필요합니다.",
};

export function tutuGuides(locale: string) {
  const language = tutuGuideLocale(locale);
  const chinese = language === "zh-Hans";
  const archivePath = chinese ? "/guides/zh-hans/" : "/guides/";
  const $ = load(source(archivePath));
  const localized = language === "ja" || language === "ko";
  const published = localized ? tutuEditorialDate : archivePublished;
  const date = new Intl.DateTimeFormat(language, {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(new Date(published));

  const editorialEntry = (
    editorial: NonNullable<ReturnType<typeof tutuEditorial>>,
    i: number,
  ): GuideEntry => ({
    href: editorial.href,
    cover: editorial.cover,
    index: String(i + 1).padStart(2, "0"),
    title: editorial.title,
    description: editorial.description,
    category: getStoryCopy(language).category,
    time: editorial.time,
    updated: editorial.updated,
  });

  const entries = $("main article")
    .map((i, item): GuideEntry => {
      const anchor = $(item).find("h2 a");
      const route = anchor.attr("href")!;
      const slug = route.split("/")[2];
      const editorial = tutuEditorial(slug, language);
      if (editorial) return editorialEntry(editorial, i);
      if (localized) throw new Error(`Missing ${language} TUTU guide: ${slug}`);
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
  const listed = new Set(entries.map(({ href }) => href));
  for (const route of tutuEditorialRoutes) {
    if (route.locale !== language || listed.has(route.href)) continue;
    const editorial = tutuEditorial(route.slug, language);
    if (editorial) entries.push(editorialEntry(editorial, entries.length));
  }

  return {
    language,
    href: tutuGuideDirectoryPath(language),
    title: localized ? editor[language].heading : $("main h1").text(),
    description: localized ? story[language].guideIntro : $("main .lead").text(),
    version: tutuGuideVersions[language],
    entries,
    featured: featured.map((i) => entries[i]),
    topics: topics.map((i) => entries[i]),
    published,
    date,
    chinese,
  };
}

export type TutuGuideCatalog = ReturnType<typeof tutuGuides>;
