# SEO Automation & Continuous Monitoring

## 1. Automated SEO Audit Script (`scripts/seo-audit.mjs`)
Zero-dependency Node ESM script runnable locally (`npm run seo:audit`) and in CI/CD. Automatically validates every built HTML page in `dist/`:
- Missing, duplicate, or overlong `<title>` (>70 chars) and `<meta name="description">` (>170 chars)
- Exactly one `<h1>` per page
- Absolute `https://ambstech.com/...` canonical URL presence
- Open Graph (`og:title`, `og:description`, `og:image`, non-SVG) & Twitter/X card completeness
- Valid JSON-LD syntax (`@context` & `@type`)
- `alt` attribute on every `<img>`
- Zero broken internal links (`<a href="/...">`)
- Orphan page detection (0 inbound links)
- Accidental `noindex` detection (allowing only `/404.html` and `/contact/thank-you/`)
- Sitemap (`sitemap-index.xml`, `sitemap-0.xml`) & `robots.txt` validation
- Thin content check (<200 words)

## 2. CI/CD Gate (`.github/workflows/ci.yml`)
Every Pull Request and push to `main` runs:
1. Gitleaks secret scan
2. `npm audit --omit=dev --audit-level=high`
3. `npm run build`
4. Critical output existence check (`index.html`, `.htaccess`, `sitemap-index.xml`, `insights/rss.xml`, `llms.txt`, `404.html`, `public-sector/`, `locations/texas/`, `faq/`)
5. `npm run seo:audit` (blocks merge on any error)

## 3. Weekly Monitor Workflow (`.github/workflows/seo-monitor.yml`)
- Scheduled every **Monday 13:00 UTC** (plus manual `workflow_dispatch`).
- Runs `node scripts/seo-audit.mjs --json seo-report.json` and checks live `https://ambstech.com` HTTP status for `/`, `/sitemap-index.xml`, and `/robots.txt`.
- Optional Slack notification (disabled until `SLACK_SEO_WEBHOOK_URL` secret is added in GitHub).

## 4. CRM / WorkHub Lead Integration (`public/api/contact.php`)
- Ready-to-enable server-side webhook forwarding (`WORKHUB_WEBHOOK_URL` + `WORKHUB_API_TOKEN` via server environment variables — disabled by default, zero secrets in repo).
