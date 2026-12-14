import { useState, type ReactNode } from "react";
import type { Feature, GuideEntry } from "../models";

interface Props {
  items: (Feature & {
    image?: { src: string; width: number; height: number };
    guide?: Pick<GuideEntry, "href" | "title">;
  })[];
  children?: ReactNode;
}

export function ProductFeatureTour({ items, children }: Props) {
  const [active, setActive] = useState(0);
  return (
    <div className="story-tour">
      <div className="story-tour-options">
        {items.map(({ title, body, guide }, i) => (
          <div key={title} className="story-tour-option" data-active={i === active}>
            <h3>
              <button
                type="button"
                aria-pressed={i === active}
                aria-controls="feature-preview"
                aria-describedby={`feature-detail-${i}`}
                onClick={() => setActive(i)}
              >
                {title}
              </button>
            </h3>
            <p id={`feature-detail-${i}`}>{body}</p>
            {guide && (
              <a className="story-tour-guide" href={guide.href}>
                {guide.title}
              </a>
            )}
          </div>
        ))}
      </div>
      <div className="story-tour-media">
        <div id="feature-preview" className="story-tour-frame">
          <div hidden={active !== 0}>{children}</div>
          {items
            .slice(1)
            .map(
              ({ title, image }, i) =>
                image && (
                  <img
                    key={title}
                    hidden={active !== i + 1}
                    {...image}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                  />
                ),
            )}
        </div>
        <div className="story-tour-dots">
          {items.map(({ title }, i) => (
            <button
              key={title}
              type="button"
              aria-label={title}
              aria-controls="feature-preview"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
