const targets = new Set((process.env.AJIGU_TEST_TARGETS || "").split(",").filter(Boolean));
export const homeOnly = targets.size === 1 && targets.has("home");
export const includesProduct = (id) => !targets.size || targets.has(id);
export function includesPage({ site = "ajigu", route }) {
  if (site !== "ajigu") return includesProduct(site);
  const prefix = route.split("/")[1];
  if (["", "zh-hans", "zh-hant", "ja", "ko"].includes(prefix)) return includesProduct("home");
  return includesProduct(prefix === "macspacey" ? "deskdeck" : prefix);
}
