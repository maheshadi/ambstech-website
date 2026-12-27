# SEO-Friendly Website Architecture (`ambstech.com`)

## Guiding Principles
1. **Preserve Existing Ranking & Live URLs:** Keep `/services/*`, `/public-sector/`, `/industries/*`, `/case-studies/*`, `/insights/*`, `/about/`, `/careers/`, `/contact/` intact so zero link equity is lost.
2. **Avoid Cannibalization & Doorway Pages:** Consolidate closely overlapping intents (e.g., Houston/Katy/Dallas under one authoritative `/locations/texas/` page instead of 3 thin duplicate city pages; keep Salesforce multi-cloud anchored at `/services/salesforce/` until dedicated sub-pages have 1,000+ words of unique case proof).
3. **Clean 301 Redirects:** Map common alternate slugs (`/about-us` → `/about/`, `/contact-us` → `/contact/`, `/blog` → `/insights/`, `/frequently-asked-questions` → `/faq/`, `/industries/government` → `/public-sector/`) in `public/.htaccess`.

---

## Current Live & Implemented URL Tree (35 Pages)

```text
/                                   # Homepage (Organization + ProfessionalService + WebSite)
├── /services/                      # 7-practice Services Hub
│   ├── /services/data-ai/          # Data, Analytics, GenAI & AI Agents
│   ├── /services/cloud/            # Cloud Consulting, GovCloud, Modernization & FinOps
│   ├── /services/cybersecurity/    # Security, IAM, Compliance & 24/7 MDR
│   ├── /services/devops/           # DevOps, IaC, Kubernetes & DevSecOps
│   ├── /services/salesforce/       # Full 18-product Salesforce Suite + Agentforce + MuleSoft
│   ├── /services/managed-it/       # 24/7 Managed IT & Dedicated Engineering Pods
│   └── /services/it-strategy/      # IT Strategy, Architecture & Fractional CIO
├── /public-sector/                 # Flagship State & Local Government + NAICS/RFP Teaming
├── /industries/                    # Industries Overview
│   ├── /industries/healthcare/     # Healthcare & Life Sciences
│   ├── /industries/financial-services/ # Banking & Financial Services
│   └── /industries/retail/         # Retail & Consumer
├── /locations/texas/               # Local SEO Hub (Houston, Katy, Dallas & Statewide Texas)
├── /case-studies/                  # Filterable Case Studies Hub (+ 5 detail pages)
├── /insights/                      # MDX Blog & Playbooks (+ RSS feed + draft workflow)
├── /faq/                           # AEO Answer Hub (FAQPage JSON-LD)
├── /about/                         # Company Story, Values & Platforms
├── /careers/                       # Culture, Benefits & Talent Network
├── /contact/                       # Validated Form + UTM Attribution + /api/contact.php
│   └── /contact/thank-you/         # Conversion Confirmation (noindex, excluded from sitemap)
├── /privacy/ & /terms/             # Legal Pages
├── /404.html                       # Custom 404 (noindex, excluded from sitemap)
├── /sitemap-index.xml              # Auto-generated XML Sitemap
├── /robots.txt                     # Search Crawler Policy
└── /llms.txt                       # Experimental AI Search Discovery Summary
```

## Phase 2 Expansion Candidates (Build Only When Unique Case Proof Is Ready)
- `/services/agentforce-consulting/` (split out once 2+ Agentforce client stories exist)
- `/services/custom-software-development/` (if custom product engineering becomes a standalone lead line)
- `/services/it-staffing/` (dedicated US + India staffing & augmentation landing page)
