import type { ProductReviewData } from "@ajigu/site-kit/models";

// US App Store lookup and review feed snapshot, 2026-12-03.
export const productReviews: Record<"dailyapod" | "gosleep", ProductReviewData> = {
  dailyapod: {
    href: "https://apps.apple.com/us/app/id1573247808?see-all=reviews",
    region: "US",
    score: 4.71429,
    count: 21,
    excerpts: [
      { author: "dwgvws", text: "小组件也非常漂亮 软件精美 值得我们拥有", language: "zh-Hans" },
      { author: "owndao", text: "Nice to see the new NASA site supported", language: "en" },
      { author: "ElefantX", text: "Such an amazing app!", language: "en" },
    ],
  },
  gosleep: {
    href: "https://apps.apple.com/us/app/id6799618137?see-all=reviews",
    region: "US",
    score: 5,
    count: 1,
    excerpts: [
      {
        author: "dwgvws",
        text: "可以装饰自己喜欢的样子，甚至可以挂上自己拍摄的照片作为相框",
        language: "zh-Hans",
      },
    ],
  },
};
