# WeirenGames site

The Games tab at `weirengames.com` (`site/`, plain HTML and CSS): each game's banner and store links, nothing else. The other two tabs are their own repos:
- **History** (`HistoryFlow`): `https://weirengames.com/history/`
- **Stats** (`StatsQA`): `https://weirengames.com/stats/`

`site/history` and `site/stats` are built files: never edit them here. After changing either repo, run `./build_site.sh`, commit `site/` and push `main`, which publishes. Banners in `site/img` come from the approved Steam store capsules. DNS and Pages setup: [Docs/DNS.md](Docs/DNS.md). Decisions: [Docs/Decisions.md](Docs/Decisions.md).
