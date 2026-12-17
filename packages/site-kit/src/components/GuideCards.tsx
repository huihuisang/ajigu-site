import type { GuideCatalog, GuideEntry } from "../models";
import { normalizeLocale } from "../copy";

export function GuideCards({
  catalog,
  entries,
  summaries,
}: {
  catalog: GuideCatalog;
  entries: GuideEntry[];
  summaries?: boolean;
}) {
  const Heading = summaries ? "h2" : "h3";
  const formatDate = new Intl.DateTimeFormat(catalog.language, {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  return (
    <ul className="story-guide-grid" lang={catalog.language}>
      {entries.map((entry) => {
        const dateTime = entry.updated ?? catalog.published;
        const date = entry.updated ? formatDate.format(new Date(entry.updated)) : catalog.date;
        const dailyapod = entry.href.startsWith("/dailyapod/guides/");
        const slug = entry.href.split("/")[3];
        const coverTitles: Record<string, Record<string, string>> = {
          en: {
            "what-is-apod": "The daily universe",
            "nasa-picture-on-my-birthday": "Hubble birthday",
            "apod-widget-iphone": "The universe on your Home Screen",
            "find-apod-by-date": "Explore by date",
            "apod-iphone-wallpaper": "Your cosmic wallpaper",
            "apod-image-copyright": "Credits & copyright",
          },
          "zh-Hans": {
            "what-is-apod": "每天一张宇宙图",
            "nasa-picture-on-my-birthday": "哈勃与生日",
            "apod-widget-iphone": "把宇宙放上桌面",
            "find-apod-by-date": "按日期探索",
            "apod-iphone-wallpaper": "把宇宙设为壁纸",
            "apod-image-copyright": "图片署名与版权",
          },
          "zh-Hant": {
            "what-is-apod": "每天一張宇宙圖",
            "nasa-picture-on-my-birthday": "哈伯與生日",
            "apod-widget-iphone": "把宇宙放上主畫面",
            "find-apod-by-date": "按日期探索",
            "apod-iphone-wallpaper": "把宇宙設為桌布",
            "apod-image-copyright": "圖片署名與版權",
          },
          ja: {
            "what-is-apod": "毎日の宇宙",
            "nasa-picture-on-my-birthday": "ハッブルと誕生日",
            "apod-widget-iphone": "ホーム画面に宇宙を",
            "find-apod-by-date": "日付から探す",
            "apod-iphone-wallpaper": "宇宙を壁紙に",
            "apod-image-copyright": "画像と著作権",
          },
          ko: {
            "what-is-apod": "매일 만나는 우주",
            "nasa-picture-on-my-birthday": "허블과 생일",
            "apod-widget-iphone": "홈 화면 속 우주",
            "find-apod-by-date": "날짜로 탐색하기",
            "apod-iphone-wallpaper": "우주를 배경화면으로",
            "apod-image-copyright": "이미지 출처와 저작권",
          },
        };
        const coverTitle = (coverTitles[normalizeLocale(catalog.language)] || coverTitles.en)[slug];
        return (
          <li key={entry.href}>
            <article className="story-guide-card">
              {dailyapod ? (
                <div
                  className={`dailyapod-guide-cover dailyapod-guide-cover--${slug}`}
                  aria-hidden="true"
                >
                  <div className="dailyapod-guide-cover-mark">
                    <small>DAILYAPOD · {entry.index}</small>
                    <span>{coverTitle}</span>
                  </div>
                  <img
                    src={entry.cover}
                    alt=""
                    width="332"
                    height="720"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ) : (
                <img
                  src={entry.cover}
                  alt=""
                  width="640"
                  height="360"
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className="story-guide-info">
                <p className="story-meta">
                  {entry.index} · {entry.category}
                </p>
                <Heading>
                  <a href={entry.href}>{entry.title}</a>
                </Heading>
                {summaries && <p>{entry.description}</p>}
                {(entry.time || dateTime) && (
                  <p className="story-meta">
                    {entry.time}
                    {entry.time && dateTime && " · "}
                    {dateTime && <time dateTime={dateTime}>{date}</time>}
                  </p>
                )}
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
