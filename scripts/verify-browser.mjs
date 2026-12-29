import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import { studioPaths } from "../packages/site-kit/config/paths.mjs";
import { planChanges } from "./verification-plan.mjs";

const { root, output } = studioPaths("ajigu");
const changes = process.env.AJIGU_RELEASE_DIFF;
const { suites, targets } = planChanges(changes ? await readFile(changes, "utf8") : "");
const env = {
  ...process.env,
  STUDIO_OUTPUT_DIR: output,
  TASK_ARTIFACT_DIR: process.env.TASK_ARTIFACT_DIR || path.join(root, ".cache/verification"),
  AJIGU_TEST_TARGETS: targets.join(","),
};
const start = performance.now();
const workers = Math.min(3, availableParallelism(), suites.length);
console.log(
  `Browser checks (${workers} workers, ${targets.join(",") || "all routes"}): ${suites.join(", ")}`,
);
const queue = [...suites];
const failures = [];
async function worker() {
  while (!failures.length && queue.length) {
    const suite = queue.shift();
    const then = performance.now();
    const status = await new Promise((resolve) => {
      const child = spawn("pnpm", ["test:" + suite], { env, stdio: "inherit" });
      child.once("error", (error) => {
        console.error(error);
        resolve(1);
      });
      child.once("close", (code) => resolve(code ?? 1));
    });
    console.log(
      `[${suite}] ${status ? "failed" : "passed"} in ${((performance.now() - then) / 1000).toFixed(1)}s`,
    );
    if (status) failures.push(suite);
  }
}
await Promise.all(Array.from({ length: workers }, worker));
console.log(`Browser total: ${((performance.now() - start) / 1000).toFixed(1)}s`);
if (failures.length) throw new Error("Failed suites: " + failures.join(", "));
