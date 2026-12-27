# AMBSTech Technical & On-Page SEO Audit

- **Domain:** `https://ambstech.com` (Staging: `https://dev.ambstech.com`)
- **Entities:** AMBSTech LLC (US — Katy, TX 77494) & AMBSTech Innovations Private Limited (India)
- **Tech Stack:** Astro 7.5.2 (`output: 'static'`), Tailwind CSS v4, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, Apache + PHP 8.x on InMotion Hosting.
- **Baseline Audit Date:** 2026-12-26 (32 pre-upgrade static HTML pages + live HTTP header checks).

---

## Executive Summary (Measured Baseline vs. Post-Implementation)

- **Baseline (`0fa61d2`):** 32 static pages, `0` critical HTML errors, **`55` SEO warnings**, `www.ambstech.com` returning `HTTP 200` (no 301 redirect), `dev.ambstech.com` lacking `X-Robots-Tag: noindex`, `og:image` using `200×197` square `logo.png`, missing Twitter/X card title/image tags, no `llms.txt`, no `/locations/texas` or `/faq` AEO hub, no `/contact/thank-you` conversion page, and no automated SEO CI gate.
- **Post-Implementation:** All technical fixes implemented in source code, verified via `npm run build` and `npm run seo:audit` (results recorded in `SEO_TEST_REPORT.md`). Production deployment is **pending user approval**.

---

## Prioritized Issue Register

| # | Issue | Affected URL(s) | Current Condition (Measured) | Recommended Solution | Business Impact | Priority | Est. Effort | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Duplicate `www` hostname | `https://www.ambstech.com/` | Live HEAD check returned `HTTP 200` instead of `301` redirect to `https://ambstech.com/` | Add `www.ambstech.com` → `https://ambstech.com` 301 rule in `public/.htaccess` | Prevents host-level duplicate indexing & link equity split | **Critical** | 15 min | **Implemented in repo** (pending prod deploy) |
| 2 | Staging host indexable | `https://dev.ambstech.com/` | Served identical `robots.txt` (`Allow: /`) without `X-Robots-Tag` | Add host-conditional `X-Robots-Tag: noindex, nofollow` for `dev.ambstech.com` in `public/.htaccess` | Prevents staging site from competing with `ambstech.com` in Google | **Critical** | 15 min | **Implemented in repo** (pending deploy) |
| 3 | Undersized `og:image` & missing Twitter tags | All 32 pages | Used `200×197` `logo.png`; `twitter:title` and `twitter:image` missing (32 warnings) | Generate `1200×630` PNG `/images/og-default.png` and centralize full OG + Twitter tags in `SeoHead.astro` | Improves LinkedIn/X CTR and brand authority on social shares | **High** | 1 hr | **Completed & Verified** |
| 4 | Overlong SEO titles (>70 chars) | 9 pages (5 Insights, 3 Case Studies, `/industries`) | Titles ranged 75–107 chars, causing SERP truncation | Add `seoTitle` support + concise truncation caps across templates | Higher SERP readability & CTR | **High** | 1 hr | **Completed & Verified** |
| 5 | Overlong meta descriptions (>170 chars) | 14 pages (7 Services, 3 Industries, 3 Insights, 1 Case Study) | Descriptions ranged 171–237 chars | Tighten meta descriptions to <= 160 chars across service/industry/case/insight templates | Better SERP snippet control | **High** | 1 hr | **Completed & Verified** |
| 6 | Missing Local SEO & AEO FAQ hubs | Site-wide | No Texas (Houston/Katy/Dallas) local page or centralized `/faq` answer hub | Build `/locations/texas/` (with `ProfessionalService` schema) and `/faq/` (with `FAQPage` schema) | Captures high-intent local Texas & AI-search queries | **High** | 2 hrs | **Completed & Verified** |
| 7 | Missing conversion page & UTM attribution | `/contact/` | Form stayed on `/contact/` without thank-you URL or UTM capture | Add `/contact/thank-you/` (`noindex`), hidden UTM/landing attribution, and `ambsTrack` events | Enables clean GA4/CRM organic lead attribution | **High** | 2 hrs | **Completed & Verified** |
| 8 | Missing `WebPage` / `ProfessionalService` schema & `llms.txt` | Site-wide | Only `Organization`, `WebSite`, `Service`, `FAQPage`, `BreadcrumbList` present | Centralize schemas in `src/lib/schema.ts` and publish experimental `public/llms.txt` | Stronger entity clarity for Google & AI answer engines | **Medium** | 1.5 hrs | **Completed & Verified** |
| 9 | No automated SEO CI gate | `.github/workflows/ci.yml` | CI only checked 6 file paths, no link/meta/schema validation | Build `scripts/seo-audit.mjs`, wire into `ci.yml`, add weekly `seo-monitor.yml` | Prevents SEO regressions before merge | **Medium** | 2 hrs | **Completed & Verified** |
| 10 | Missing analytics & Search Console verification | External accounts | No GA4/GTM/Clarity IDs configured (zero-cookie mode active) | Configure env vars (`PUBLIC_GA4_ID` / `PUBLIC_GTM_ID` / `PUBLIC_CLARITY_ID`) & verify GSC/Bing | Unlocks organic traffic, CTR, and Core Web Vitals field data | **High** | 30 min | **Pending external configuration** |
| 11 | Sample case studies still present | `/case-studies/*` | 5 illustrative case studies marked `isSample: true` | Replace with verified, client-approved stories (anonymized where NDA-bound) | Builds real E-E-A-T trust with enterprise & state buyers | **High** | Ongoing | **Requires business information** |
| 12 | No Gzip compression directive in `.htaccess` | Apache config | Relied on host defaults | Add explicit `mod_deflate` rules in `public/.htaccess` | Faster transfer size & LCP | **Low** | 15 min | **Implemented in repo** (pending deploy) |

---

## Verified Technical Strengths Already Present
- **100% Static Pre-rendered HTML:** Zero client-side JS dependency for core content; search & AI crawlers receive complete semantic HTML on first byte.
- **Clean HTTP Status Codes:** Live checks confirmed `200` on `/`, `/robots.txt`, `/sitemap-index.xml`, and genuine `404` on nonexistent URLs.
- **Accessibility (WCAG 2.2 AA / Section 508):** Skip link, landmarks, single `<h1>` per page, keyboard-accessible mega-menus, `prefers-reduced-motion`, and per-field form error highlighting.
- **Security Headers:** HSTS, CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP, CORP verified live.
