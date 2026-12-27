#!/usr/bin/env node
/**
 * AMBSTech Automated Technical SEO Audit & CI Gate
 * Zero-dependency Node ESM script that validates every built page in ./dist.
 *
 * Usage:
 *   node scripts/seo-audit.mjs
 *   node scripts/seo-audit.mjs --json docs/seo/seo-audit-latest.json
 */
import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_ORIGIN = 'https://ambstech.com';
const ALLOWED_NOINDEX = new Set(['/404.html', '/contact/thank-you/']);

const args = process.argv.slice(2);
const jsonOutIdx = args.indexOf('--json');
const jsonOutPath = jsonOutIdx >= 0 ? args[jsonOutIdx + 1] : null;

if (!fs.existsSync(DIST_DIR)) {
  console.error('ERROR: dist/ directory not found. Run `npm run build` first.');
  process.exit(1);
}

function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkHtml(full));
    else if (entry.name.endsWith('.html') && !/^google[a-f0-9]+\.html$/i.test(entry.name)) results.push(full);
  }
  return results;
}

function fileToRoute(filePath) {
  let rel = '/' + path.relative(DIST_DIR, filePath).replace(/\\/g, '/');
  if (rel.endsWith('/index.html')) rel = rel.slice(0, -'index.html'.length);
  return rel;
}

function routeExistsInDist(hrefPath) {
  const clean = hrefPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  const stripped = clean.replace(/^\/+/, '');
  const candidates = [
    path.join(DIST_DIR, stripped),
    path.join(DIST_DIR, stripped, 'index.html'),
    path.join(DIST_DIR, `${stripped}.html`),
  ];
  return candidates.some((c) => fs.existsSync(c));
}

const htmlFiles = walkHtml(DIST_DIR).sort();
const errors = [];
const warnings = [];
const pageSummaries = [];
const titleMap = new Map();
const descMap = new Map();
const inboundLinks = new Map();

for (const f of htmlFiles) {
  inboundLinks.set(fileToRoute(f), 0);
}

for (const file of htmlFiles) {
  const route = fileToRoute(file);
  const html = fs.readFileSync(file, 'utf8');
  const isNoindexAllowed = ALLOWED_NOINDEX.has(route);

  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1]?.trim() || '';
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1]?.trim() || '';
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1]?.trim() || '';
  const hasNoindex = /<meta\s+name="robots"\s+content="[^"]*noindex/i.test(html);
  const ogTitle = /<meta\s+property="og:title"\s+content="[^"]+"/i.test(html);
  const ogDesc = /<meta\s+property="og:description"\s+content="[^"]+"/i.test(html);
  const ogImage = (html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i) || [])[1] || '';
  const twitterCard = /<meta\s+name="twitter:card"\s+content="[^"]+"/i.test(html);
  const twitterTitle = /<meta\s+name="twitter:title"\s+content="[^"]+"/i.test(html);
  const twitterImage = /<meta\s+name="twitter:image"\s+content="[^"]+"/i.test(html);
  const h1Matches = html.match(/<h1[\s>]/gi) || [];

  // Title checks
  if (!title) errors.push({ rule: 'missing-title', route, detail: 'Missing <title> tag' });
  else {
    if (title.length > 70) warnings.push({ rule: 'long-title', route, detail: `Title is ${title.length} chars (>70): ${title}` });
    if (!isNoindexAllowed) {
      if (titleMap.has(title)) errors.push({ rule: 'duplicate-title', route, detail: `Duplicate title also on ${titleMap.get(title)}` });
      else titleMap.set(title, route);
    }
  }

  // Description checks
  if (!desc) errors.push({ rule: 'missing-description', route, detail: 'Missing meta description' });
  else {
    if (desc.length > 170) warnings.push({ rule: 'long-description', route, detail: `Description is ${desc.length} chars (>170)` });
    if (!isNoindexAllowed) {
      if (descMap.has(desc)) errors.push({ rule: 'duplicate-description', route, detail: `Duplicate description also on ${descMap.get(desc)}` });
      else descMap.set(desc, route);
    }
  }

  // Canonical checks
  if (!canonical) errors.push({ rule: 'missing-canonical', route, detail: 'Missing canonical link' });
  else if (!canonical.startsWith(`${SITE_ORIGIN}/`)) {
    errors.push({ rule: 'invalid-canonical', route, detail: `Canonical does not use ${SITE_ORIGIN}: ${canonical}` });
  }

  // Noindex checks
  if (hasNoindex && !isNoindexAllowed) {
    errors.push({ rule: 'accidental-noindex', route, detail: 'Unexpected noindex directive on indexable page' });
  }

  // H1 check
  if (h1Matches.length !== 1) {
    errors.push({ rule: 'h1-count', route, detail: `Expected 1 <h1>, found ${h1Matches.length}` });
  }

  // Open Graph & Twitter checks
  if (!ogTitle || !ogDesc || !ogImage) {
    errors.push({ rule: 'missing-og', route, detail: 'Missing required Open Graph metadata (og:title, og:description, og:image)' });
  }
  if (ogImage.endsWith('.svg')) {
    errors.push({ rule: 'svg-og-image', route, detail: `og:image uses SVG (${ogImage}), unsupported by LinkedIn/X/Slack` });
  }
  if (!twitterCard || !twitterTitle || !twitterImage) {
    warnings.push({ rule: 'incomplete-twitter', route, detail: 'Missing twitter:title or twitter:image metadata' });
  }

  // JSON-LD validation
  const ldRegex = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let ldCount = 0;
  let ldMatch;
  while ((ldMatch = ldRegex.exec(html)) !== null) {
    ldCount++;
    try {
      const parsed = JSON.parse(ldMatch[1]);
      if (!parsed['@context'] || !parsed['@type']) {
        errors.push({ rule: 'invalid-jsonld', route, detail: 'JSON-LD missing @context or @type' });
      }
    } catch (err) {
      errors.push({ rule: 'malformed-jsonld', route, detail: `Invalid JSON-LD: ${err.message}` });
    }
  }
  if (!isNoindexAllowed && ldCount === 0) {
    warnings.push({ rule: 'missing-jsonld', route, detail: 'No JSON-LD structured data found' });
  }

  // Image alt attribute check
  const imgRegex = /<img\b[^>]*>/gi;
  let imgMatch;
  while ((imgMatch = imgRegex.exec(html)) !== null) {
    if (!/\balt\s*=\s*"[^"]*"/i.test(imgMatch[0])) {
      errors.push({ rule: 'missing-img-alt', route, detail: `<img> missing alt attribute: ${imgMatch[0].slice(0, 80)}` });
    }
  }

  // Internal link check & inbound tracking
  const linkRegex = /<a\b[^>]*\bhref="(\/[^"]*)"/gi;
  let linkMatch;
  while ((linkMatch = linkRegex.exec(html)) !== null) {
    const rawHref = linkMatch[1];
    if (rawHref.startsWith('//')) continue;
    const targetPath = rawHref.split('#')[0].split('?')[0];
    if (!routeExistsInDist(targetPath)) {
      errors.push({ rule: 'broken-internal-link', route, detail: `Broken internal link: ${rawHref}` });
    } else {
      const normalized = targetPath === '/' ? '/' : targetPath.endsWith('/') ? targetPath : `${targetPath}/`;
      if (inboundLinks.has(normalized) && normalized !== route) {
        inboundLinks.set(normalized, (inboundLinks.get(normalized) || 0) + 1);
      }
    }
  }

  // Word count check (main content)
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
  const bodyHtml = mainMatch ? mainMatch[1] : html;
  const plainText = bodyHtml
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const wordCount = plainText ? plainText.split(' ').length : 0;
  if (!isNoindexAllowed && wordCount < 200) {
    warnings.push({ rule: 'thin-content', route, detail: `Main content has ${wordCount} words (<200)` });
  }

  pageSummaries.push({
    route,
    titleLength: title.length,
    descriptionLength: desc.length,
    h1Count: h1Matches.length,
    jsonLdCount: ldCount,
    wordCount,
    hasNoindex,
  });
}

