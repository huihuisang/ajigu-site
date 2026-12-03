import type { ProductReviewData } from "../models";
import { normalizeLocale } from "../copy";
import { getStoryCopy } from "../story-copy";

const ratings = {
  en: ["rating", "ratings"],
  "zh-Hans": ["个评分", "个评分"],
  "zh-Hant": ["則評分", "則評分"],
  ja: ["件の評価", "件の評価"],
  ko: ["개 평가", "개 평가"],
  de: ["Bewertung", "Bewertungen"],
  fr: ["note", "notes"],
};
const storeLabel = (locale: string, data: ProductReviewData) =>
  `App Store · ${new Intl.DisplayNames([locale], { type: "region" }).of(data.region)}`;
const score = (locale: string, data: ProductReviewData) =>
  `${new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(data.score)} / 5`;
const caption = (locale: string, data: ProductReviewData) =>
  `${new Intl.NumberFormat(locale).format(data.count)} ${ratings[normalizeLocale(locale)][data.count === 1 ? 0 : 1]} · ${storeLabel(locale, data)}`;

export function ReviewProof({
  locale,
  data,
  label,
}: {
  locale: string;
  data: ProductReviewData;
  label?: string;
}) {
  return (
    <a className="story-meta" href="#reviews">
      {score(locale, data)} · {label || caption(locale, data)}
    </a>
  );
}

export function ProductReviews({
  locale,
  data,
  title,
  label,
}: {
  locale: string;
  data: ProductReviewData;
  title?: string;
  label?: string;
}) {
  return (
    <section className="studio-shell story-section" id="reviews">
      <header className="story-section-heading">
        <h2>{title || getStoryCopy(locale).reviews}</h2>
        <a className="story-rating" href={data.href}>
          <strong>{score(locale, data)}</strong>
          <span>{label || caption(locale, data)}</span>
        </a>
      </header>
      {data.excerpts.length > 0 && (
        <ul className="story-review-grid">
          {data.excerpts.map(({ text, author, language }) => (
            <li key={author}>
              <figure>
                <blockquote lang={language} cite={data.href}>
                  {text}
                </blockquote>
                <figcaption>
                  <span aria-hidden="true">{Array.from(author)[0]}</span>
                  <div>
                    <strong>{author}</strong>
                    <p>{storeLabel(locale, data)}</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
