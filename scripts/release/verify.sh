#!/bin/bash
# Verify immutable commits without installing hooks, granting push permission or pushing.
set -euo pipefail
unset AJIGU_RELEASE_DIFF AJIGU_VERIFIED_MAIN AJIGU_VERIFIED_BASE
base=$1
sha=$2
[[ $base =~ ^[0-9a-f]{40}$ && $sha =~ ^[0-9a-f]{40}$ ]]
git merge-base --is-ancestor "$base" "$sha"
echo "Verifying $base..$sha"
work=$(mktemp -d "${TASK_ARTIFACT_DIR:-${TMPDIR:-/tmp}}/ajigu-main.XXXXXXXX")
work=$(cd "$work" && pwd)
trap 'rm -rf -- "$work"' EXIT
mkdir "$work/src"
git diff --no-renames --name-status -z "$base" "$sha" -- > "$work/changes"
cache=$(git rev-parse --absolute-git-dir)/ajigu-verify
for file in apps/ajigu/src/content/contact.json apps/ajigu/src/products/{moodsk,tutu}/content/story.json; do
  if git cat-file -e "$base:$file" 2>/dev/null; then
    mkdir -p "$work/previous/$(dirname "$file")"
    git show "$base:$file" > "$work/previous/$file"
  fi
done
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
  export AJIGU_RELEASE_DIFF="$work/changes"
  if [[ -f scripts/release/run-checks.mjs ]]; then
    node scripts/release/run-checks.mjs "$base" "$sha" "$cache" "$work/previous"
  else
    pnpm verify
  fi
)
echo "Verification completed in ${SECONDS}s"
