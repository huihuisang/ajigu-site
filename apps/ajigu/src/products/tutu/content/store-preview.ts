export function tutuStorePreview(locale: string) {
  const mediaLocale = locale === "en" ? "en-US" : locale;
  const directory = `/tutu/assets/app-store-1.1/${mediaLocale}`;
  const screenshot = (file: string) => ({
    src: `${directory}/${file}.webp`,
    width: 600,
    height: 1304,
  });

  return {
    directory,
    screenshot,
    featuredScreenshots: [screenshot("mosaic"), screenshot("erase"), screenshot("annotation")],
  };
}
