# Analytics, Attribution & Conversion Monitoring Setup

## Implemented Code (`src/components/Analytics.astro` + `src/pages/contact.astro`)
- **Zero-Cookie Default:** Analytics scripts do NOT load until you configure at least one ID in `.env` or GitHub Repository Variables (`PUBLIC_GA4_ID`, `PUBLIC_GTM_ID`, or `PUBLIC_CLARITY_ID`). Update `src/data/legal.ts` and add a consent banner if enabling cookies for EEA/UK traffic.
- **No PII Sent to Analytics:** `window.ambsTrack(eventName, params)` sends only non-PII categorical properties (`org_type`, `service`, `location`). Names, emails, phones, and messages are NEVER sent to GA4/GTM/Clarity.
- **Tracked Events Built In:**
  - `consultation_request` (on `/contact/` valid submission)
  - `generate_lead` (on `/contact/thank-you/` confirmation load)
  - `phone_click` (any `tel:` click)
  - `email_click` (any `mailto:` click)
- **First-Touch Attribution:** Captures `utm_source`, `utm_medium`, `utm_campaign`, `landing_page`, and `referrer_host` in `sessionStorage` and passes them silently into `/api/contact.php` (included in sales email + optional WorkHub webhook payload).

## External Configuration Steps (Pending Owner Action)
1. **Google Search Console:** Verify `ambstech.com` via DNS TXT record; submit `https://ambstech.com/sitemap-index.xml`.
2. **Bing Webmaster Tools:** Verify via GSC import or DNS; submit `https://ambstech.com/sitemap-index.xml`.
3. **Google Analytics 4 / GTM:** Create GA4 property for `ambstech.com`, mark `generate_lead` as a Key Event, and add `PUBLIC_GA4_ID` (or `PUBLIC_GTM_ID`) to GitHub Actions Variables.
4. **Microsoft Clarity (Optional, Free):** Create project and add `PUBLIC_CLARITY_ID`.

## Monthly SEO Dashboard Specification
Track monthly in Looker Studio (free, connected to GSC + GA4):
- Organic sessions & non-branded organic clicks (GSC)
- Search impressions, average position & CTR by top 20 landing pages
- Indexed page count vs. sitemap count
- Core Web Vitals p75 (LCP, INP, CLS from CrUX/GSC)
- `generate_lead` / `consultation_request` organic conversions & conversion rate
- AI search referral traffic (`chatgpt.com`, `perplexity.ai`, `copilot.microsoft.com`, `claude.ai`)
