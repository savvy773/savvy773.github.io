#!/usr/bin/env bash
# Cut Pretendard (variable, OFL) down to the characters the pages use: assets/fonts/pretendard.woff2.
# Run when version-assets.mjs says a character is missing.
set -euo pipefail
root=$(git -C "$(dirname "$0")" rev-parse --show-toplevel)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
curl -fsSL -o "$tmp/full.woff2" https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/woff2/PretendardVariable.woff2
node "$root/scripts/version-assets.mjs" --chars > "$root/scripts/font-chars.txt"
mkdir -p "$root/assets/fonts"
uvx --quiet --from 'fonttools[woff]' pyftsubset "$tmp/full.woff2" --text-file="$root/scripts/font-chars.txt" \
  --flavor=woff2 --layout-features='kern,liga,calt,tnum,ccmp,locl' --output-file="$root/assets/fonts/pretendard.woff2"
node "$root/scripts/version-assets.mjs"
