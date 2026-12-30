#!/usr/bin/env bash
# Builds History and Stats into site/, next to Games. pages.yml runs it on every publish.
# Usage: build_site.sh [HistoryFlow folder] [StatsQA folder]   (default: the folders beside this one)
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
history="$(cd "${1:-$here/../HistoryFlow}" && pwd)"; stats="$(cd "${2:-$here/../StatsQA}" && pwd)"
(cd "$history" && npm run build) & h=$!
(cd "$stats" && npm run build) & s=$!
wait "$h"; wait "$s"
rm -rf "$here/site/history" "$here/site/stats"
cp -R "$history/dist" "$here/site/history"
cp -R "$stats/dist" "$here/site/stats"
for page in history/index.html history/data/areas.json stats/index.html stats/data/catalog.json; do
  [ -s "$here/site/$page" ] || { echo "Missing from the built site: $page" >&2; exit 1; }
done
