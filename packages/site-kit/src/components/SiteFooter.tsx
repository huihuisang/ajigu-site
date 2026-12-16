import { StudioSignature } from "./StudioSignature";
import { FooterIconPlay } from "./FooterIconPlay";
import type { Link } from "../models";

export function SiteFooter({
  name = "ajigu",
  links,
  copyright,
  signatureLabel = "Say hello to ajigu",
  locale,
  appIds,
}: {
  name?: string;
  links: Link[];
  copyright?: string;
  signatureLabel?: string;
  locale?: string;
  appIds?: string[];
}) {
  return (
    <footer className="site-footer">
      {locale && (
        <div className="studio-shell">
          <FooterIconPlay locale={locale} appIds={appIds} />
        </div>
      )}
      <div className="studio-shell footer-inner">
        <div className="footer-signature">
          <p>{copyright || `© 2026 ${name}`}</p>
          <StudioSignature label={signatureLabel} />
        </div>
        <div className="footer-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
