import type { ReactNode, Ref } from "react";
import type { GuideCatalog } from "../models";
import { getStoryCopy } from "../story-copy";
import { GuideCards } from "./GuideCards";

export function ProductStory({
  id,
  mainRef,
  hero,
  platforms,
  workflow,
  features,
  reviews,
  guides,
  closing,
}: {
  id: string;
  mainRef?: Ref<HTMLElement>;
  hero?: ReactNode;
  platforms?: ReactNode;
  workflow?: ReactNode;
  features?: ReactNode;
  reviews?: ReactNode;
  guides?: ReactNode;
  closing?: ReactNode;
}) {
  return (
    <main className="detail-flow story-page" id={id} ref={mainRef}>
      {hero}
      {platforms}
      {workflow}
      {features}
      {reviews}
      {guides}
      {closing}
    </main>
  );
}

export function ProductPlatforms({
  locale,
  platforms,
}: {
  locale: string;
  platforms: readonly string[];
}) {
  const heading = getStoryCopy(locale).platforms;
  return (
    <section className="studio-shell story-platforms" id="platforms" aria-label={heading}>
      <p className="story-meta">{heading}</p>
      <ul>
        {platforms.map((platform) => (
          <li key={platform}>{platform}</li>
        ))}
      </ul>
    </section>
  );
}

export function ProductGuidePreview({
  locale,
  catalog,
  title,
  intro,
  headingId,
  label,
  children,
}: {
  locale: string;
  catalog: GuideCatalog;
  title?: string;
  intro?: string;
  headingId?: string;
  label?: string;
  children?: ReactNode;
}) {
  const copy = getStoryCopy(locale);
  return (
    <section className="studio-shell story-section" id="guides" aria-labelledby={headingId}>
      <header className="story-section-heading">
        <h2 id={headingId}>{title || copy.guides}</h2>
        <p lang={intro ? locale : catalog.language}>{intro || catalog.description}</p>
      </header>
      <GuideCards catalog={catalog} entries={catalog.featured} />
      <p className="story-all-guides">
        <a href={catalog.href}>{label || copy.allGuides} →</a>
      </p>
      {children}
    </section>
  );
}
