# WeirenGames site

The Games tab at `weirengames.com` (`site/`, plain HTML and CSS): each game's banner and store links, nothing else. The other two tabs are their own repos:
- **History** (`HistoryFlow`): `https://weirengames.com/history/`
- **Stats** (`StatsQA`): `https://weirengames.com/stats/`

`build_site.sh` builds all three into one site. Pushing `main` here publishes it, and so does a nightly run that picks up fresh Stats data. After pushing HistoryFlow or StatsQA, publish with `gh workflow run pages.yml -R tjchan96/WorldInCharts`. Banners in `site/img` come from the approved Steam store capsules. DNS and Pages setup: [Docs/DNS.md](Docs/DNS.md). Decisions: [Docs/Decisions.md](Docs/Decisions.md).
