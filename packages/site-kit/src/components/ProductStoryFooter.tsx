import type { LanguageLink, Link } from "../models";
import { AppIcon } from "./AppIcon";
import { StudioSignature } from "./StudioSignature";
import { FooterIconPlay } from "./FooterIconPlay";
import { getCopy } from "../copy";
import { getStoryCopy } from "../story-copy";
import { explicitLanguageHref, saveLanguagePreference } from "../scripts/language";

interface Props {
  id: string;
  name: string;
  locale: string;
  productRoute: string;
  intro: string;
  languages: LanguageLink[];
  language?: string;
  onLanguageChange?: (code: string) => void;
  guideHref: string;
  guideLabel?: string;
  faqHref?: string;
  helpHref?: string;
  landing?: boolean;
  hasReviews?: boolean;
  copyright?: string;
  links?: Link[];
}
export function ProductStoryFooter({
  id,
  name,
  locale,
  productRoute,
  intro,
  languages,
  language = locale,
  onLanguageChange,
  guideHref,
  guideLabel,
  faqHref,
  helpHref,
  landing,
  hasReviews,
  copyright,
  links = [],
}: Props) {
  const copy = getStoryCopy(locale);
  const nav = getCopy(locale);
  const section = (anchor: string) => `${landing ? "" : productRoute}#${anchor}`;
  const resourceLinks = links.filter(
    ({ href }, index) =>
      href !== "https://ajigu.com/" &&
      href !== guideHref &&
      href !== helpHref &&
      index === links.findIndex((link) => link.href === href),
  );
  const legalLinks = resourceLinks.filter((link) => /(?:privacy|licens|stdeula)/i.test(link.href));
  return (
    <footer className="site-footer story-footer">
      <div className="studio-shell footer-inner">
        <div className="story-footer-top">
          <div className="story-footer-brand">
            <a href={productRoute}>
              <AppIcon id={id} size={32} /> {name}
            </a>
            <p>{intro}</p>
          </div>
          <div className="story-footer-links" data-legal={legalLinks.length > 0}>
            <div>
              <h2>{copy.product}</h2>
              <ul>
                <li>
                  <a href={section("how")}>{copy.workflow}</a>
                </li>
                <li>
                  <a href={section("features")}>{nav.features}</a>
                </li>
                {hasReviews && (
                  <li>
                    <a href={section("reviews")}>{copy.reviews}</a>
                  </li>
                )}
                <li>
                  <a href="#download">{copy.getApp}</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>{copy.resources}</h2>
              <ul>
                <li>
                  <a href={guideHref}>{guideLabel || copy.allGuides}</a>
                </li>
                {helpHref && (
                  <li>
                    <a href={helpHref}>{nav.contact}</a>
                  </li>
                )}
                {faqHref && (
                  <li>
                    <a id={landing && helpHref ? "faq" : undefined} href={faqHref}>
                      {nav.faq}
                    </a>
                  </li>
                )}
                {resourceLinks
                  .filter((link) => !legalLinks.includes(link))
                  .map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
            {legalLinks.length > 0 && (
              <div>
                <h2>{copy.legal}</h2>
                <ul>
                  {legalLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h2>ajigu</h2>
              <ul>
                <li>
                  <a href="https://ajigu.com/">ajigu</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {landing && <FooterIconPlay locale={locale} productId={id} />}
        <div className="story-footer-bottom">
          <div className="footer-signature">
            <p>{copyright || `© 2026 ${name}`}</p>
            <StudioSignature label={nav.signatureLabel} />
          </div>
          {languages.length > 1 && (
            <nav aria-label={copy.language} className="story-footer-languages">
              {languages.map((entry) => (
                <a
                  key={entry.code}
                  href={explicitLanguageHref(entry.href, entry.code)}
                  data-language={entry.code}
                  data-lang={entry.code === "zht" ? "zh-Hant" : entry.code}
                  lang={entry.code === "zht" ? "zh-Hant" : entry.code}
                  aria-current={entry.code === language ? "page" : undefined}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    saveLanguagePreference(entry.code);
                    if (onLanguageChange) {
                      event.preventDefault();
                      onLanguageChange(entry.code);
                    }
                  }}
                >
                  {entry.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>
    </footer>
  );
}
