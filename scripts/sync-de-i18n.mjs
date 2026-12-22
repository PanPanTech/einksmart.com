import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const base = 'https://www.einksmart.com';
const today = '2026-12-22';

const pairs = [
  { de: '/de/', en: '/en/', zh: '/zh-cn/' },
  { de: '/de/produkte.html', en: '/en/product.html', zh: '/zh-cn/product.html' },
  { de: '/de/e-paper-digital-signage.html', en: '/en/e-ink-digital-signage.html', zh: '/zh-cn/e-ink-digital-signage.html' },
  { de: '/de/kontakt.html', en: '/en/contact.html', zh: '/zh-cn/contact.html' },
  { de: '/de/datenschutz.html', en: '/en/privacy.html', zh: '/zh-cn/privacy.html' },
  { de: '/de/produkte/canvas-a2-28-5.html', en: '/en/products/canvas-a2-28-5.html', zh: '/zh-cn/products/canvas-a2-28-5.html' },
  { de: '/de/produkte/canvas-a1-40-5.html', en: '/en/products/canvas-a1-40-5.html', zh: '/zh-cn/products/canvas-a1-40-5.html' },
  { de: '/de/produkte/canvas-a3-20-2.html', en: '/en/products/canvas-a3-20-2.html', zh: '/zh-cn/products/canvas-a3-20-2.html' },
  { de: '/de/produkte/canvas-31-5.html', en: '/en/products/canvas-31-5.html', zh: '/zh-cn/products/canvas-31-5.html' },
  { de: '/de/produkte/e6-displaymodule.html', en: '/en/products/e6-panel-modules.html', zh: '/zh-cn/products/e6-panel-modules.html' },
  { de: '/de/blog/', en: '/en/blog/insights/', zh: '/zh-cn/blog/insights/' },
  { de: '/de/blog/grosse-e-ink-displays-vergleich.html', en: '/en/blog/insights/large-color-e-ink-display-buying-guide.html', zh: '' },
  { de: '/de/blog/alternativen-zu-samsung-the-frame.html', en: '/en/blog/insights/frame-tv-alternatives.html', zh: '' },
  { de: '/de/blog/farbige-e-ink-bilderrahmen-2026.html', en: '/en/blog/insights/best-color-e-ink-photo-frames-2026.html', zh: '' },
];

const toFile = (urlPath) => {
  const rel = urlPath.replace(/^\//, '');
  return resolve(root, rel.endsWith('/') ? rel + 'index.html' : rel);
};

let updatedHtml = 0;
for (const pair of pairs) {
  const deHref = base + pair.de;
  for (const targetPath of [pair.en, pair.zh].filter(Boolean)) {
    const file = toFile(targetPath);
    if (!existsSync(file)) continue;
    let html = readFileSync(file, 'utf8');
    let changed = false;

    if (!html.includes(`hreflang="de"`)) {
      const altTag = `<link rel="alternate" hreflang="de" href="${deHref}" />`;
      if (html.includes(`hreflang="en"`)) {
        html = html.replace(/(<link rel="alternate" hreflang="en"[^>]*\/>)/, `$1\n    ${altTag}`);
        changed = true;
      }
    }

    if (!html.includes(`href="${pair.de}">DE</a>`)) {
      html = html.replace(
        /(<div class="nav-actions">)(<a class="lang-link"[^>]*>[^<]+<\/a>)/,
        `$1<a class="lang-link" href="${pair.de}">DE</a>$2`
      );
      changed = true;
    }

    if (changed) {
      writeFileSync(file, html, 'utf8');
      updatedHtml++;
    }
  }
}

// Update sitemap.xml cleanly
const sitemapPath = resolve(root, 'sitemap.xml');
let sitemap = readFileSync(sitemapPath, 'utf8');

for (const pair of pairs) {
  const deUrl = base + pair.de;
  // Add hreflang="de" to existing en/zh entries if missing
  for (const existingPath of [pair.en, pair.zh].filter(Boolean)) {
    const loc = base + existingPath;
    const blockRe = new RegExp(`(<url>\\s*<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}<\\/loc>[\\s\\S]*?)(<\\/url>)`);
    sitemap = sitemap.replace(blockRe, (match, body, close) => {
      if (body.includes(`hreflang="de"`)) return match;
      return `${body}  <xhtml:link rel="alternate" hreflang="de" href="${deUrl}" />\n  ${close}`;
    });
  }

  // Append DE URL entry if absent
  if (!sitemap.includes(`<loc>${deUrl}</loc>`)) {
    const links = [
      `    <xhtml:link rel="alternate" hreflang="de" href="${deUrl}" />`,
      pair.en ? `    <xhtml:link rel="alternate" hreflang="en" href="${base + pair.en}" />` : '',
      pair.zh ? `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${base + pair.zh}" />` : '',
      pair.en ? `    <xhtml:link rel="alternate" hreflang="x-default" href="${base + pair.en}" />` : '',
    ]
      .filter(Boolean)
      .join('\n');
    const entry = `  <url>\n    <loc>${deUrl}</loc>\n    <lastmod>${today}</lastmod>\n${links}\n  </url>\n</urlset>`;
    sitemap = sitemap.replace(/<\/urlset>\s*$/, entry);
  }
}

writeFileSync(sitemapPath, sitemap, 'utf8');
console.log(`Synced hreflang & DE switcher on ${updatedHtml} en/zh pages, and updated sitemap.xml with ${pairs.length} /de/ URLs.`);
