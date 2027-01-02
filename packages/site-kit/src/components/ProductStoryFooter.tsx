import type { LanguageLink, Link } from "../models";
import { AppIcon } from "./AppIcon";
import { SocialLinks } from "./SocialLinks";
import { StudioSignature } from "./StudioSignature";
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
const legalLabels: Record<string, [string, string]> = {
  en: ["Privacy Policy", "Terms of Service"],
  "en-US": ["Privacy Policy", "Terms of Service"],
  "en-GB": ["Privacy Policy", "Terms of Service"],
  "zh-Hans": ["隐私政策", "服务条款"],
  "zh-Hant": ["隱私政策", "服務條款"],
  ja: ["プライバシーポリシー", "利用規約"],
  ko: ["개인정보 처리방침", "서비스 약관"],
  de: ["Datenschutz", "Nutzungsbedingungen"],
  fr: ["Confidentialité", "Conditions d’utilisation"],
};

// Product policies must describe the corresponding product's actual data practices.
const productPrivacy: Record<string, string> = {
  dailyapod: "/dailyapod/privacy/",
  tutu: "/tutu/privacy/",
  loglift: "/loglift/privacy/",
  typenote: "/typenote/privacy/",
  nameplate: "/nameplate/privacy/",
  macspacey: "/macspacey/privacy/",
};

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
  const [privacyLabel, termsLabel] = legalLabels[locale] || legalLabels.en;
  const isLegal = (href: string) => /(?:privacy|licens|stdeula|terms)/i.test(href);
  const legalLinks = resourceLinks.filter((link) => isLegal(link.href));
  const hasResources = ["dailyapod", "tutu", "loglift"].includes(id);
  const suffix = locale === "zh-Hans" ? "zh-hans/" : "";
  const policySuffix = id === "loglift" && ["ja", "ko"].includes(locale) ? locale + "/" : suffix;
  const privacyHref = hasResources ? productPrivacy[id] + policySuffix : productPrivacy[id];
  const supportHref = hasResources ? `/${id}/support/${suffix}` : helpHref;
  if (privacyHref && !legalLinks.some((link) => /privacy/i.test(link.href))) {
    legalLinks.push({ href: privacyHref, label: privacyLabel });
  }
  if (!legalLinks.some((link) => /(?:terms|stdeula)/i.test(link.href))) {
    const href =
      id === "macspacey"
        ? "/macspacey/terms/"
        : id === "tutu"
          ? "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
          : "/terms/";
    legalLinks.push({ href, label: termsLabel });
  }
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
                {supportHref && !resourceLinks.some((link) => link.href === supportHref) && (
                  <li>
                    <a href={supportHref}>{nav.contact}</a>
                  </li>
                )}
                {faqHref && (
                  <li>
                    <a id={landing && helpHref ? "faq" : undefined} href={faqHref}>
                      {nav.faq}
                    </a>
                  </li>
                )}
                {id === "macspacey" &&
                  !resourceLinks.some(({ href }) => href === "mailto:support@ajigu.com") && (
                    <li>
                      <a href="mailto:support@ajigu.com">support@ajigu.com</a>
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
        <div className="story-footer-bottom">
          <div className="footer-signature">
            <p>{copyright || `© 2026 ${name}`}</p>
            <StudioSignature label={nav.signatureLabel} />
          </div>
          <SocialLinks locale={locale} />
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
