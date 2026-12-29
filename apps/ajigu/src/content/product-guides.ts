import { load } from "cheerio";
import type { MarkdownInstance } from "astro";
import { migrateURL } from "@ajigu/site-kit/urls";
import { guideIndexContent } from "@ajigu/site-kit/guide-indexes";
import { normalizeLocale } from "@ajigu/site-kit/copy";
import { getStoryCopy } from "@ajigu/site-kit/story-copy";
import type { GuideCatalog, GuideEntry, LanguageLink } from "@ajigu/site-kit/models";
import { productSource, storyProductIds, storyProduct, type StoryProduct } from "./story-products";
import { tutuGuides } from "../products/tutu/content/guides";
import { tutuEditorialRoutes, tutuGuideLocales } from "../products/tutu/content/editorials";
import { extraGuides } from "./dailyapod-extra-guides";
import { gosleepGuides } from "../products/gosleep/content/guides";
import { correctTypeNoteGuide } from "./typenote-guide-presentation";
import loglift from "../products/loglift/content/pages.json";
import walkbox from "../products/walkbox/content/pages.json";
import desktopGuides from "../products/deskdeck/content/guides.json";
import deskdeck from "../products/deskdeck/content/pages.json";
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
export const archivedGuideHTML = (path: string) => {
  const html = docs[`../../public${path}index.html`];
  return html && correctTypeNoteGuide(path, html);
};
const languagesById: Record<StoryProduct, string[]> = {
  tutu: Object.keys(tutuGuideLocales),
  moodsk: ["en", "zh-Hans", "ja", "ko"],
  dailyapod: ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
  gosleep: ["en", "zh-Hans", "ja"],
  typenote: ["en", "zh-Hans", "ja"],
  nameplate: ["en", "zh-Hans"],
  loglift: ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
  walkbox: ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
  deskdeck: ["en", "zh-Hans", "zh-Hant", "ja", "ko"],
};
const labels: Record<string, string> = {
  en: "English",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
  ja: "日本語",
  ko: "한국어",
};
const localePath = (locale: string) => (locale === "en" ? "" : `${locale.toLowerCase()}/`);
const guideRoot = (id: StoryProduct) => (id === "deskdeck" ? "/macspacey" : `/${id}`);
export function catalogPath(id: StoryProduct, locale: string) {
  const root =
    id === "moodsk"
      ? `/${id}/${localePath(locale)}tutorials/`
      : `${guideRoot(id)}/guides/${localePath(locale)}`;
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

const dailyapodCovers: Record<string, string> = {
  "what-is-apod": "/studio/screens/dailyapod-home.webp",
  "nasa-picture-on-my-birthday": "/dailyapod/assets/guide-covers/hubble-birthday.webp",
  "apod-widget-iphone": "/dailyapod/assets/img/shot3.jpg",
  "find-apod-by-date": "/dailyapod/assets/guide-covers/date-picker.webp",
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
type MoodskTopic = "wallpaper" | "icons" | "widgets" | "desktop";
interface MoodskFrontmatter {
  title: string;
  description: string;
  updated: string;
  topic: MoodskTopic;
  related?: string[];
}
const moodskMarkdown = import.meta.glob<MarkdownInstance<MoodskFrontmatter>>(
  "../products/moodsk/content/guides/{en,zh-hans,ja,ko}/*.md",
  { eager: true },
);
const moodskTopics = {
  wallpaper: { en: "Wallpaper", "zh-Hans": "壁纸", ja: "壁紙", ko: "배경화면" },
  icons: { en: "Folder icons", "zh-Hans": "文件夹图标", ja: "フォルダアイコン", ko: "폴더 아이콘" },
  widgets: {
    en: "Desktop widgets",
    "zh-Hans": "桌面小组件",
    ja: "デスクトップウィジェット",
    ko: "데스크탑 위젯",
  },
  desktop: {
    en: "Desktop setup",
    "zh-Hans": "桌面布置",
    ja: "デスクトップ設定",
    ko: "데스크탑 설정",
  },
};
const desktopDirectoryCopy: Record<string, { title: string; description: string }> = {
  en: {
    title: "MacSpacey · Mac desktop organizer guides",
    description:
      "Learn how to use multiple desktops on Mac, hide icons for a screen share and separate work files from personal projects.",
  },
  "zh-Hans": {
    title: "MacSpacey · Mac 桌面整理与切换教程",
    description: "在 Mac 上切换多个桌面，共享屏幕前隐藏图标，分开工作与个人文件。",
  },
  "zh-Hant": {
    title: "MacSpacey · Mac 桌面整理與切換教學",
    description: "在 Mac 切換多個桌面、分享螢幕前隱藏圖像，並分開工作與個人檔案。",
  },
  ja: {
    title: "MacSpacey · Macのデスクトップ整理ガイド",
    description:
      "複数のデスクトップの切り替え方、画面共有前にアイコンを隠す方法、仕事と個人のファイルの分け方を紹介します。",
  },
  ko: {
    title: "MacSpacey · Mac 데스크탑 정리 가이드",
    description:
      "여러 데스크탑을 전환하고 화면 공유 전에 아이콘을 숨기거나 업무 파일과 개인 파일을 구분하는 방법을 알아보세요.",
  },
};
const moodskDirectoryCopy = {
  ja: {
    title: "Macのデスクトップをカスタマイズするガイド",
    description:
      "壁紙、フォルダアイコン、デスクトップウィジェットの設定方法と、表示や動作のトラブル対処を紹介します。",
  },
  ko: {
    title: "Mac 데스크탑 꾸미기 가이드",
    description:
      "배경화면, 폴더 아이콘, 데스크탑 위젯을 설정하고 표시나 재생 문제를 해결하는 방법을 알아보세요.",
  },
};
const moodskLegacySlugs = [
  "change-folder-icons-on-mac",
  "folder-color-system-on-mac",
  "folder-icons-with-text",
  "customize-mac-desktop",
  "photo-widget-on-mac",
];
const moodskCover = (slug: string) => `/moodsk/assets/tutorials/covers/${slug}.webp`;
const articleSlug = (href: string) => href.split("/").at(-2)!;

export interface GeneratedGuide extends GuideEntry {
  locale: string;
  id: StoryProduct;
  steps: GuideStep[];
  body?: string;
  trustedHtml?: boolean;
  related?: string[];
  updated?: string;
  slug?: string;
  markdown?: MarkdownInstance<MoodskFrontmatter>;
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
    href: `${guideRoot(id)}/guides/${slug}/${localePath(locale)}`,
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
  if (id === "dailyapod") {
    const localGuides = extraGuides[locale as keyof typeof extraGuides] || extraGuides.en;
    const imageDescriptions: Record<string, [string, string]> = {
      en: ["DailyApod picture sharing screen", "DailyApod image with its creator credit"],
      "zh-Hans": ["DailyApod 图片分享界面", "DailyApod 图片及其创作者署名"],
      "zh-Hant": ["DailyApod 圖片分享畫面", "DailyApod 圖片及其創作者署名"],
      ja: ["DailyApodの画像共有画面", "DailyApodの画像と制作者のクレジット"],
      ko: ["DailyApod 이미지 공유 화면", "DailyApod 이미지와 제작자 출처"],
    };
    return localGuides.map(({ slug, title, description, steps }, index) => ({
      ...item(
        slug,
        title,
        description,
        steps.map(([heading, text], stepIndex) => ({
          title: heading,
          body: text,
          ...(stepIndex === 0
            ? {
                image:
                  slug === "apod-iphone-wallpaper"
                    ? `/dailyapod/assets/guides/share-${locale.toLowerCase()}.webp`
                    : `/dailyapod/assets/guides/credit-${locale.toLowerCase()}.webp`,
                alt: (imageDescriptions[locale] || imageDescriptions.en)[
                  slug === "apod-iphone-wallpaper" ? 0 : 1
                ],
              }
            : {}),
        })),
        slug === "apod-iphone-wallpaper"
          ? `/dailyapod/assets/guides/share-${locale.toLowerCase()}.webp`
          : `/dailyapod/assets/guides/credit-${locale.toLowerCase()}.webp`,
        slug === "apod-iphone-wallpaper"
          ? '<p><a href="https://support.apple.com/en-us/102638">Apple: Change your iPhone wallpaper</a></p>'
          : '<p><a href="https://science.nasa.gov/apod/apod-about/">NASA: About APOD</a> · <a href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA: Images and media guidelines</a></p>',
      ),
      slug,
      index: number(index),
      updated: "2026-12-17",
    }));
  }
  if (id === "moodsk") {
    const directory = `/${locale.toLowerCase()}/`;
    const archiveOrder = (file: string) => {
      const index = moodskLegacySlugs.indexOf(file.split("/").at(-1)!.replace(/\.md$/, ""));
      return index < 0 ? moodskLegacySlugs.length : index;
    };
    return Object.entries(moodskMarkdown)
      .filter(([file]) => file.includes(directory))
      .sort(([left], [right]) => {
        const topicOrder = Object.keys(moodskTopics);
        return (
          archiveOrder(left) - archiveOrder(right) ||
          topicOrder.indexOf(moodskMarkdown[left].frontmatter.topic) -
            topicOrder.indexOf(moodskMarkdown[right].frontmatter.topic) ||
          left.localeCompare(right, "en")
        );
      })
      .map(([file, markdown], index) => {
        const slug = file.split("/").at(-1)!.replace(/\.md$/, "");
        const { title, description, topic, updated } = markdown.frontmatter;
        return {
          id,
          locale,
          slug,
          href: `${catalogPath(id, locale)}${slug}/`,
          title,
          description,
          index: number(index),
          category: moodskTopics[topic][locale as keyof typeof moodskTopics.wallpaper],
          cover: moodskCover(slug),
          time: readingTime(markdown.rawContent(), locale),
          updated,
          steps: [],
          markdown,
        };
      });
  }
  if (id === "typenote" && locale === "en") {
    return [
      {
        ...item(
          "keyboard-sounds-not-working",
          "TypeNote Not Playing Keyboard Sounds on Mac?",
          "If your Mac plays other audio but TypeNote is silent, test with a blank TextEdit document, then check the active sound and Input Monitoring in that order.",
          [
            {
              title: "Start with two simple checks",
              body: "Play a short sound in another app first. If you cannot hear that either, check mute, volume, and <a href='https://support.apple.com/en-us/102411'>the selected sound output</a>, especially after connecting a display or headphones. Then open a blank TextEdit document and type a few ordinary letters. Do not test in a password field or with a keyboard shortcut.",
            },
            {
              title: "Check the app and choose a bundled sound",
              body: "Open TypeNote from Applications if its menu bar icon is absent. If the TypeNote menu says Paused, turn on the switch beside its title. Select a built-in demo score and a bundled instrument such as Acoustic Grand Piano. Check that the instrument volume is not all the way down. Retest in TextEdit before switching back to an imported SoundFont or score. If a built-in sound works, start by checking the imported file or selection, not your Mac permissions.",
            },
            {
              title: "Check Input Monitoring for TypeNote only",
              body: "If typing works but the sound does not, open Apple menu → System Settings → Privacy &amp; Security → Input Monitoring. Turn on access for the copy of TypeNote you chose to install, then quit and reopen the app if prompted. <a href='https://support.apple.com/en-bn/guide/mac-help/mchl4cedafb6/mac'>Apple explains what this permission allows</a>. Do not change access for unrelated apps.",
            },
            {
              title: "If it works in TextEdit but not somewhere else",
              body: "If ordinary letters play in TextEdit, your audio and basic key detection worked in that test. Try the same letters in a normal document in the affected app. TypeNote 1.0 skips key presses with Command, Control, or Option held, so keyboard shortcuts are not a useful sound test. Leave password and other protected inputs out of the test.",
            },
            {
              title: "Stop changing settings once the cause is clear",
              body: "If other apps are also silent, fix the output first. If only imported sounds fail, keep a bundled sound selected while checking the import. If TypeNote remains silent in TextEdit with a bundled instrument and Input Monitoring enabled, note your macOS version and whether other audio works. That is more useful in a support report than a list of unrelated settings you changed.",
            },
          ],
          "/studio/screens/typenote-library.webp",
          undefined,
          true,
        ),
        index: "02",
        updated: "2026-12-08",
      },
    ];
  }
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
  if (id === "deskdeck") {
    const page = deskdeck.find((p) => p.locale === locale) || deskdeck[0];
    const tutorials = page.tutorials.map(({ slug, title, description, steps, cover }, index) => ({
      ...item(slug, title, description, steps, cover),
      slug,
      updated: slug === "moodsk-styles" ? undefined : "2026-12-28",
      index: number(index),
    }));
    const guides = desktopGuides.map(({ slug, cover, translations, updated }, index) => {
      const { title, description, steps } = translations[page.locale as keyof typeof translations];
      return {
        ...item(slug, title, description, steps, cover),
        slug,
        updated,
        index: number(tutorials.length + index),
      };
    });
    const companion: Record<string, string> = {
      "switch-desktops-on-mac": "mission-control",
      "hide-desktop-icons-on-mac": "moodsk-styles",
      "mac-work-personal-profiles": "switch-spaces",
    };
    return [
      ...tutorials.map((tutorial) => ({ ...tutorial, related: guides.map(({ href }) => href) })),
      ...guides.map((guide) => ({
        ...guide,
        related: tutorials
          .filter(({ slug }) => slug === companion[guide.slug])
          .map(({ href }) => href),
      })),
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

export function moodskArticleLanguages(slug: string): LanguageLink[] {
  return guideLanguages("moodsk").flatMap(({ code, label, href }) => {
    const route = `${href}${slug}/`;
    if (archivedGuideHTML(route))
      return [{ code: code === "en" ? "en-GB" : code, label, href: route }];
    return guideArticles.some((guide) => guide.href === route)
      ? [{ code, label, href: route }]
      : [];
  });
}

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
  let title = `${storyProduct(id, locale).name} · ${copy.guides}`;
  let description = product.intro;
  let version: string | undefined;
  const generated = generatedGuides(id, locale);
  let entries: GuideEntry[] = generated;

  if (id === "deskdeck") ({ title, description } = desktopDirectoryCopy[locale]);
  if (id === "moodsk" && (locale === "ja" || locale === "ko")) {
    ({ title, description } = moodskDirectoryCopy[locale]);
  }
  if (id === "dailyapod" || (id === "moodsk" && archivedGuideHTML(href))) {
    const archive = guideIndexContent(load(archivedGuideHTML(href)), id);
    title = archive.title;
    description = archive.description;
    version = archive.version;
    const archiveEntries = archive.entries.map((entry, index) => {
      const target = migrateURL(entry.href, id);
      return {
        ...entry,
        href: target,
        ...(target === birthdayGuidePath
          ? { title: birthdayGuideTitle, description: birthdayGuideDescription }
          : {}),
        category: copy.category,
        index: number(index),
        cover:
          id === "moodsk"
            ? moodskCover(articleSlug(target))
            : dailyapodCovers[target.split("/")[3]],
        time: readingTime(mainText(load(archivedGuideHTML(target))), locale),
      };
    });
    entries = [...archiveEntries, ...entries].map((entry, index) => ({
      ...entry,
      index: number(index),
    }));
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
    featured:
      id === "deskdeck"
        ? generated.filter(({ slug }) =>
            ["switch-spaces", "hide-desktop-icons-on-mac", "mac-work-personal-profiles"].includes(
              slug ?? "",
            ),
          )
        : entries.slice(0, 3),
    topics:
      id === "moodsk"
        ? [
            "customize-mac-desktop",
            "change-folder-icons-on-mac",
            "photo-widget-on-mac",
            "add-widgets-to-mac-desktop",
            "choose-a-mac-live-wallpaper-app",
            "mac-live-wallpaper-not-moving",
          ].flatMap((slug) => entries.filter(({ href: target }) => target === `${href}${slug}/`))
        : entries.slice(0, 6),
  };
}

const editorialURLs = new Set(tutuEditorialRoutes.map(({ href }) => href));
export const archivedGuideRoutes = guideDirectories.flatMap(({ id, locale }) =>
  productGuides(id, locale)
    .entries.filter(({ href }) => archivedGuideHTML(href) && !editorialURLs.has(href))
    .map((entry) => ({ id, locale, entry })),
);
