import story from "./story.json";

type Locale = keyof typeof story;

export const desktopArtwork = {
  src: "/moodsk/assets/product-story/pearl-picnic.webp",
  width: 1108,
  height: 1076,
};

export function moodskGallerySummary(locale: string) {
  if (locale === "zh-Hant") return "Mac 桌面主題、檔案夾圖示、小工具和游標特效。";
  const key = locale === "en" ? "en-GB" : locale;
  return story[Object.hasOwn(story, key) ? (key as Locale) : "en-GB"].summary;
}

export function moodskFeaturePreviews(locale: Locale) {
  const directory = `/moodsk/assets/product-story/${locale}`;
  const capture = (name: string, width: number, height: number) => ({
    src: `${directory}/${name}.webp`,
    width,
    height,
  });
  return {
    themes: capture("themes", 1200, 828),
    icons: { src: "/moodsk/assets/screens/editor.jpg", width: 1760, height: 1336 },
    widgets: capture("widgets", 1000, 1011),
    cursor: capture("cursor", 1200, 834),
    wallpapers: capture("wallpapers", 1200, 834),
    tools: capture("tools", 1200, 834),
  };
}
