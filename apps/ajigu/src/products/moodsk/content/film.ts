// Enable each player once its video is published and embeddable.
export const videoIds: Record<"youtube" | "bilibili", string> = {
  youtube: "9AXnqeZWA4E",
  bilibili: "",
};

export function filmSources(locale: string, ids = videoIds) {
  const chinese = locale === "zh-Hans";
  const youtube = {
    label: "YouTube",
    url: /^[\w-]{11}$/.test(ids.youtube)
      ? `https://www.youtube-nocookie.com/embed/${ids.youtube}?autoplay=1&playsinline=1&start=`
      : "",
  };
  const bilibili = {
    label: "Bilibili",
    url: /^BV[a-zA-Z0-9]{10}$/.test(ids.bilibili)
      ? `https://player.bilibili.com/player.html?bvid=${ids.bilibili}&autoplay=1&danmaku=0&t=`
      : "",
  };
  return (chinese ? [bilibili, youtube] : [youtube, bilibili]).filter(({ url }) => url);
}
