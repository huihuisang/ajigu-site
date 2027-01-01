import { library, locales, landing, pathFor, type Section } from "./library";
export function readingRoutes() {
  return locales.flatMap((locale) => {
    const data = library(locale);
    function page(section: Section, slug = "") {
      return {
        params: { route: pathFor(locale, section, slug).slice(1, -1) },
        props: { reading: { locale, section, slug } },
      };
    }
    return [
      ...["", ...Object.keys(data.blog)].map((slug) => page("blog", slug)),
      ...(landing[locale]
        ? [
            page("product"),
            ...["", ...Object.keys(data.guides)].map((slug) => page("guides", slug)),
          ]
        : []),
    ];
  });
}
