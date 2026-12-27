# Content Strategy & Insights Engine

## Editorial Philosophy
Write directly for **CIOs, CTOs, IT Directors, Salesforce platform owners, and state-government procurement/IT leaders** in clear, natural American English. Every piece leads with a direct answer, includes concrete architecture or governance tables, links contextually to relevant AMBSTech service pages, and avoids fabricated metrics or generic filler.

## Insights Engine Capabilities (Implemented in Astro)
- **Content Collection (`src/content.config.ts`):** Type-safe MDX with Zod validation for `title`, `seoTitle`, `description`, `seoDescription`, `publishedAt`, `updatedAt`, `category`, `author`, `authorRole`, `readTime`, `featured`, `draft`, `tags`, and `relatedServices`.
- **Draft & Approval Workflow:** Setting `draft: true` keeps complete article drafts validated in source control while excluding them from `/insights/`, homepage, `/insights/rss.xml`, and `sitemap-index.xml` until approved and switched to `draft: false`.
- **On-Page Features (`src/pages/insights/[...slug].astro`):** Sticky Table of Contents (`##` headings), Related Services sidebar, Related Articles (3-card strip), LinkedIn/X social sharing, `BlogPosting` JSON-LD, publication & update dates, and consultation CTA.

## Five Complete Draft Articles Ready for Review (`draft: true`)
1. `src/content/insights/salesforce-implementation-cost-guide.mdx` — *How Much Does a Salesforce Implementation Cost in 2026?*
2. `src/content/insights/agentforce-vs-custom-ai-agents.mdx` — *Salesforce Agentforce vs. Custom AI Agents*
3. `src/content/insights/integrating-salesforce-with-oracle-erp.mdx` — *Integrating Salesforce With Oracle & Legacy ERPs*
4. `src/content/insights/agentforce-implementation-timeline-blueprint.mdx` — *How Long Does an Agentforce Implementation Take?*
5. `src/content/insights/us-led-hybrid-offshore-delivery-model.mdx` — *US-Led Hybrid vs. Pure Offshore IT Delivery*
