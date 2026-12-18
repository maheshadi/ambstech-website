# AMBSTech Website (`ambstech.com`)

Rebuilt with **Astro 5 + Tailwind CSS v4 + MDX** for maximum performance, accessibility (WCAG 2.2 AA), SEO, and easy content publishing.

## Quick Start

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to ./dist
npm run preview  # preview production build locally
```

## Project Structure

- `src/data/` — Central site config (`site.ts`), 7 services (`services.ts`), 3 industries (`industries.ts`), case studies (`cases.ts`), and legal text (`legal.ts`).
- `src/content/insights/` — MDX blog articles & playbooks (automatically indexed on `/insights`, homepage, and `/insights/rss.xml`).
- `src/components/` — Reusable Header (mega-menu + mobile drawer), Footer, BrandMark (SVG), PageHero, CaseCard, FaqAccordion, CtaBand.
- `src/pages/` — All routes, including dynamic `/services/[slug]`, `/case-studies/[slug]`, and `/insights/[...slug]`.
- `public/images/` — Logo and animated SVG topic scenes.

## Adding a New Insights Article

Create a new `.mdx` file in `src/content/insights/my-article-slug.mdx`:

```mdx
---
title: "Your Article Title"
description: "Short SEO summary shown in cards and search results."
publishedAt: 2026-12-20
category: "Data & AI" # Cloud | Data & AI | Cybersecurity | DevOps | Salesforce | IT Strategy
author: "Your Name"
authorRole: "Principal Architect"
readTime: "5 min read"
featured: false
tags: ["AI", "Cloud"]
relatedServices: ["data-ai", "cloud"]
---

Write your article in Markdown / MDX here.
```

## Before Production Launch

1. **Connect Contact Form**: Copy `.env.example` to `.env` and set `PUBLIC_FORM_ENDPOINT` (Formspree, HubSpot, Web3Forms, etc.). Optionally set `PUBLIC_BOOKING_URL` (Calendly / Cal.com).
2. **Office Address**: Update `addressLines` in `src/data/site.ts`.
3. **Real Case Studies**: Replace the illustrative case studies in `src/data/cases.ts` with client-approved stories.
4. **Open Graph Image**: Replace `public/images/logo.png` in `BaseLayout.astro` (`ogImageUrl`) with a dedicated `1200×630` PNG social card (`public/images/og-default.png`).
5. **CI/CD (GitHub Actions → InMotion Hosting `dev.ambstech.com`)**:
   - `.github/workflows/ci.yml` — Runs on every push and PR to `main` to install dependencies, build the Astro site, and verify critical outputs (`index.html`, `sitemap-index.xml`, `insights/rss.xml`, `404.html`).
   - `.github/workflows/deploy-inmotion.yml` — Builds `dist/` (including Apache `.htaccess`) and deploys to **InMotion Hosting via FTPS** (`SamKirkland/FTP-Deploy-Action@v4.3.5`), matching the TalentPulse deployment pattern.
   - Add these **Repository Secrets** in **Repo Settings → Secrets and variables → Actions → Secrets**:
     - `INMOTION_FTP_SERVER`
     - `INMOTION_FTP_USERNAME`
     - `INMOTION_FTP_PASSWORD`
     - `INMOTION_SERVER_DIR` *(optional, defaults to `/dev.ambstech.com/` — match your subdomain's Document Root in cPanel)*
   - Set `PUBLIC_FORM_ENDPOINT` and `PUBLIC_BOOKING_URL` under **Repo Settings → Secrets and variables → Actions → Variables** when ready.
