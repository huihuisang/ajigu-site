import icons from "./social-icons.json" with { type: "json" };

const profiles = [
  { icon: "x", name: "X", href: "https://x.com/AjiguStudio" },
  {
    icon: "xiaohongshu",
    name: "Xiaohongshu",
    href: "https://www.xiaohongshu.com/user/profile/5d1951200000000012002674",
  },
  { icon: "tiktok", name: "TikTok", href: "https://www.tiktok.com/@ajigu.studio" },
  {
    icon: "youtube",
    name: "YouTube",
    href: "https://www.youtube.com/channel/UC6a3SE7PcllbpWR4O_4wm8w",
  },
];

/** @param {string} locale */
export function socialProfiles(locale) {
  return profiles.map(({ icon, name, href }) => {
    const label =
      icon === "xiaohongshu" && locale.startsWith("zh")
        ? locale === "zh-Hant"
          ? "小紅書"
          : "小红书"
        : name;
    return { href, label, size: icon === "xiaohongshu" ? 28 : 18, path: icons[icon] };
  });
}
