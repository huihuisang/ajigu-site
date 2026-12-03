import { formatShortText } from "../copy";
import type { ReactNode } from "react";
import { AppIcon } from "./AppIcon";
import { DisplayTitle } from "./DisplayTitle";
interface Props {
  id: string;
  name: string;
  heading?: string;
  claim?: string;
  intro: string;
  actions?: ReactNode;
  proof?: ReactNode;
  note?: string;
  hasGallery?: boolean;
  centered?: boolean;
  art?: ReactNode;
}
export function ProductHero({
  id,
  name,
  heading,
  claim,
  intro,
  actions,
  proof,
  note,
  hasGallery,
  centered,
  art,
}: Props) {
  return (
    <section
      className={
        hasGallery || centered
          ? "product-hero product-hero-gallery studio-shell"
          : "product-hero studio-shell"
      }
      id="hero"
    >
      <div className="product-heading" data-enter>
        {heading ? (
          <h1 className="product-primary-heading">{heading}</h1>
        ) : (
          <div className="product-identity">
            <AppIcon id={id} size={72} />
            <h1>{name}</h1>
          </div>
        )}
        {claim && (
          <p className="product-claim">
            <DisplayTitle text={formatShortText(claim)} />
          </p>
        )}
        <p className="product-intro">{intro}</p>
        <div className="product-actions">{actions}</div>
        {proof}
        {note && <p className="product-note">{note}</p>}
      </div>
      <div className="product-art">
        {hasGallery ? (
          art
        ) : (
          <img
            src={`/studio/products/${id}-mockup.webp`}
            alt={name}
            width="1600"
            height="1200"
            fetchPriority="high"
            decoding="async"
          />
        )}
      </div>
    </section>
  );
}
