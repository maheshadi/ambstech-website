# Technical SEO Implementation (`ambstech.com`)

## Centralized SEO & Metadata Framework
- **`src/components/SeoHead.astro`** — Single source of truth for `<title>`, `<meta name="description">`, normalized trailing-slash absolute `<link rel="canonical">`, `robots` directives (`index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` or `noindex, nofollow`), full Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:image:width/height/alt`, `og:locale`, `article:published_time`, `article:modified_time`), full Twitter/X cards (`twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`), RSS discovery, and JSON-LD script tags.
- **`src/lib/schema.ts`** — Typed Schema.org JSON-LD builders: `organizationSchema`, `professionalServiceSchema`, `websiteSchema`, `webPageSchema`, `breadcrumbSchema`, `serviceSchema`, `faqSchema`, and `articleSchema` (`BlogPosting`). Every indexable page automatically receives `WebPage` JSON-LD plus page-specific schemas.
- **`public/images/og-default.png`** — Branded `1200×630` PNG social card generated via `scripts/generate-og.mjs` (`sharp`), replacing the previous `200×197` square logo.

## Crawlability, Host Canonicalization & Staging Protection (`public/.htaccess`)
- **Canonical Host + HTTPS:** Forces `https://www.ambstech.com/*` → `301` → `https://ambstech.com/*` and `http://*` → `301` → `https://*`.
- **Staging Protection:** Sets `X-Robots-Tag: noindex, nofollow` whenever `Host` matches `dev.ambstech.com` so staging can never be accidentally indexed.
- **301 Redirects:** Permanent redirects for `/about-us`, `/contact-us`, `/frequently-asked-questions`, `/blog`, and `/industries/government`.
- **Compression & Caching:** Explicit `mod_deflate` Gzip compression + `mod_expires` long-lived static asset caching + `0s` HTML caching.
- **Sitemap & Robots:** `@astrojs/sitemap` automatically generates `sitemap-index.xml` and `sitemap-0.xml`, excluding `/404.html` and `/contact/thank-you/`. `public/robots.txt` allows crawling and points to `https://ambstech.com/sitemap-index.xml`.

## Performance & Core Web Vitals Architecture
- **Zero-JS-by-default static HTML** (Astro 7.5.2) — minimal client JavaScript (~3 KB for nav/forms/reveal).
- **LCP optimization:** Hero asset uses `fetchpriority="high"`; below-the-fold images use `loading="lazy" decoding="async"`.
- **Fonts:** Preconnect to `fonts.googleapis.com` & `fonts.gstatic.com` with `display=swap`.
- **Field Measurement Note:** Real-user Core Web Vitals (CrUX p75 LCP <= 2.5s, INP <= 200ms, CLS <= 0.1) require Google Search Console + PageSpeed Insights after sufficient production traffic accumulates.
