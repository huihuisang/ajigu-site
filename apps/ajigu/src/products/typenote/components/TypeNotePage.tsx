import { useEffect, useRef, useState } from "react";
import { Download } from "@ajigu/ui/icons";
import { Button } from "@ajigu/ui/components/button";
import { SiteHeader } from "@ajigu/site-kit/components/SiteHeader";
import { ProductStoryFooter } from "@ajigu/site-kit/components/ProductStoryFooter";
import { ProductHero } from "@ajigu/site-kit/components/ProductHero";
import {
  ProductStory,
  ProductPlatforms,
  ProductGuidePreview,
} from "@ajigu/site-kit/components/ProductStory";
import type { GuideCatalog } from "@ajigu/site-kit/models";
import { getStoryCopy } from "@ajigu/site-kit/story-copy";
import { Faq } from "@ajigu/site-kit/components/Faq";

import { formatShortText, getCopy } from "@ajigu/site-kit/copy";
import translations from "../content/translations.json";
import {
  htmlLocale,
  languageURL,
  normalizeLanguage,
  readPreference,
  resolveLanguage,
  type TypeLanguage,
} from "../lib/language";
import { SoundPreview } from "./SoundPreview";
import { Features, Notation, Privacy, DownloadSection } from "./TypeNoteSections";
import { observeEntrances } from "@ajigu/site-kit/scripts/enhance";
import { release, repository } from "../content/product";
import { readLanguagePreference } from "@ajigu/site-kit/scripts/language";

const languageItems = [
  { code: "en", label: "English", href: "/typenote/?lang=en" },
  { code: "zh", label: "简体中文", href: "/typenote/?lang=zh" },
  { code: "zht", label: "繁體中文", href: "/typenote/?lang=zht" },
  { code: "ja", label: "日本語", href: "/typenote/?lang=ja" },
  { code: "ko", label: "한국어", href: "/typenote/?lang=ko" },
];

export default function TypeNotePage({ guides }: { guides: Record<TypeLanguage, GuideCatalog> }) {
  // The first render must match static HTML before applying URL or saved preferences.
  const [language, setLanguage] = useState<TypeLanguage>("en");
  const main = useRef<HTMLElement>(null);
  useEffect(() => (main.current ? observeEntrances(main.current) : undefined), []);
  useEffect(() => {
    const resolve = () => {
      let saved: string | null = null;
      try {
        saved = readPreference(window.localStorage);
      } catch {}
      setLanguage(
        resolveLanguage(
          location.search,
          normalizeLanguage(readLanguagePreference()) || saved,
          navigator.languages?.length ? navigator.languages : [navigator.language],
        ),
      );
    };
    resolve();
    window.addEventListener("popstate", resolve);
    return () => window.removeEventListener("popstate", resolve);
  }, []);
  useEffect(() => {
    document.documentElement.lang = htmlLocale(language);
    document.documentElement.dataset.locale = htmlLocale(language);
  }, [language]);
  function changeLanguage(code: string) {
    const next = normalizeLanguage(code);
    if (!next) return;
    setLanguage(next);
    try {
      localStorage.setItem("tn-lang", next);
    } catch {}
    history.replaceState(history.state, "", languageURL(location.href, next));
  }
  const text = translations[language];
  const copy = getCopy(htmlLocale(language));
  const locale = htmlLocale(language);
  const labels = getStoryCopy(locale);
  const catalog = guides[language];
  const route = language === "en" ? "/typenote/" : `/typenote/?lang=${language}`;
  const steps = [
    { title: text.feat.menubar_h3, body: text.feat.menubar_p },
    { title: text.feat.formats_h3, body: text.feat.formats_p },
    { title: text.feat.focal_h3, body: text.feat.focal_p },
  ];
  const questions = [1, 2, 3, 4].map((number) => ({
    question: text.faq[`q${number}` as "q1" | "q2" | "q3" | "q4"],
    answer: text.faq[`a${number}` as "a1" | "a2" | "a3" | "a4"],
  }));
  return (
    <>
      <a className="studio-skip" href="#main">
        {copy.skip}
      </a>
      <SiteHeader
        appId="typenote"
        productBrand
        name="TypeNote"
        icon="/assets/app-icon.png"
        route={route}
        copy={copy}
        languages={languageItems}
        language={language}
        productLinks={[
          { href: "#features", label: copy.features },
          { href: catalog.href, label: labels.guides },
        ]}
        productAction={{ href: "#download", label: labels.getApp }}
      />
      <ProductStory
        id="main"
        mainRef={main}
        hero={
          <ProductHero
            id="typenote"
            name="TypeNote"
            heading={formatShortText(text.hero.title)}
            intro={text.hero.sub}
            centered
            actions={
              <>
                <Button asChild>
                  <a href={release} target="_blank" rel="noopener noreferrer">
                    <Download data-icon="inline-start" />
                    {text.hero.cta1}
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href="#features">{text.hero.cta2}</a>
                </Button>
              </>
            }
          />
        }
        platforms={<ProductPlatforms locale={locale} platforms={["Mac"]} />}
        workflow={
          <section className="studio-shell story-section" id="showcase">
            <header className="story-section-heading" id="how">
              <h2>{labels.workflow}</h2>
              <p>{text.faq.a4}</p>
            </header>
            <ol className="workflow-steps">
              {steps.map(({ title, body }) => (
                <li key={title}>
                  <h3>{formatShortText(title)}</h3>
                  <p className="prose">{body}</p>
                </li>
              ))}
            </ol>
            <p className="story-section-note">{text.cta.footnote}</p>
          </section>
        }
        features={
          <Features text={text}>
            <SoundPreview copy={copy} />
          </Features>
        }
        guides={
          <ProductGuidePreview locale={locale} catalog={catalog}>
            <div className="story-guide-resources">
              <Notation text={text} />
              <Privacy text={text} />
              <Faq title={text.faq.title} questions={questions} />
            </div>
          </ProductGuidePreview>
        }
        closing={<DownloadSection text={text} />}
      />
      <ProductStoryFooter
        id="typenote"
        name="TypeNote"
        locale={locale}
        productRoute={route}
        intro={text.hero.sub}
        languages={languageItems}
        language={language}
        onLanguageChange={changeLanguage}
        guideHref={catalog.href}
        faqHref="#faq"
        links={[{ href: repository, label: "GitHub" }]}
        landing
      />
    </>
  );
}
