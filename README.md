# AMBSTech Website (`ambstech.com`)

Modern, high-performance static website for **AMBSTech** — an IT consulting, cloud, data & AI, cybersecurity, DevOps, Salesforce, and State & Local Government (Public Sector) solutions firm.

- **Staging / Dev:** https://dev.ambstech.com
- **Production:** https://ambstech.com
- **Repository:** https://github.com/maheshadi/ambstech-website

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Astro 5](https://astro.build/) (`output: 'static'`) | Zero-JS-by-default static site generation (28 pages + RSS + sitemap) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) | Design tokens, responsive grids, utility-first styling |
| **Content Engine** | `@astrojs/mdx` + Astro Content Collections | Type-safe Markdown/MDX Insights blog with Zod frontmatter validation |
| **SEO & Syndication** | `@astrojs/sitemap`, `@astrojs/rss`, JSON-LD | Auto-generated `sitemap-index.xml`, `/insights/rss.xml`, and structured data (`Organization`, `WebSite`, `Service`, `FAQPage`, `Article`, `ContactPage`, `BreadcrumbList`) |
| **Language** | TypeScript (strict) | Typed data modules (`src/data/*.ts`) and component props |
| **Web Server Config** | Apache `.htaccess` (`public/.htaccess`) | HTTPS enforcement, custom `404.html`, asset caching, and security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) |
| **CI/CD** | GitHub Actions (`ci.yml`, `deploy-inmotion.yml`) | Automated build verification on PR/push and FTPS deployment to InMotion Hosting |

---

## Prerequisites

