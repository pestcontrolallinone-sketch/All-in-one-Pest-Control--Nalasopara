import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');
const ssrBundlePath = path.resolve(rootDir, '.ssr-temp/entry-server.js');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeAttr(value: string): string {
  return escapeHtml(value).replace(/"/g, '&quot;');
}

function replaceOrInsertHeadTag(
  html: string,
  pattern: RegExp,
  replacement: string
): string {
  if (pattern.test(html)) {
    return html.replace(pattern, () => replacement);
  }
  return html.replace('</head>', () => `  ${replacement}\n  </head>`);
}

function buildRenderedHtml(
  templateHtml: string,
  domain: string,
  routeUrl: string,
  renderRoute: (url: string) => { html: string; seo: any }
): string {
  const { html: appHtml, seo } = renderRoute(routeUrl);
  const canonicalFull = `${domain}${seo.canonical}`;
  const safeJsonLd = JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c');
  const icbmValue = seo.geoPosition.replace(';', ', ');

  let pageHtml = templateHtml;

  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeAttr(seo.description)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="robots"[\s\S]*?\/>/i,
    `<meta name="robots" content="${escapeAttr(seo.robots)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="geo\.placename"[\s\S]*?\/>/i,
    `<meta name="geo.placename" content="${escapeAttr(seo.geoPlacename)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="geo\.position"[\s\S]*?\/>/i,
    `<meta name="geo.position" content="${escapeAttr(seo.geoPosition)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="ICBM"[\s\S]*?\/>/i,
    `<meta name="ICBM" content="${escapeAttr(icbmValue)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${escapeAttr(canonicalFull)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:type"[\s\S]*?\/>/i,
    `<meta property="og:type" content="${escapeAttr(seo.ogType)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${escapeAttr(canonicalFull)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeAttr(seo.title)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeAttr(seo.description)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeAttr(seo.ogImageUrl)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/i,
    `<meta property="og:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeAttr(seo.title)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeAttr(seo.description)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${escapeAttr(seo.ogImageUrl)}" />`
  );

  const preloadMatch = appHtml.match(/^((?:<link\s+rel="preload"[^>]*\/>)+)/i);
  const cleanAppHtml = preloadMatch ? appHtml.slice(preloadMatch[1].length) : appHtml;
  const heroPreloadTag = preloadMatch ? preloadMatch[1] : '';

  const jsonLdScript = `<script id="dynamic-page-jsonld" type="application/ld+json">${safeJsonLd}</script>`;
  pageHtml = pageHtml.replace('</head>', () => `  ${heroPreloadTag}${jsonLdScript}\n  </head>`);
  pageHtml = pageHtml.replace('<div id="root"></div>', () => `<div id="root">${cleanAppHtml}</div>`);
  return pageHtml;
}

async function run() {
  const ssrModule = await import(pathToFileURL(ssrBundlePath).href);
  const { ALL_PRERENDER_ROUTES, renderRoute, generateSitemapXml } = ssrModule;

  const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const domain = 'https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app';

  let count = 0;
  for (const routeUrl of ALL_PRERENDER_ROUTES as string[]) {
    const pageHtml = buildRenderedHtml(templateHtml, domain, routeUrl, renderRoute);

    if (routeUrl === '/') {
      fs.writeFileSync(path.join(distDir, 'index.html'), pageHtml, 'utf-8');
    } else {
      const cleanRel = routeUrl.replace(/^\/+|\/+$/g, '');
      const targetDir = path.join(distDir, cleanRel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), pageHtml, 'utf-8');
    }
    count += 1;
  }

  // Generate real pre-rendered 404.html with noindex meta tag
  const notFoundHtml = buildRenderedHtml(templateHtml, domain, '/404/', renderRoute);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  const sitemapXml = generateSitemapXml();
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  console.log(`Pre-rendered ${count} static HTML pages + 404.html and synced sitemap.xml.`);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
