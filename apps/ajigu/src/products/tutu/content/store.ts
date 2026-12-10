export const storeLink = "https://apps.apple.com/us/app/tutu-ai-object-remover/id6480340301?uo=4";

export function tutuGuideStoreLink(locale: string) {
  if (locale === "ja" || locale === "ko") {
    const storefront = locale === "ja" ? "jp" : "kr";
    return `https://apps.apple.com/${storefront}/app/tutu-ai-object-remover/id6480340301?uo=4`;
  }
  return storeLink;
}

const pricingStorefronts = { en: "us", "zh-Hans": "cn", "zh-Hant": "tw", ja: "jp", ko: "kr" };

export function tutuStorePricingLink(locale: keyof typeof pricingStorefronts) {
  return `https://apps.apple.com/${pricingStorefronts[locale]}/app/id6480340301#information`;
}

import type { ProductReviewData } from "@ajigu/site-kit/models";

export const storeReviews: ProductReviewData = {
  href: "https://apps.apple.com/cn/app/id6480340301?see-all=reviews",
  region: "CN",
  score: 5,
  count: 5,
  excerpts: [
    { language: "zh-Hans", author: "cegulu", text: "涂抹就能去掉路人、杂物，过渡自然不违和" },
    { language: "zh-Hans", author: "Aeszs", text: "很不错的app" },
    {
      language: "zh-Hans",
      author: "对方的手机不在服务区",
      text: "操作简单易懂，新手友好，iPad端拖拽传图非常方便。",
    },
  ],
};
