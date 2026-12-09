import { load } from "cheerio";
import { migrateURL } from "@ajigu/site-kit/urls";
import { guideIndexContent } from "@ajigu/site-kit/guide-indexes";
import { normalizeLocale } from "@ajigu/site-kit/copy";
import { getStoryCopy } from "@ajigu/site-kit/story-copy";
import type { GuideCatalog, GuideEntry, LanguageLink } from "@ajigu/site-kit/models";
import { productSource, storyProductIds, storyProducts, type StoryProduct } from "./story-products";
import { tutuGuides } from "../products/tutu/content/guides";
import { tutuEditorialRoutes, tutuGuideLocales } from "../products/tutu/content/editorials";
import { gosleepGuides } from "../products/gosleep/content/guides";
import loglift from "../products/loglift/content/pages.json";
import walkbox from "../products/walkbox/content/pages.json";
import nameplate from "./nameplate.json";
import {
  birthdayGuideDescription,
  birthdayGuidePath,
  birthdayGuideTitle,
} from "./dailyapod-guide-presentation";

const docs = import.meta.glob<string>(
  "../../public/{dailyapod/guides,moodsk/tutorials,moodsk/zh-hans/tutorials,gosleep/guides,typenote/guides,tutu/guides}/**/index.html",
  {
    eager: true,
    import: "default",
    query: "?raw",
  },
);
export const archivedGuideHTML = (path: string) => docs[`../../public${path}index.html`];
const languagesById: Record<StoryProduct, string[]> = {
  tutu: Object.keys(tutuGuideLocales),
  moodsk: ["en", "zh-Hans"],
  dailyapod: ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
  gosleep: ["en", "zh-Hans", "ja"],
  typenote: ["en", "zh-Hans", "ja"],
  nameplate: ["en", "zh-Hans"],
  loglift: ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
  walkbox: ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
};
const labels: Record<string, string> = {
  en: "English",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
  ja: "日本語",
  ko: "한국어",
};
const localePath = (locale: string) => (locale === "en" ? "" : `${locale.toLowerCase()}/`);
export function catalogPath(id: StoryProduct, locale: string) {
  const root =
    id === "moodsk"
      ? `/${id}/${localePath(locale)}tutorials/`
      : `/${id}/guides/${localePath(locale)}`;
  return root;
}
export function guideLanguages(id: StoryProduct): LanguageLink[] {
  return languagesById[id].map((code) => ({
    code,
    label: labels[code],
    href: catalogPath(id, code),
  }));
}
export const guideDirectories = storyProductIds.flatMap((id) =>
  guideLanguages(id).map(({ code: locale, href }) => ({ id, locale, href })),
);

const archiveCovers = {
  moodsk: [
    "/moodsk/assets/tutorials/finder-after-detail.svg",
    "/moodsk/assets/tutorials/finder-colours-detail.svg",
    "/moodsk/assets/tutorials/finder-after-detail.svg",
    "/studio/products/moodsk-mockup.webp",
    "/studio/products/moodsk-mockup.webp",
  ],
  dailyapod: [
    "/studio/screens/dailyapod-home.webp",
    "/studio/screens/dailyapod-discover.webp",
    "/studio/screens/dailyapod-sky.webp",
    "/studio/screens/dailyapod-search.webp",
  ],
};
const readingTime = (body: string, locale: string) => {
  const countsCharacters = /^(zh|ja)/.test(locale);
  const words = countsCharacters
    ? body.replace(/\s/g, "").length
    : body.trim().split(/\s+/u).length;
  const minutes = Math.max(1, Math.ceil(words / (countsCharacters ? 350 : 210)));
  return locale === "zh-Hans"
    ? `${minutes} 分钟阅读`
    : locale === "zh-Hant"
      ? `${minutes} 分鐘閱讀`
      : locale === "ja"
        ? `約 ${minutes} 分`
        : locale === "ko"
          ? `${minutes}분 읽기`
          : `${minutes} min read`;
};
const mainText = ($: ReturnType<typeof load>) =>
  $("main article").first().text().trim() ||
  $("main").text().trim() ||
  $("article").text().trim() ||
  $("body").text().trim();
const number = (index: number) => String(index + 1).padStart(2, "0");
const plain = (body: string) => load(body).text().trim();

