#!/usr/bin/env bash
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
remote="$(git -C "$repo" remote get-url origin)"
checkout="$(mktemp -d)"
trap 'rm -rf -- "$checkout"' EXIT
git clone --quiet --branch main --single-branch -- "$remote" "$checkout"
cd "$checkout"
node scripts/update-pv.mjs
if git diff --quiet -- .github/pv-current.json index.html js/i18n.js; then
  exit 0
fi

npm ci --no-audit --no-fund
npm run build
git diff --check
git add -- .github/pv-current.json index.html js/i18n.js
git commit -m 'ポートフォリオの月次PVを更新'
git push origin HEAD:main
