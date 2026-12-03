import type { CheerioAPI } from "cheerio";

export const guideIndexes: Record<string, string[] | undefined>;
export function isArchivedGuide(site: string, file: string): boolean;

export function guideArchiveContent($: CheerioAPI): {
  title: string;
  intro: string;
  byline: string;
  updated?: string;
  version: string;
  contents: { id: string; title: string }[];
  related: string[];
  body: string;
  bodyText: string;
  closingNote: string;
  footerLinks: { href: string; label: string }[];
};

export function guideIndexContent(
  $: CheerioAPI,
  product: string,
): {
  title: string;
  description: string;
  version: string;
  entries: { href: string; title: string; description: string }[];
};
