import { spawnSync } from "node:child_process";
import path from "node:path";
import { studioPaths } from "../packages/site-kit/config/paths.mjs";

const { root, output } = studioPaths("ajigu");
const env = {
  ...process.env,
  STUDIO_OUTPUT_DIR: output,
  TASK_ARTIFACT_DIR: process.env.TASK_ARTIFACT_DIR || path.join(root, ".cache/verification"),
};
for (const suite of [
  "browser",
  "layout",
  "visual",
  "header",
  "contact",
  "locale",
  "store",
  "redirects",
]) {
  const result = spawnSync("pnpm", [`test:${suite}`], { env, stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
