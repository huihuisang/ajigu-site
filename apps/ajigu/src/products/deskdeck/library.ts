import labels from "./content/library.json";
import extra from "./content/landing.json";
import pages from "./content/pages.json";
import guides from "./content/guides.json";

export type Section = "blog" | "guides" | "product";
export interface Entry {
  title: string;
  description: string;
  steps: { title: string; body: string }[];
  table?: string[][];
}
type Entries = Record<string, Entry>;
const files = import.meta.glob<{ blog: Entries; guides?: Entries }>("./content/library/*.json", {
  eager: true,
  import: "default",
});
export const locales = Object.keys(labels);
export const landing: Record<string, typeof extra.de> = extra;
export const copy = (locale: string) => labels[locale as keyof typeof labels];
export function pathFor(locale: string, section: Section = "product", slug = "") {
  return (
    "/macspacey/" +
    (section === "product" ? "" : section + "/") +
    (slug ? slug + "/" : "") +
    (locale === "en" ? "" : locale.toLowerCase() + "/")
  );
}
export const translations = (section: Section, slug = "") =>
  locales.map((code) => ({ code, label: copy(code).language, href: pathFor(code, section, slug) }));

export function library(locale: string) {
  const file = files["./content/library/" + locale + ".json"];
  const page = pages.find((p) => p.locale === locale);
  const existing: Entries = page
    ? Object.fromEntries([
        ...page.tutorials.map((t) => [t.slug, t]),
        ...guides.map((g) => [g.slug, g.translations[locale as keyof typeof g.translations]]),
      ])
    : {};
  return { blog: file.blog, guides: file.guides ?? existing };
}
export const topics: Record<string, { cover: string; guides: string[] }> = {
  "mission-control-vs-macspacey": {
    cover: "binding",
    guides: ["mission-control", "switch-desktops-on-mac"],
  },
  "macspacey-vs-infinidesk": { cover: "search-panel", guides: ["transitions", "mission-control"] },
  "same-files-on-every-desktop": {
    cover: "development",
    guides: ["mission-control", "switch-spaces"],
  },
  "different-icons-per-desktop": {
    cover: "design",
    guides: ["moodsk-styles", "hide-desktop-icons-on-mac"],
  },
  "separate-work-desktop": {
    cover: "gaming",
    guides: ["mac-work-personal-profiles", "switch-spaces"],
  },
  "mac-vs-windows-virtual-desktops": {
    cover: "panel",
    guides: ["switch-desktops-on-mac", "transitions"],
  },
};
export const blogFor = (slug: string) =>
  Object.keys(topics).filter((key) => topics[key].guides.includes(slug));
export const guideCovers = Object.fromEntries(
  [...pages[0].tutorials, ...guides].map((g) => [g.slug, g.cover]),
);
export const downloadURL = pages[0].sections.find((s) => s.id === "download")!.links![0].href;
