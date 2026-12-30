# WeirenGames site

The Games tab at `weirengames.com` (`site/`, plain HTML and CSS): each game's banner, store links and press kit, with our social accounts at the bottom. The other two tabs are their own repos:
- **History** (`HistoryFlow`): `https://weirengames.com/history/`
- **Stats** (`StatsQA`): `https://weirengames.com/stats/`

`site/thefinalkeep/` holds The Final Keep's Quest support page and privacy policy, for Meta's store listing. Nothing links to it. Edit them in TheFinalKeep `Docs/MetaSite` and copy both here.

`build_site.sh` builds the other two into `site/history` and `site/stats` (git-ignored). Pushing `main` here publishes all three, and so does a nightly run. After pushing HistoryFlow or StatsQA, publish with `gh workflow run pages.yml -R tjchan96/WorldInCharts`. Banners in `site/img` come from the approved Steam store capsules. DNS and Pages setup: [Docs/DNS.md](Docs/DNS.md). Decisions: [Docs/Decisions.md](Docs/Decisions.md).
