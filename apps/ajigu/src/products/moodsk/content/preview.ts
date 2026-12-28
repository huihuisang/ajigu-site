import story from "./story.json";

type Locale = keyof typeof story;

export function moodskGallerySummary(locale: string) {
  if (locale === "zh-Hant") return "Mac 動態桌布、檔案夾圖示、小工具和游標特效。";
  const key = locale === "en" ? "en-GB" : locale;
  return story[Object.hasOwn(story, key) ? (key as Locale) : "en-GB"].summary;
}

export function moodskFeaturePreviews(locale: Locale) {
  const directory = `/moodsk/assets/product-story/${locale}`;
  const capture = (name: string, height = locale === "en-GB" ? 1034 : 1068) => ({
    src: `${directory}/${name}.webp`,
    width: 1440,
    height,
  });
  return {
    ornaments: capture("ornaments"),
    icons: capture("themes"),
    widgets: capture("widgets", 1000),
    cursor: capture("cursor"),
    wallpapers: capture("wallpapers"),
    tools: capture("tools", 1000),
  };
}
