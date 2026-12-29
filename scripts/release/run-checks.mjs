import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync, statSync, mkdirSync, writeFileSync, renameSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { leafPlan } from "../verification-plan.mjs";

const [base, head, cache, previous] = process.argv.slice(2);
const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const diff = readFileSync(process.env.AJIGU_RELEASE_DIFF, "utf8");
const plan = leafPlan(diff, (file) => [read(path.join(previous, file)), read(file)]);
const run = (cmd, ...args) => execFileSync(cmd, args, { stdio: "inherit" });
function fingerprint() {
  if (base === head || process.env.CI || process.platform !== "darwin") return;
  try {
    const chrome = statSync("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome");
    const env = [
      "LANG",
      "LC_ALL",
      "TZ",
      "NODE_OPTIONS",
      "NODE_ENV",
      "STUDIO_REVISION",
      "GITHUB_SHA",
      "PLAYWRIGHT_BROWSERS_PATH",
    ].map((k) => process.env[k]);
    const inputs = [
      base,
      head,
      process.version,
      process.arch,
      os.version(),
      os.hostname(),
      os.userInfo().uid,
      chrome.ino,
      chrome.size,
      chrome.mtimeMs,
      env,
      execFileSync("pnpm", ["--version"], { encoding: "utf8" }),
    ];
    return createHash("sha256").update(JSON.stringify(inputs)).digest("hex");
  } catch {
    return;
  }
}
const key = fingerprint();
const receipt = path.join(cache, "last-success.json");
function reusable() {
  if (!key) return false;
  try {
    const record = read(receipt);
    const age = Date.now() - record.finished;
    return record.key === key && age >= 0 && age < 86400000;
  } catch {
    return false;
  }
}
if (reusable()) {
  console.log("Reusing verified result for identical base, commit and toolchain.");
} else {
  if (plan) {
    console.log("Focused verification", JSON.stringify(plan));
    if (plan.json.length) run("pnpm", "exec", "prettier", "--check", ...plan.json);
    run("pnpm", "test");
    run("pnpm", "build");
    run("node", "scripts/check-build.mjs");
    run("node", "tests/changed-pages.mjs", JSON.stringify(plan));
  } else {
    run("pnpm", "verify");
  }
  if (key) {
    mkdirSync(cache, { recursive: true, mode: 0o700 });
    const temp = receipt + "." + process.pid;
    writeFileSync(temp, JSON.stringify({ key, finished: Date.now() }), { mode: 0o600 });
    renameSync(temp, receipt);
  }
}
