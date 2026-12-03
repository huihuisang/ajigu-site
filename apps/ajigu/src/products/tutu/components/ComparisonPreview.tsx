import { useState, type CSSProperties } from "react";
import { Slider } from "@ajigu/ui/components/slider";
import { getCopy } from "@ajigu/site-kit/copy";

const base = "/tutu/assets/app-store-1.1";

export default function ComparisonPreview({ locale }: { locale: string }) {
  const copy = getCopy(locale);
  const [position, setPosition] = useState(50);
  const style = {
    "--photo-aspect": "1",
    "--photo-offset": "0",
    "--compare": `${position}%`,
  } as CSSProperties;
  return (
    <div className="demo-surface">
      <div className="demo-heading">
        <p>{copy.compare}</p>
      </div>
      <div className="comparison-demo" data-compare-demo style={style}>
        <div className="compare-viewport">
          <img
            src={`${base}/erase-before.webp`}
            alt={copy.original}
            width={800}
            height={800}
            loading="lazy"
          />
          <div className="compare-result">
            <img
              src={`${base}/erase-after.webp`}
              alt={copy.result}
              width={800}
              height={800}
              loading="lazy"
            />
          </div>
          <span className="compare-line" aria-hidden="true" />
        </div>
        <Slider
          min={0}
          max={100}
          value={[position]}
          aria-label={copy.compare}
          onValueChange={(value) => setPosition(value[0])}
          data-compare
        />
        <div className="compare-labels">
          <span>{copy.result}</span>
          <span>{copy.original}</span>
        </div>
      </div>
    </div>
  );
}
