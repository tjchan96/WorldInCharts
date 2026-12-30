# DNS & GitHub Pages setup for `weirengames.com`

One site, built from three public repos under `tjchan96` and published by `WorldInCharts`:

| Address | Repo | Pages custom domain |
| --- | --- | --- |
| `weirengames.com` | `WorldInCharts` (`site/`) | `weirengames.com` |
| `weirengames.com/history/` | `HistoryFlow` | `history.weirengames.com`, only forwards |
| `weirengames.com/stats/` | `StatsQA` | `stats.weirengames.com`, only forwards |

The two old addresses forward from each repo's `redirect/` folder, keeping the page and question.

## 1. DNS records (Cloudflare)

`weirengames.com` was bought at Cloudflare on 2026-12-30 (account `weirendev`, renews itself each December 30).

| Type | Name | Target | Proxy |
| --- | --- | --- | --- |
| `CNAME` | `@` | `tjchan96.github.io` | Proxied |
| `CNAME` | `www` | `tjchan96.github.io` | Proxied |
| `CNAME` | `history` | `tjchan96.github.io` | DNS only |
| `CNAME` | `stats` | `tjchan96.github.io` | DNS only |

GitHub issued certificates for `history` and `stats`, but never got past `new` for the main address (over an hour, 2026-12-30). So `@` and `www` go through Cloudflare, which supplies their certificate. Keep Cloudflare's SSL/TLS mode on **Full**: `Full (strict)` breaks the Games page while GitHub has no certificate for it, and `Flexible` leaves the GitHub leg unencrypted. GitHub's own "Enforce HTTPS" stays off for this repo.

## 2. GitHub repo & Pages settings (repeat for each of the 3 repos)

1. Create the public GitHub repo (`WorldInCharts`, `HistoryFlow`, `StatsQA`) under `tjchan96`.
2. Push `main`:
   ```bash
   git remote add origin https://github.com/tjchan96/<Repo>.git
   git push -u origin main
   ```
3. In GitHub → **Settings → Pages**:
   - **Source:** `GitHub Actions`
   - **Custom domain:** enter `weirengames.com`, `history.weirengames.com`, or `stats.weirengames.com`
   - Once DNS verifies, enable **Enforce HTTPS** (`HistoryFlow` and `StatsQA` only, see above).