interface GuideStep {
  title: string;
  body: string;
  image?: string;
  alt?: string;
}
export interface GeneratedGuide extends GuideEntry {
  locale: string;
  id: StoryProduct;
  steps: GuideStep[];
  body?: string;
  trustedHtml?: boolean;
  updated?: string;
}
export function generatedGuides(id: StoryProduct, locale: string): GeneratedGuide[] {
  const base = productSource(id, locale);
  const category = getStoryCopy(locale).category;
  const item = (
    slug: string,
    title: string,
    description: string,
    steps: GuideStep[],
    cover: string,
    body?: string,
    trustedHtml?: boolean,
  ): GeneratedGuide => ({
    href: `/${id}/guides/${slug}/${localePath(locale)}`,
    cover,
    index: "01",
    title,
    description,
    steps,
    category,
    id,
    locale,
    body,
    trustedHtml,
    time: readingTime(
      steps.map((step) => plain(step.body)).join(" ") + (body ? plain(body) : ""),
      locale,
    ),
  });
  if (id === "gosleep" && locale === "en") {
    return gosleepGuides.map((guide, index) => ({
      ...item(
        guide.slug,
        guide.title,
        guide.description,
        guide.steps,
        "/studio/products/gosleep-report.webp",
        undefined,
        true,
      ),
      index: number(index + 1),
      updated: guide.updated ?? "2026-12-08",
    }));
  }
  if (id === "loglift") {
    const page = loglift.find((p) => p.locale === locale) || loglift[0];
    const workflow = page.sections.find((s) => s.id === "workflow")!;
    const limits = page.sections.find((s) => s.id === "limits")!;
    const limitsSummary = Array.from(
      new Intl.Segmenter(locale, { granularity: "sentence" }).segment(plain(limits.body || "")),
    )
      .slice(0, 2)
      .map(({ segment }) => segment)
      .join("")
      .trim();
    return [
      item(
        "convert-dji-log",
        workflow.title,
        base.intro,
        (workflow.items || []).map((step) => ({
          ...step,
          title: step.title.replace(/^\d+[.、．]\s*/u, ""),
        })),
        "/studio/screens/loglift-home.webp",
        undefined,
        true,
      ),
      {
        ...item(
          "source-compatibility",
          limits.title,
          limitsSummary,
          [],
          "/studio/media/loglift/core-workflow-poster.webp",
          limits.body,
          true,
        ),
        index: "02",
      },
    ];
  }
  if (id === "walkbox") {
    const page = walkbox.find((p) => p.locale === locale) || walkbox[0];
    return [
      item(
        "first-walk",
        page.showcaseTitle,
        page.previewCaption,
        page.steps.map((step) => ({
          ...step,
          image: step.image,
          alt: step.alt,
        })),
        "/studio/screens/walkbox-route.webp",
      ),
    ];
  }
  if (id === "nameplate") {
    const page = nameplate.find((p) => p.locale === locale) || nameplate[0];
    return [
      item(
        "getting-started",
        page.howTitle,
        page.intro,
        page.steps,
        "/studio/screens/nameplate-editor.webp",
      ),
    ];
  }
  return [];
}

export const guideArticles = guideDirectories.flatMap(({ id, locale }) =>
  generatedGuides(id, locale),
);

export function productGuides(id: StoryProduct, requestedLocale: string): GuideCatalog {
  const requested = normalizeLocale(requestedLocale);
  const available = languagesById[id];
  const locale = available.includes(requested)
    ? requested
    : requested === "zh-Hant" && available.includes("zh-Hans")
      ? "zh-Hans"
      : "en";
  if (id === "tutu") return tutuGuides(locale);
  const href = catalogPath(id, locale);
  const copy = getStoryCopy(locale);
  const product = productSource(id, locale);
  let title = `${storyProducts[id][0]} · ${copy.guides}`;
  let description = product.intro;
  let version: string | undefined;
  let entries: GuideEntry[] = generatedGuides(id, locale);

  if (id === "dailyapod" || id === "moodsk") {
    const archive = guideIndexContent(load(archivedGuideHTML(href)), id);
    title = archive.title;
    description = archive.description;
    version = archive.version;
    entries = archive.entries.map((entry, index) => {
      const target = migrateURL(entry.href, id);
      return {
        ...entry,
        href: target,
        ...(target === birthdayGuidePath
          ? { title: birthdayGuideTitle, description: birthdayGuideDescription }
          : {}),
        category: copy.category,
        index: number(index),
        cover: archiveCovers[id][index],
        time: readingTime(mainText(load(archivedGuideHTML(target))), locale),
      };
    });
  }

  if (id === "gosleep" || id === "typenote") {
    const slug = id === "gosleep" ? "night-sounds" : "keyboard-sounds";
    const target = `/${id}/guides/${slug}/${localePath(locale)}`;
    const $ = load(archivedGuideHTML(target));
    const summary = $('meta[name="description"]').attr("content") || description;
    description = summary;
    entries = [
      {
        href: target,
        cover:
          id === "gosleep"
            ? "/studio/products/gosleep-report.webp"
            : "/studio/screens/typenote-library.webp",
        title: $("h1").first().text(),
        description: summary,
        category: copy.category,
        index: "01",
        time: readingTime(mainText($), locale),
      },
      ...entries,
    ];
  }
  return {
    language: locale,
    href,
    title,
    description,
    version,
    entries,
    featured: entries.slice(0, 3),
    topics: entries.slice(0, 6),
  };
}

const editorialURLs = new Set(tutuEditorialRoutes.map(({ href }) => href));
export const archivedGuideRoutes = guideDirectories.flatMap(({ id, locale }) =>
  productGuides(id, locale)
    .entries.filter(({ href }) => archivedGuideHTML(href) && !editorialURLs.has(href))
    .map((entry) => ({ id, locale, entry })),
);
