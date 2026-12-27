import { useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@ajigu/ui/components/toggle-group";
import { getCopy } from "@ajigu/site-kit/copy";
const pictures = [
  ...["home", "discover", "search", "favorites", "sky", "solar"].map((view) => ({
    src: `/studio/screens/dailyapod-${view}.webp`,
    width: 1206,
    height: 2622,
  })),
  { src: "/studio/products/dailyapod-mockup.webp", width: 1600, height: 1200 },
  ...["moon", "moon-widget", "moon-countdown"].map((view) => ({
    src: `/studio/screens/dailyapod-${view}.webp`,
    width: 1206,
    height: 2622,
  })),
];
export default function GalleryPreview({ locale }: { locale: string }) {
  const copy = getCopy(locale);
  const moonLabels: Record<string, [string, string, string]> = {
    en: ["Moon phase calendar", "Moon widget", "Full Moon countdown"],
    "zh-Hans": ["月相日历", "月相小组件", "满月倒计时"],
    "zh-Hant": ["月相日曆", "月相小工具", "滿月倒數"],
    ja: ["月相カレンダー", "月相ウィジェット", "満月カウントダウン"],
    ko: ["달 위상 달력", "달 위젯", "보름달 카운트다운"],
  };
  const labels = [...copy.views, ...(moonLabels[locale] ?? moonLabels.en)];
  const [selected, setSelected] = useState("0");
  const picture = pictures[Number(selected)];
  return (
    <div className="demo-surface gallery-demo" data-gallery-demo>
      <ToggleGroup
        spacing={2}
        className="flex-wrap max-w-full"
        type="single"
        variant="outline"
        value={selected}
        onValueChange={(value) => {
          if (value) setSelected(value);
        }}
        aria-label={copy.preview}
      >
        {labels.map((view, i) => (
          <ToggleGroupItem key={view} value={String(i)} data-view={i}>
            {view}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <div className="gallery-preview" aria-live="polite">
        <img
          src={picture.src}
          alt={labels[Number(selected)]}
          width={picture.width}
          height={picture.height}
        />
      </div>
    </div>
  );
}