- **Node.js** `>= 20.x` (tested on Node 22 & Node 24)
- **npm** `>= 10.x`
- **Git** (and optionally [GitHub CLI `gh`](https://cli.github.com/) for releases)

---

## Quick Start

```powershell
# 1. Clone the repository
git clone https://github.com/maheshadi/ambstech-website.git
cd ambstech-website

# 2. Install dependencies
npm install

# 3. (Optional) Configure local environment variables
Copy-Item .env.example .env

# 4. Start local dev server (http://localhost:4321)
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start local Astro dev server with HMR at `http://localhost:4321` |
| `npm run build` | Build production static site into `./dist` |
| `npm run preview` | Preview the production `./dist` build locally |

> **Windows tip:** If running in a restricted environment where Astro telemetry cannot write to `AppData`, prefix commands with `$env:ASTRO_TELEMETRY_DISABLED='1'`.

---

## Environment Variables

Copy `.env.example` to `.env` for local development, or configure them under **GitHub → Settings → Secrets and variables → Actions → Variables** for CI/CD builds:

| Variable | Required | Description |
| :--- | :--- | :--- |
| `PUBLIC_FORM_ENDPOINT` | Optional | Form handler URL (Formspree, HubSpot, Web3Forms, etc.). If unset, the contact form safely informs visitors that nothing was sent and provides direct email/phone links. |
| `PUBLIC_BOOKING_URL` | Optional | Direct calendar booking URL (Calendly, Cal.com, HubSpot Meetings). When set, displays a *"Book directly on calendar"* button on `/contact`. |

---

## Project Structure

```text
ambstech-web/
├── .github/
│   └── workflows/
│       ├── ci.yml                  # Build & output verification on PRs and pushes to main
│       └── deploy-inmotion.yml     # Build & FTPS deploy dist/ to InMotion (dev.ambstech.com)
├── public/
│   ├── .htaccess                   # Apache HTTPS redirect, 404, caching, and security headers
│   ├── robots.txt                  # Crawler rules + sitemap pointer
│   └── images/
│       ├── logo.png                # Brand icon / favicon
│       └── scenes/*.svg            # Animated topic illustrations (20 SVGs)
├── src/
│   ├── components/
│   │   ├── BrandMark.astro         # Crisp SVG geometric logo (dark & light variants)
│   │   ├── CaseCard.astro          # Reusable case study card
│   │   ├── CtaBand.astro           # Reusable dark-gradient CTA band
│   │   ├── FaqAccordion.astro      # Accessible <details> FAQ accordion
│   │   ├── Footer.astro            # Multi-column footer + legal/RSS/sitemap links
│   │   ├── Header.astro            # Sticky nav, accessible mega-menus, and mobile drawer
│   │   ├── Icon.astro              # Stroke SVG icon system
│   │   └── PageHero.astro          # Reusable inner-page hero with breadcrumbs
│   ├── content/
│   │   └── insights/*.mdx          # Blog / Insights articles (MDX Content Collection)
│   ├── data/
│   │   ├── cases.ts                # Case studies & metrics
│   │   ├── industries.ts           # Industries (Public Sector, Healthcare, Finance, Retail) + NAICS codes
│   │   ├── legal.ts                # Terms of Use & Privacy Policy content
│   │   ├── services.ts             # 7 IT practice areas, offerings, tech chips, FAQs
│   │   └── site.ts                 # Site metadata, contact info, platforms marquee, stats, JSON-LD helpers
│   ├── layouts/
│   │   └── BaseLayout.astro        # HTML shell, SEO/OG meta, fonts, JSON-LD, scroll-reveal & count-up
│   ├── pages/
│   │   ├── index.astro             # Homepage (Hero, AI Assessment, Proof Band, Public Sector, Latest Insights)
│   │   ├── public-sector.astro     # State & Local Government practice + Government Contracting / NAICS
│   │   ├── services/               # /services and /services/[slug] (7 pages)
│   │   ├── industries/             # /industries
│   │   ├── case-studies/           # /case-studies (filterable) and /case-studies/[slug] (4 pages)
│   │   ├── insights/               # /insights (filterable), /insights/[...slug], and /insights/rss.xml
│   │   ├── about.astro             # Company story, stats, values, platforms
│   │   ├── careers.astro           # Culture, benefits, hiring process, talent network
│   │   ├── contact.astro           # Validated form (supports ?type=public-sector pre-selection) + FAQs
│   │   ├── privacy.astro           # Privacy Policy with sticky TOC
│   │   ├── terms.astro             # Terms of Use with sticky TOC
│   │   └── 404.astro               # Custom 404 page (noindex)
│   ├── styles/
│   │   └── global.css              # Tailwind v4 @theme tokens, gradients, marquee, prose styles
│   └── content.config.ts           # Zod schema for the insights Content Collection
├── .env.example
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

---

## Content Management Guide

### Editing Company Info, Services, Industries, or Legal Text
- **Contact info, phone, address, platforms, stats:** `src/data/site.ts`
- **Services (7 practices):** `src/data/services.ts`
- **Industries & NAICS codes:** `src/data/industries.ts`
- **Case studies:** `src/data/cases.ts`
- **Privacy Policy & Terms of Use:** `src/data/legal.ts`

### Adding a New Insights Article
Create a new `.mdx` file in `src/content/insights/<slug>.mdx`. It will automatically appear on `/insights`, the homepage (latest 3), `/insights/rss.xml`, and `sitemap-index.xml`.

```mdx
---
title: "Your Article Title"
description: "Concise 1–2 sentence summary for cards and SEO meta description."
publishedAt: 2026-12-20
category: "Public Sector" # Public Sector | Cloud | Data & AI | Cybersecurity | DevOps | Salesforce | IT Strategy
author: "AMBSTech Engineering"
authorRole: "Principal Consulting Team"
readTime: "6 min read"
featured: false
tags: ["Public Sector", "Cloud", "Security"]
relatedServices: ["cloud", "cybersecurity"] # slugs from src/data/services.ts
---

Write your article content in Markdown or MDX here. `##` headings automatically populate the sticky **In this article** Table of Contents.
```

---

## Built-In Standards

- **Accessibility (WCAG 2.2 AA / Section 508 target):** Skip-to-content link, semantic landmarks, single `<h1>` per page, keyboard-accessible disclosure mega-menus (Esc, ArrowDown, outside-click), mobile dialog drawer, accessible form validation, and `prefers-reduced-motion` support.
- **SEO:** Canonical URLs, unique titles/descriptions, Open Graph + Twitter cards, XML sitemap (`sitemap-index.xml`), RSS feed (`/insights/rss.xml`), and JSON-LD structured data.
- **Privacy:** Zero analytics or tracking cookies by default (no cookie banner required unless analytics/embeds are added later).

---

## CI/CD & Deployment (InMotion Hosting)

### Automated Deployment via GitHub Actions
Two workflows live in `.github/workflows/`:

1. **`ci.yml`** — Runs on every push and pull request to `main` to install dependencies, build Astro, and verify critical outputs (`index.html`, `sitemap-index.xml`, `insights/rss.xml`, `404.html`).
2. **`deploy-inmotion.yml`** — Builds `dist/` (including `dist/.htaccess`) and syncs it via **FTPS** (`SamKirkland/FTP-Deploy-Action@v4.3.5`) to InMotion Hosting on every push to `main` or manual `workflow_dispatch`.

To activate automatic FTPS deploys, add these **Repository Secrets** under **GitHub → Settings → Secrets and variables → Actions → Secrets**:

| Secret | Description |
| :--- | :--- |
| `INMOTION_FTP_SERVER` | FTPS hostname (e.g. `ftp.ambstech.com` or your InMotion server host) |
| `INMOTION_FTP_USERNAME` | Dedicated cPanel FTPS account username |
| `INMOTION_FTP_PASSWORD` | Dedicated cPanel FTPS account password |
| `INMOTION_SERVER_DIR` | *(Optional)* Target remote directory — defaults to `/dev.ambstech.com/` (use `/` if the FTP account is already rooted inside `dev.ambstech.com`) |

### Manual Deployment via InMotion cPanel File Manager
If deploying manually without FTPS secrets:

1. Run `npm run build`.
2. Zip the contents of `dist/` with POSIX forward-slash (`/`) paths (ensuring `.htaccess` is included at the zip root).
3. Upload and extract into your subdomain's Document Root (e.g. `/home/<cpanel_user>/dev.ambstech.com`), then delete the uploaded `.zip`.
4. Purge cache in cPanel **Cache Manager** so updated pages serve immediately.

---

## Pre-Production Launch Checklist

- [ ] Set `PUBLIC_FORM_ENDPOINT` (Formspree / HubSpot / Web3Forms) and test a live submission on `/contact`.
- [ ] Update `addressLines` in `src/data/site.ts` with the verified office street address.
- [ ] Replace sample case studies (`isSample: true`) in `src/data/cases.ts` with client-approved stories.
- [ ] Add a `1200×630` PNG social card at `public/images/og-default.png` and point `ogImageUrl` in `src/layouts/BaseLayout.astro` to it.
- [ ] Have legal counsel review `src/data/legal.ts` (governing law, legal entity name, retention periods).
- [ ] Add `INMOTION_FTP_*` GitHub Secrets to enable hands-free CI/CD deploys.
