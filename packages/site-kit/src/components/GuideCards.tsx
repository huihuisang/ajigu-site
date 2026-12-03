import type { GuideCatalog, GuideEntry } from "../models";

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
  return (
    <ul className="story-guide-grid" lang={catalog.language}>
      {entries.map((entry) => (
        <li key={entry.href}>
          <article className="story-guide-card">
            <img
              src={entry.cover}
              alt=""
              width="640"
              height="360"
              loading="lazy"
              decoding="async"
            />
            <div className="story-guide-info">
              <p className="story-meta">
                {entry.index} · {entry.category}
              </p>
              <Heading>
                <a href={entry.href}>{entry.title}</a>
              </Heading>
              {summaries && <p>{entry.description}</p>}
              {(entry.time || catalog.published) && (
                <p className="story-meta">
                  {entry.time}
                  {entry.time && catalog.published && " · "}
                  {catalog.published && <time dateTime={catalog.published}>{catalog.date}</time>}
                </p>
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
