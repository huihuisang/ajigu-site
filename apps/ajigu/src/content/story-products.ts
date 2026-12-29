import type { ProductIdentity, Link } from "@ajigu/site-kit/models";
import { getCopy, normalizeLocale } from "@ajigu/site-kit/copy";
import { migrateContent } from "@ajigu/site-kit/urls";
import moodsk from "../products/moodsk/content/pages.json";
import gosleep from "../products/gosleep/content/pages.json";
import dailyapod from "../products/dailyapod/content/pages.json";
import tutu from "../products/tutu/content/pages.json";
import loglift from "../products/loglift/content/pages.json";
import walkbox from "../products/walkbox/content/pages.json";
import deskdeck from "../products/deskdeck/content/pages.json";
import nameplate from "./nameplate.json";
import translations from "../products/typenote/content/translations.json";
import { release } from "../products/typenote/content/product";

export const storyProducts = {
  tutu: ["TUTU", ["iPhone", "iPad", "Mac"]],
  moodsk: ["Moodsk", ["Mac"]],
  gosleep: ["Go Sleep", ["iPhone"]],
  dailyapod: ["DailyApod", ["iPhone", "iPad", "Mac", "Apple Vision Pro"]],
  typenote: ["TypeNote", ["Mac"]],
  loglift: ["LogLift", ["Mac"]],
  deskdeck: ["MacSpacey", ["Mac"]],
  walkbox: [walkbox[0].heading, ["iPhone"]],
  nameplate: ["Nameplate Studio", ["Web"]],
} as const;
export type StoryProduct = keyof typeof storyProducts;
export const storyProductIds = Object.keys(storyProducts) as StoryProduct[];

export function storyProduct(id: StoryProduct, locale = "en"): ProductIdentity {
  return {
    id,
    name:
      id === "walkbox"
        ? (walkbox.find((page) => page.locale === normalizeLocale(locale)) ?? walkbox[0]).heading
        : storyProducts[id][0],
    icon: `/studio/icons/${id}.webp`,
    art: `/studio/products/${id}-mockup.webp`,
  };
}

const pageData = { moodsk, gosleep, dailyapod, tutu, loglift, walkbox, deskdeck };
export function productSource(
  id: StoryProduct,
  language: string,
): { route: string; intro: string; action: Link } {
  const locale = normalizeLocale(language);
  if (id === "nameplate") {
    const page = nameplate.find((p) => p.locale === locale) || nameplate[0];
    return {
      route: page.route,
      intro: page.intro,
      action: { href: page.editor, label: getCopy(locale).openEditor },
    };
  }
  if (id === "typenote") {
    const code = locale === "zh-Hans" ? "zh" : locale === "zh-Hant" ? "zht" : locale;
    const key = Object.hasOwn(translations, code) ? (code as keyof typeof translations) : "en";
    const t = translations[key];
    return {
      route: `/typenote/?lang=${key}`,
      intro: t.hero.sub,
      action: { href: release, label: t.hero.cta1, external: true },
    };
  }
  if (id === "deskdeck") {
    const page = deskdeck.find((item) => item.locale === locale) || deskdeck[0];
    const contact = page.sections.find((section) => section.id === "download")!.links![0];
    return { route: page.route, intro: page.intro, action: contact };
  }
  const pages = pageData[id];
  const source = pages.find((page) => normalizeLocale(page.locale) === locale) || pages[0];
  const page = id === "loglift" || id === "walkbox" ? source : migrateContent(source, id);
  return { route: page.route, intro: page.intro, action: page.actions[0] };
}
