import { useState } from "react";
import { ChevronDown, Languages, Menu } from "@ajigu/ui/icons";
import { Button } from "@ajigu/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "@ajigu/ui/components/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@ajigu/ui/components/navigation-menu";
import { LinkButton } from "@ajigu/ui/components/link-button";
import type { LanguageLink, Link } from "../models";
import { AppIcon } from "./AppIcon";
import { normalizeLocale, type StudioCopy } from "../copy";
import { explicitLanguageHref, saveLanguagePreference } from "../scripts/language";

interface Props {
  name: string;
  icon: string;
  route: string;
  home?: boolean;
  studioPage?: "contact" | "explore";
  copy: StudioCopy;
  languages: LanguageLink[];
  language: string;
  onLanguageChange?: (code: string) => void;
  appId?: string;
  minimal?: boolean;
  productBrand?: boolean;
  productRoute?: string;
  productLinks?: Link[];
  productAction?: Link;
}
export function SiteHeader({
  name,
  appId,
  productBrand,
  productRoute,
  productLinks,
  productAction,
  route,
  home,
  studioPage,
  copy,
  languages,
  language,
  onLanguageChange,
}: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const current = languages.find((entry) => entry.code === language) || languages[0];
  const brandName = productBrand ? name : "ajigu";
  const brandHref = productBrand
    ? explicitLanguageHref(productRoute || route, language)
    : home
      ? route
      : "https://ajigu.com/";
  const links: { href: string; label: string; current?: boolean }[] =
    productLinks ||
    (home
      ? [
          { href: studioPage ? `${route}#apps` : "#apps", label: copy.work },
          { href: `${route}explore/`, label: copy.explore, current: studioPage === "explore" },
          { href: `${route}contact/`, label: copy.contact, current: studioPage === "contact" },
        ]
      : [
          { href: "#features", label: copy.features },
          { href: "#faq", label: copy.faq },
        ]);
  const showHomeShortcut = Boolean(productBrand && appId);
  const homeLocale = normalizeLocale(language);
  const homeHref = ["zh-Hans", "zh-Hant", "ja", "ko"].includes(homeLocale)
    ? `/${homeLocale.toLowerCase()}/`
    : "/?lang=en";
  return (
    <header className={`studio-header${showHomeShortcut ? " studio-header--with-home" : ""}`}>
      {showHomeShortcut && (
        <a className="studio-home-shortcut" href={homeHref} aria-label="ajigu homepage">
          <img src="/assets/cat-box.svg" alt="" width="36" height="36" decoding="async" />
        </a>
      )}
      <div className={`studio-nav studio-shell${productLinks ? " studio-story-nav" : ""}`}>
        <a
          className={
            productBrand ? "studio-brand studio-product-brand brand" : "studio-brand brand"
          }
          href={brandHref}
          aria-label={brandName}
        >
          {productBrand && appId ? (
            <AppIcon id={appId} size={32} />
          ) : (
            <img
              className="studio-brand-icon"
              src="/assets/cat-box.svg"
              alt=""
              width={36}
              height={36}
              decoding="async"
            />
          )}
          <span className={productBrand ? undefined : "studio-brand-name"}>{brandName}</span>
        </a>
        <NavigationMenu
          aria-label={copy.work}
          className={
            productLinks ? "story-nav-links" : home ? "ml-auto studio-page-links" : "ml-auto"
          }
        >
          <NavigationMenuList>
            {links.map((link) => (
              <NavigationMenuItem key={link.href}>
                <NavigationMenuLink asChild>
                  <a href={link.href} aria-current={link.current ? "page" : undefined}>
                    {link.label}
                  </a>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        {productLinks && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={copy.work} className="story-nav-menu">
                <Menu />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {links.map((link) => (
                <DropdownMenuItem key={link.href} asChild>
                  <a href={link.href}>{link.label}</a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        {productAction && <LinkButton {...productAction} />}
        {!productLinks && (
          <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" aria-label="Language" className="language-switcher">
                <span className="language-label">{current.label}</span>
                <Languages className="compact-language" aria-hidden="true" />
                <ChevronDown data-icon="inline-end" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuGroup>
                {languages.map((entry) => (
                  <DropdownMenuItem key={entry.code} asChild>
                    <a
                      href={explicitLanguageHref(entry.href, entry.code)}
                      data-language={entry.code}
                      data-lang={entry.code === "zht" ? "zh-Hant" : entry.code}
                      lang={entry.code === "zht" ? "zh-Hant" : entry.code}
                      aria-current={entry.code === language ? "page" : undefined}
                      onClick={(event) => {
                        saveLanguagePreference(entry.code);
                        if (onLanguageChange) {
                          event.preventDefault();
                          setMenuOpen(false);
                          onLanguageChange(entry.code);
                        }
                      }}
                    >
                      {entry.label}
                    </a>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <noscript>
          <nav className="language-fallback" aria-label="Language">
            {productLinks?.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            {!productLinks &&
              languages.map((entry) => (
                <a
                  key={entry.code}
                  href={explicitLanguageHref(entry.href, entry.code)}
                  lang={entry.code === "zht" ? "zh-Hant" : entry.code}
                  aria-current={entry.code === language ? "page" : undefined}
                >
                  {entry.label}
                </a>
              ))}
          </nav>
        </noscript>
      </div>
    </header>
  );
}
