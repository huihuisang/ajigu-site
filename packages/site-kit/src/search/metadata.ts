import type { Metadata } from "../models";
import dailyapod from "./dailyapod.json";
import gosleep from "./gosleep.json";
import macspacey from "./macspacey.json";
import moodsk from "./moodsk.json";
import studio from "./studio.json";
import tutu from "./tutu.json";

type Snippet = { title?: string; description?: string };
const snippets: Record<string, Snippet> = {
  ...dailyapod,
  ...gosleep,
  ...macspacey,
  ...moodsk,
  ...studio,
  ...tutu,
};

// Key by the published URL. A localized page can be generated from an archived route.
export function searchMetadata(original: Metadata): Metadata {
  const canonical = original.links.find((link) => link.rel === "canonical")?.href;
  if (!canonical) return original;
  const snippet = snippets[new URL(canonical, "https://ajigu.com").pathname];
  if (!snippet) return original;
  const previous = original.meta.find((tag) => tag.name === "description")?.content;
  return {
    ...original,
    title: snippet.title ?? original.title,
    meta: original.meta.map((tag) => {
      const key = tag.name ?? tag.property;
      if (
        snippet.description &&
        (key === "description" || key === "og:description" || key === "twitter:description")
      )
        return { ...tag, content: snippet.description };
      if (snippet.title && (key === "og:title" || key === "twitter:title"))
        return { ...tag, content: snippet.title };
      return tag;
    }),
    structuredData: original.structuredData.map((entry) =>
      previous && snippet.description && entry.description === previous
        ? { ...entry, description: snippet.description }
        : entry,
    ),
  };
}
