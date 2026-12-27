# SEO Deployment Checklist (Staging & Production)

*Reminder: Do NOT deploy to production (`ambstech.com`) without explicit owner approval.*

## Pre-Deployment Verification (Completed Locally)
- [x] `npm run build` succeeds with 0 errors (35 pages + sitemap + RSS + `llms.txt` + `og-default.png` + `api/contact.php`)
- [x] `npm run seo:audit` passes with **0 errors, 0 warnings**
- [x] `npm audit --omit=dev --audit-level=high` passes with 0 critical/high vulnerabilities
- [x] 5 new Insights articles marked `draft: true` so they stay unpublished until reviewed

## Deployment Steps (Upon Approval)
- [ ] Commit all SEO upgrades & `/docs/seo/` documentation to `main` and push to GitHub
- [ ] Verify GitHub Actions `ci.yml` passes green (Gitleaks + npm audit + build + `seo:audit`)
- [ ] Deploy to `dev.ambstech.com` first, purge Cache Manager, and verify `X-Robots-Tag: noindex, nofollow` header is present on `dev.ambstech.com`
- [ ] Deploy to production `ambstech.com`, purge Cache Manager, and verify:
  - [ ] `https://www.ambstech.com/` → `301` → `https://ambstech.com/`
  - [ ] `https://ambstech.com/locations/texas/`, `/faq/`, `/llms.txt`, `/images/og-default.png` return HTTP `200`
  - [ ] `/contact/` form redirects to `/contact/thank-you/` on live submission
- [ ] Validate structured data in Google Rich Results Test & Schema.org Validator
- [ ] Submit `https://ambstech.com/sitemap-index.xml` in Google Search Console & Bing Webmaster Tools
