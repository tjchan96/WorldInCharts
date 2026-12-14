# DNS & GitHub Pages setup for `worldincharts.com`

All three sites are static GitHub Pages repos under `tjchan96`:

| Repo | Custom domain | `CNAME` file |
| --- | --- | --- |
| `tjchan96/WorldInCharts` | `worldincharts.com` | `site/CNAME` |
| `tjchan96/HistoryFlow` | `history.worldincharts.com` | `public/CNAME` |
| `tjchan96/StatsQA` | `stats.worldincharts.com` | `public/CNAME` |

## 1. DNS records at your registrar (Cloudflare / Porkbun / etc.)

Add these records for `worldincharts.com` (official GitHub Pages IPs, verified 2026-12-14):

| Type | Name / Host | Value / Target | Proxy (if Cloudflare) |
| --- | --- | --- | --- |
| `A` | `@` | `185.199.108.153` | DNS only |
| `A` | `@` | `185.199.109.153` | DNS only |
| `A` | `@` | `185.199.110.153` | DNS only |
| `A` | `@` | `185.199.111.153` | DNS only |
| `AAAA` | `@` | `2606:50c0:8000::153` | DNS only |
| `AAAA` | `@` | `2606:50c0:8001::153` | DNS only |
| `AAAA` | `@` | `2606:50c0:8002::153` | DNS only |
| `AAAA` | `@` | `2606:50c0:8003::153` | DNS only |
| `CNAME` | `www` | `tjchan96.github.io` | DNS only |
| `CNAME` | `history` | `tjchan96.github.io` | DNS only |
| `CNAME` | `stats` | `tjchan96.github.io` | DNS only |

*(Set Cloudflare proxy to **DNS only** while GitHub Pages provisions Let's Encrypt HTTPS certificates.)*

## 2. GitHub repo & Pages settings (repeat for each of the 3 repos)

1. Create the public GitHub repo (`WorldInCharts`, `HistoryFlow`, `StatsQA`) under `tjchan96`.
2. Push `main`:
   ```bash
   git remote add origin https://github.com/tjchan96/<Repo>.git
   git push -u origin main
   ```
3. In GitHub → **Settings → Pages**:
   - **Source:** `GitHub Actions`
   - **Custom domain:** enter `worldincharts.com`, `history.worldincharts.com`, or `stats.worldincharts.com`
   - Once DNS verifies, enable **Enforce HTTPS**.
