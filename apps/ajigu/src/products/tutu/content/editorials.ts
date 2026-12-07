import media from "./editorial-media.json";
import en from "./editorial-en.json";
import zhHans from "./editorial-zh-hans.json";
import ja from "./editorial-ja.json";
import ko from "./editorial-ko.json";

interface GuideSection {
  id: string;
  title: string;
  paragraphs: string[];
  links?: { title: string; href: string }[];
  image?: { src: string; alt: string; caption: string; width: number; height: number };
}

interface EditorialCopy {
  title: string;
  description: string;
  intro: string[];
  steps: { title: string; text: string }[];
  imageAlt: string;
  mediaNote: string;
  sections: GuideSection[];
  questions: { title: string; text: string }[];
  sources: { title: string; href: string }[];
}

type Slug = keyof typeof media;
export const tutuGuideLocales = {
  en: "English",
  "zh-Hans": "简体中文",
  ja: "日本語",
  ko: "한국어",
};
export type EditorialLocale = keyof typeof tutuGuideLocales;
const locales = Object.keys(tutuGuideLocales) as EditorialLocale[];
const copy: Record<EditorialLocale, Partial<Record<Slug, EditorialCopy>>> = {
  en,
  "zh-Hans": zhHans,
  ja,
  ko,
};
const guideRoot = "/tutu/guides/";
const artworkRoot = "/tutu/assets/guide-editorial";
export const tutuEditorialDate = "2026-12-03";
const suffix = (locale: EditorialLocale) => (locale === "en" ? "" : `${locale.toLowerCase()}/`);
export const editorialPath = (slug: string, locale: EditorialLocale) =>
  `${guideRoot}${slug}/${suffix(locale)}`;

export function tutuGuideLanguages(slug: string) {
  return locales.map((code) => ({
    code,
    href: editorialPath(slug, code),
    label: tutuGuideLocales[code],
  }));
}

export function tutuGuideLocale(locale: string): EditorialLocale {
  if (locale === "ja" || locale === "ko") return locale;
  return locale.startsWith("zh-") ? "zh-Hans" : "en";
}

export const tutuGuideDirectoryPath = (locale: string) =>
  guideRoot + suffix(tutuGuideLocale(locale));

function guideMedia(config: (typeof media)[Slug], locale: EditorialLocale) {
  if (!("shot" in config)) {
    return {
      illustration: "illustration" in config && config.illustration,
      cover: config.cover,
      screenshot: { src: config.screenshot, width: config.width, height: config.height },
      video: typeof config.video === "object" ? config.video : undefined,
    };
  }
  const screenshotLocale = locale === "en" ? "en-US" : locale;
  const videoLocale = locale === "zh-Hans" ? locale : "en-US";
  const storeAssets = "/tutu/assets/app-store-1.1";
  return {
    illustration: false,
    cover:
      config.shot === "erase"
        ? `${storeAssets}/erase-after.webp`
        : `${artworkRoot}/${config.shot}.webp`,
    screenshot: {
      src: `${storeAssets}/${screenshotLocale}/${config.shot}.webp`,
      width: 600,
      height: 1304,
    },
    video: config.video
      ? {
          src: `${artworkRoot}/${videoLocale}/${config.shot}.mp4`,
          poster: `${artworkRoot}/${videoLocale}/${config.shot}.webp`,
          width: 480,
          height: 1040,
        }
      : undefined,
  };
}

export function tutuEditorial(slug: string, locale: EditorialLocale) {
  if (!Object.hasOwn(media, slug)) return undefined;
  const config = media[slug as Slug];
  const article = copy[locale][slug as Slug];
  if (!article) return undefined;
  const articleText = [
    ...article.intro,
    ...article.steps.map(({ text }) => text),
    ...article.sections.flatMap(({ paragraphs }) => paragraphs),
    ...article.questions.map(({ text }) => text),
  ].join(" ");
  const countCharacters = locale === "zh-Hans" || locale === "ja";
  const size = countCharacters
    ? articleText.replace(/\s/g, "").length
    : articleText.split(/\s+/u).length;
  const minutes = Math.max(1, Math.ceil(size / (countCharacters ? 350 : 210)));
  const time = {
    en: `${minutes} min read`,
    "zh-Hans": `${minutes} 分钟阅读`,
    ja: `約 ${minutes} 分`,
    ko: `${minutes}분 읽기`,
  };
  return {
    ...article,
    ...guideMedia(config, locale),
    href: editorialPath(slug, locale),
    updated: "updated" in config ? config.updated : tutuEditorialDate,
    time: time[locale],
    related: config.related.map((item) => ({ href: editorialPath(item, locale) })),
    languages: tutuGuideLanguages(slug),
  };
}

export const tutuEditorialRoutes = (Object.keys(media) as Slug[]).flatMap((slug) =>
  locales
    .filter((locale) => copy[locale][slug])
    .map((locale) => ({ slug, locale, href: editorialPath(slug, locale) })),
);
