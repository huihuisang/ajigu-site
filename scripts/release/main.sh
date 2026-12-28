#!/bin/bash
set -euo pipefail
unset AJIGU_VERIFIED_MAIN
bash scripts/release/install.sh
candidate() {
  jj log --ignore-working-copy -r 'bookmarks(exact:main)' --no-graph -T 'commit_id ++ "\n"'
}
sha=$(candidate)
[[ $sha =~ ^[0-9a-f]{40}$ ]] || { echo "Expected one local main bookmark." >&2; exit 1; }
git merge-base --is-ancestor refs/remotes/origin/main "$sha" || {
  echo "Fetch origin and reconcile main before releasing." >&2
  exit 1
}
echo "Verifying main at $sha"
work=$(mktemp -d "${TASK_ARTIFACT_DIR:-${TMPDIR:-/tmp}}/ajigu-main.XXXXXXXX")
trap 'rm -rf -- "$work"' EXIT
mkdir "$work/src"
git archive "$sha" | tar -xf - -C "$work/src"
(
  cd "$work/src"
  export TASK_ARTIFACT_DIR="$work/checks" STUDIO_OUTPUT_DIR="$work/dist"
  mkdir -p "$TASK_ARTIFACT_DIR"
  node -e 'const { scripts } = require("./package.json");
    if (scripts.verify !== "pnpm verify:core && pnpm verify:browser") {
      throw Error("Candidate lacks the full release verification pipeline");
    }'
  pnpm install --frozen-lockfile
  pnpm verify
)
[[ $(candidate) == "$sha" ]] || { echo "main moved during verification." >&2; exit 1; }
AJIGU_VERIFIED_MAIN="$sha" jj git push --ignore-working-copy --remote origin --bookmark main
