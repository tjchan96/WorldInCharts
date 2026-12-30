# DNS & GitHub Pages setup for `weirengames.com`

All three sites are static GitHub Pages repos under `tjchan96`:

| Repo | Custom domain | `CNAME` file |
| --- | --- | --- |
| `tjchan96/WorldInCharts` | `weirengames.com` | `site/CNAME` |
| `tjchan96/HistoryFlow` | `history.weirengames.com` | `public/CNAME` |
| `tjchan96/StatsQA` | `stats.weirengames.com` | `public/CNAME` |

## 1. DNS records (Cloudflare)

`weirengames.com` was bought at Cloudflare on 2026-12-30 (account `weirendev`, renews itself each December 30). Every record is **DNS only** (grey cloud), so GitHub can issue and renew the HTTPS certificates.

| Type | Name | Target |
| --- | --- | --- |
| `CNAME` | `@` | `tjchan96.github.io` |
| `CNAME` | `www` | `tjchan96.github.io` |
| `CNAME` | `history` | `tjchan96.github.io` |
| `CNAME` | `stats` | `tjchan96.github.io` |

Cloudflare turns the `@` record into GitHub's own IPv4 and IPv6 addresses, so those are never listed by hand.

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
   - Once DNS verifies, enable **Enforce HTTPS**.