// Orphan page check
for (const [route, count] of inboundLinks.entries()) {
  if (route === '/' || ALLOWED_NOINDEX.has(route)) continue;
  if (count === 0) {
    warnings.push({ rule: 'orphan-page', route, detail: 'Page has 0 inbound internal links' });
  }
}

// Sitemap & robots checks
const robotsPath = path.join(DIST_DIR, 'robots.txt');
if (!fs.existsSync(robotsPath)) {
  errors.push({ rule: 'missing-robots', route: '/robots.txt', detail: 'Missing dist/robots.txt' });
}
const sitemapIdxPath = path.join(DIST_DIR, 'sitemap-index.xml');
const sitemap0Path = path.join(DIST_DIR, 'sitemap-0.xml');
if (!fs.existsSync(sitemapIdxPath) || !fs.existsSync(sitemap0Path)) {
  errors.push({ rule: 'missing-sitemap', route: '/sitemap-index.xml', detail: 'Missing sitemap-index.xml or sitemap-0.xml' });
} else {
  const sm = fs.readFileSync(sitemap0Path, 'utf8');
  if (sm.includes('/404')) {
    errors.push({ rule: '404-in-sitemap', route: '/sitemap-0.xml', detail: '404 page should not be in sitemap' });
  }
  if (sm.includes('/contact/thank-you')) {
    errors.push({ rule: 'noindex-in-sitemap', route: '/sitemap-0.xml', detail: 'Thank-you noindex page should not be in sitemap' });
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  pagesAudited: htmlFiles.length,
  errorCount: errors.length,
  warningCount: warnings.length,
  status: errors.length === 0 ? 'PASS' : 'FAIL',
  errors,
  warnings,
  pages: pageSummaries,
};

if (jsonOutPath) {
  const absOut = path.resolve(process.cwd(), jsonOutPath);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  fs.writeFileSync(absOut, JSON.stringify(report, null, 2));
}

console.log(`SEO Audit Complete: ${report.pagesAudited} pages | ${report.errorCount} errors | ${report.warningCount} warnings | Status: ${report.status}`);
if (errors.length > 0) {
  console.log('\nERRORS:');
  for (const e of errors) console.log(`  [${e.rule}] ${e.route} — ${e.detail}`);
}
if (warnings.length > 0) {
  console.log('\nWARNINGS:');
  for (const w of warnings) console.log(`  [${w.rule}] ${w.route} — ${w.detail}`);
}

process.exit(errors.length === 0 ? 0 : 1);
