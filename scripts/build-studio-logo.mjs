// Build only the studio marks. App icons and other image exports are independent.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const master = "design/brand/ajigu/cat-box-microplush.png";
const sizes = "assets/image-sizes.json";
const manifest = JSON.parse(readFileSync(sizes));
const attribution = "nameplate/assets/ajigu-logo";
for (const [base, width] of [
  ["assets/logo", 256],
  ["assets/favicon", 64],
  [attribution, 128],
]) {
  const entry = manifest.images.find((item) => item.source === base + ".png");
  execFileSync("magick", [master, "-resize", String(width), "-strip", "PNG32:" + entry.source]);
  execFileSync("cwebp", [
    "-quiet",
    "-m",
    "6",
    "-metadata",
    "all",
    "-lossless",
    "-exact",
    entry.source,
    "-o",
    entry.output,
  ]);
  entry.sourceBytes = readFileSync(entry.source).length;
  entry.outputBytes = readFileSync(entry.output).length;
}
writeFileSync(sizes, JSON.stringify(manifest, null, 2) + "\n");

const webp = readFileSync(attribution + ".webp");
for (const dir of ["studio", "packages/site-kit"]) {
  writeFileSync(dir + "/media/ajigu.webp", webp);
  const path = dir + "/media.json";
  const media = JSON.parse(readFileSync(path));
  media["ajigu.webp"].bytes = webp.length;
  writeFileSync(path, JSON.stringify(media, null, 2) + "\n");
}

const png = attribution + ".png";
const digest = createHash("sha256").update(readFileSync(png)).digest("hex");
for (const product of ["typenote", "moodsk", "gosleep", "dailyapod", "tutu"]) {
  const asset = "assets/ajigu-logo.png";
  const path = `apps/ajigu/src/products/${product}/compatibility.json`;
  const previous = readFileSync(path, "utf8");
  if (!previous.includes('"' + asset + '"')) throw new Error(path);
  copyFileSync(png, `apps/ajigu/public/${product}/${asset}`);
  writeFileSync(
    path,
    previous.replace(/("assets\/ajigu-logo\.png": ")[a-f0-9]{64}"/, `$1${digest}"`),
  );
}
