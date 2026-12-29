#!/bin/bash
set -euo pipefail
unset AJIGU_VERIFIED_MAIN AJIGU_VERIFIED_BASE AJIGU_RELEASE_DIFF
bash scripts/release/install.sh
candidate() {
  jj log --ignore-working-copy -r 'bookmarks(exact:main)' --no-graph -T 'commit_id ++ "\n"'
}
sha=$(candidate)
[[ $sha =~ ^[0-9a-f]{40}$ ]] || { echo "Expected one local main bookmark." >&2; exit 1; }
base=$(git rev-parse --verify refs/remotes/origin/main)
git merge-base --is-ancestor "$base" "$sha" || {
  echo "Fetch origin and reconcile main before releasing." >&2
  exit 1
}
bash scripts/release/verify.sh "$base" "$sha"
[[ $(candidate) == "$sha" ]] || { echo "main moved during verification." >&2; exit 1; }
AJIGU_VERIFIED_BASE="$base" AJIGU_VERIFIED_MAIN="$sha" jj git push --ignore-working-copy --remote origin --bookmark main
