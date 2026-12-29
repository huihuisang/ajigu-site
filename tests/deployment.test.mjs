import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { parse } from "yaml";
test("production Pages permissions are limited to the deployment job after verification", async () => {
  const source = await readFile(
    new URL("../.github/workflows/deploy-studio.yml", import.meta.url),
    "utf8",
  );
  const workflow = parse(source);
  assert.deepEqual(workflow.on.push.branches, ["main"]);
  assert.equal(workflow.on.pull_request, undefined);
  assert.deepEqual(workflow.permissions, { contents: "read" });
  assert.equal(workflow.jobs.verify.uses, "./.github/workflows/build-websites.yml");
  assert.equal(workflow.jobs.deploy.needs, "verify");
  assert.equal(workflow.jobs.deploy.if, "github.ref == 'refs/heads/main'");
  assert.deepEqual(workflow.jobs.deploy.permissions, {
    contents: "read",
    pages: "write",
    "id-token": "write",
  });
  assert.equal(workflow.jobs.deploy.steps[0].with.name, "ajigu-com");
  assert.doesNotMatch(source, /secrets\./);
});

test("the push guard requires the verified commit for every main update", async () => {
  const { spawnSync } = await import("node:child_process");
  const { fileURLToPath } = await import("node:url");
  const hook = fileURLToPath(new URL("../scripts/release/pre-push", import.meta.url));
  const sha = "a".repeat(40);
  const update = (branch) => `HEAD ${sha} refs/heads/${branch} ${"0".repeat(40)}\n`;
  const check = (input, verified = "", base = "0".repeat(40)) =>
    spawnSync("sh", [hook], {
      input,
      env: { ...process.env, AJIGU_VERIFIED_MAIN: verified, AJIGU_VERIFIED_BASE: base },
    }).status;
  assert.equal(check(update("dev")), 0);
  assert.equal(check(update("dev") + update("main")), 1);
  assert.equal(check(update("main"), "b".repeat(40)), 1);
  assert.equal(check(update("main"), sha, "b".repeat(40)), 1);
  assert.equal(check(update("main"), sha), 0);
});

test("IndexNow runs only after deployment and checkpoints only successful checks", async () => {
  const workflow = parse(
    await readFile(new URL("../.github/workflows/deploy-studio.yml", import.meta.url), "utf8"),
  );
  const job = workflow.jobs.indexnow;
  assert.equal(job.needs, "deploy");
  assert.equal(job["continue-on-error"], true);
  assert.deepEqual(job.permissions, { actions: "read", contents: "read" });
  const notify = job.steps.findIndex((step) => step.run?.includes("node scripts/indexnow.mjs"));
  assert.ok(notify > 0);
  assert.equal(job.steps[notify + 1].with.name, "indexnow-state");
  assert.equal(job.steps[notify + 1].if, undefined);
});
