#!/bin/bash
set -euo pipefail
gitdir=$(git rev-parse --absolute-git-dir)
wrapper="$gitdir/ajigu-git-with-hooks"
hook="$gitdir/hooks/pre-push"
if git config --get core.hooksPath >/dev/null; then
  echo "Custom Git hooks path detected. Refusing to replace existing hooks." >&2
  exit 1
fi
case "$(jj config get git.executable-path)" in
  git|"$wrapper") ;;
  *) echo "Custom jj Git executable detected." >&2; exit 1 ;;
esac
for file in "$hook" "$wrapper"; do
  if [[ -e "$file" ]] && ! grep -qx '# ajigu-site release guard' "$file"; then
    echo "Refusing to overwrite $file" >&2
    exit 1
  fi
done
mkdir -p "$gitdir/hooks"
install -m 755 scripts/release/pre-push "$hook"
install -m 755 scripts/release/git-with-hooks "$wrapper"
jj config set --repo git.executable-path "$wrapper"
