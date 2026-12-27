# AI Search & Answer Engine Optimization (AEO / GEO)

## Target AI Search Platforms
Google AI Overviews / AI Mode, ChatGPT Search, Perplexity, Microsoft Copilot / Bing, Gemini, and Claude web search.

*Note: No site can guarantee AI citations or rankings; AEO maximizes machine readability, entity consistency, and factual extractability.*

## Implemented AEO Controls
1. **100% Static Pre-Rendered HTML:** Every service, industry, FAQ, and article renders complete semantic HTML with zero client-side hydration dependency, ensuring all search and AI retrieval crawlers can parse full content immediately.
2. **Consistent Entity Graph (`src/lib/schema.ts`):** Unified `@id` graph linking `Organization` (`AMBSTech LLC`), `ProfessionalService` (Katy / Houston / Dallas, TX), `WebSite`, `WebPage`, `Service`, `BlogPosting`, `FAQPage`, and `BreadcrumbList`.
3. **Answer-First Formatting:** Dedicated `/faq/` hub and all 5 new draft articles open with a bold **Direct answer** paragraph followed by structured comparison tables and numbered implementation blueprints.
4. **Experimental `public/llms.txt`:** Published a clean Markdown summary at `https://ambstech.com/llms.txt` documenting AMBSTech's verified services, industries, locations, and canonical URLs. Its experimental status is explicitly noted.
5. **Crawler Policy Separation (`public/robots.txt`):** Currently allows all standard search and AI search crawlers (`Allow: /`) so AMBSTech remains discoverable across Google, Bing, ChatGPT Search, and Perplexity. If AMBSTech later wishes to block model-training crawlers (e.g., `GPTBot`, `CCBot`) while keeping search retrieval bots (`OAI-SearchBot`, `PerplexityBot`, `Googlebot`, `Bingbot`) allowed, explicit user-agent rules can be added to `public/robots.txt` without affecting search indexing.
