#!/usr/bin/env bash
# Builds the whole site into one folder: Games at /, History at /history/, Stats at /stats/.
# Usage: build_site.sh <HistoryFlow folder> <StatsQA folder> <output folder that does not exist yet>
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
history="$(cd "$1" && pwd)"; stats="$(cd "$2" && pwd)"; out="$3"
[ -e "$out" ] && { echo "Output folder already exists: $out" >&2; exit 1; }
(cd "$history" && npm run build) & h=$!
(cd "$stats" && npm run build) & s=$!
wait "$h"; wait "$s"
cp -R "$here/site" "$out"
cp -R "$history/dist" "$out/history"
cp -R "$stats/dist" "$out/stats"
for page in index.html history/index.html stats/index.html stats/data/catalog.json history/data/areas.json; do
  [ -s "$out/$page" ] || { echo "Missing from the built site: $page" >&2; exit 1; }
done
