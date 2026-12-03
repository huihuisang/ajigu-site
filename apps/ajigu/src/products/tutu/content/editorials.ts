import media from "./editorial-media.json";
import en from "./editorial-en.json";
import zhHans from "./editorial-zh-hans.json";

interface GuideSection {
  id: string;
  title: string;
  paragraphs: string[];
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
export type EditorialLocale = "en" | "zh-Hans";
const copy: Record<EditorialLocale, Record<Slug, EditorialCopy>> = { en, "zh-Hans": zhHans };
const locales = ["en", "zh-Hans"] as const;
const guideRoot = "/tutu/guides/";
const artworkRoot = "/tutu/assets/guide-editorial";
const updated = "2026-12-03";
export const editorialPath = (slug: string, locale: EditorialLocale) =>
  `${guideRoot}${slug}/${locale === "zh-Hans" ? "zh-hans/" : ""}`;

export function tutuEditorial(slug: string, locale: EditorialLocale) {
  if (!Object.hasOwn(media, slug)) return undefined;
  const config = media[slug as Slug];
  const article = copy[locale][slug as Slug];
  const storeLocale = locale === "en" ? "en-US" : locale;
  const storeAssets = `/tutu/assets/app-store-1.1/${storeLocale}`;
  const cover =
    config.shot === "erase"
      ? "/tutu/assets/app-store-1.1/erase-after.webp"
      : `${artworkRoot}/${config.shot}.webp`;
  const articleText = [
    ...article.intro,
    ...article.steps.map(({ text }) => text),
    ...article.sections.flatMap(({ paragraphs }) => paragraphs),
    ...article.questions.map(({ text }) => text),
  ].join(" ");
  const size =
    locale === "en" ? articleText.split(/\s+/u).length : articleText.replace(/\s/g, "").length;
  const minutes = Math.max(1, Math.ceil(size / (locale === "en" ? 210 : 350)));
  return {
    ...article,
    href: editorialPath(slug, locale),
    cover,
    screenshot: `${storeAssets}/${config.shot}.webp`,
    video: config.video
      ? {
          src: `${artworkRoot}/${storeLocale}/${config.shot}.mp4`,
          poster: `${artworkRoot}/${storeLocale}/${config.shot}.webp`,
        }
      : undefined,
    updated,
    time: locale === "zh-Hans" ? `${minutes} 分钟阅读` : `${minutes} min read`,
    related: config.related.map((item) => ({
      href: editorialPath(item, locale),
      title: copy[locale][item as Slug].title,
    })),
    languages: locales.map((code) => ({
      code,
      href: editorialPath(slug, code),
      label: code === "en" ? "English" : "简体中文",
    })),
  };
}

export const tutuEditorialRoutes = (Object.keys(media) as Slug[]).flatMap((slug) =>
  locales.map((locale) => ({ slug, locale, href: editorialPath(slug, locale) })),
);
