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
  ja: "TUTUはiOS 17以降に対応。2026年12月3日確認のApp Store版（1.0.5）では、写真の物や文字を消せます。モザイク、透かし、注釈、切り抜き、ステッカーは開発版の手順です。編集は無料で試せます。写真ライブラリへの保存にはPremiumが必要です。",
  ko: "TUTU는 iOS 17 이상에서 사용할 수 있습니다. 2026년 12월 3일 확인한 App Store 버전(1.0.5)은 사진 속 물체와 글자 지우기를 지원합니다. 모자이크, 워터마크, 주석, 누끼, 스티커는 개발 버전 기준입니다. 편집은 무료로 체험할 수 있으며 사진 보관함에 저장하려면 Premium이 필요합니다.",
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
    version: localized ? tutuGuideVersions[language] : $("main .version").text(),
    entries,
    featured: featured.map((i) => entries[i]),
    topics: topics.map((i) => entries[i]),
    published,
    date,
    chinese,
  };
}

export type TutuGuideCatalog = ReturnType<typeof tutuGuides>;
