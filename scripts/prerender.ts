import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');
const ssrBundlePath = path.resolve(rootDir, '.ssr-temp/entry-server.js');

const HERO_LCP_PRELOAD_TAG =
  '<link rel="preload" as="image" href="/src/assets/images/hero_villa_mosquito_branded_1797249150387-1280w.webp" imagesrcset="/src/assets/images/hero_villa_mosquito_branded_1797249150387-480w.webp 480w, /src/assets/images/hero_villa_mosquito_branded_1797249150387-800w.webp 800w, /src/assets/images/hero_villa_mosquito_branded_1797249150387-1280w.webp 1280w, /src/assets/images/hero_villa_mosquito_branded_1797249150387.webp 1600w" imagesizes="100vw" fetchpriority="high" />';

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

function makeStylesheetsNonBlocking(html: string): string {
  return html.replace(
    /<link\s+rel="stylesheet"(?=[^>]*href="(\/assets\/[^"]+\.css)")[^>]*>/gi,
    (match, href) => {
      if (match.includes('data-async-css="1"')) return match;
      return `<link rel="stylesheet" crossorigin href="${href}" media="print" data-async-css="1" /><noscript><link rel="stylesheet" crossorigin href="${href}" /></noscript>`;
    }
  );
}

function buildOptionalTrackingHeadTags(): string {
  const tags: string[] = [];
  const gscCode = process.env.VITE_GSC_VERIFICATION?.trim();
  if (gscCode && /^[A-Za-z0-9_-]{8,128}$/.test(gscCode)) {
    tags.push(`<meta name="google-site-verification" content="${escapeAttr(gscCode)}" />`);
  }

  const gaId = process.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (gaId && /^(G|AW|GT)-[A-Z0-9]+$/i.test(gaId)) {
    tags.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}"></script>`);
    tags.push(`<script defer src="/ga-init.js" data-ga-id="${escapeAttr(gaId)}"></script>`);
  }

  return tags.join('');
}

function buildRenderedHtml(
  templateHtml: string,
  domain: string,
  routeUrl: string,
  renderRoute: (url: string) => { html: string; seo: any },
  optionalTrackingTags: string
): string {
  const { html: appHtml, seo } = renderRoute(routeUrl);
  const canonicalFull = `${domain}${seo.canonical}`;
  const safeJsonLd = JSON.stringify(seo.jsonLd)
    .replace(/</g, '\\u003c')
    .replace(/Pestcontrolallinone@gmail\.com/gi, 'Pestcontrolallinone\\u0040gmail.com');
  const icbmValue = seo.geoPosition.replace(';', ', ');

  let pageHtml = makeStylesheetsNonBlocking(templateHtml);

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
  const isHeroOg = seo.ogImageUrl.includes('hero_villa_') || seo.ogImageUrl.includes('hero_branded_');
  const isWebpOg = seo.ogImageUrl.endsWith('.webp');
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeAttr(seo.ogImageUrl)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:type"[\s\S]*?\/>/i,
    `<meta property="og:image:type" content="${isWebpOg ? 'image/webp' : 'image/jpeg'}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:width"[\s\S]*?\/>/i,
    `<meta property="og:image:width" content="${isHeroOg ? '1600' : isWebpOg ? '800' : '1200'}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:height"[\s\S]*?\/>/i,
    `<meta property="og:image:height" content="${isHeroOg ? '900' : isWebpOg ? '597' : '900'}" />`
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
  const heroPreloadTag = routeUrl === '/' ? HERO_LCP_PRELOAD_TAG : preloadMatch ? preloadMatch[1] : '';

  const jsonLdScript = `<script id="dynamic-page-jsonld" type="application/ld+json">${safeJsonLd}</script>`;
  pageHtml = pageHtml.replace(
    '</head>',
    () => `  ${heroPreloadTag}${optionalTrackingTags}${jsonLdScript}\n  </head>`
  );
  pageHtml = pageHtml.replace('<div id="root"></div>', () => `<div id="root">${cleanAppHtml}</div>`);
  return pageHtml;
}

async function run() {
  const ssrModule = await import(pathToFileURL(ssrBundlePath).href);
  const { ALL_PRERENDER_ROUTES, renderRoute, generateSitemapXml } = ssrModule;

  const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const domain = (
    process.env.SITE_URL ||
    process.env.VITE_SITE_URL ||
    'https://all-in-one-pest-control.ai.studio'
  ).replace(/\/+$/, '');
  const optionalTrackingTags = buildOptionalTrackingHeadTags();

  let count = 0;
  for (const routeUrl of ALL_PRERENDER_ROUTES as string[]) {
    const pageHtml = buildRenderedHtml(
      templateHtml,
      domain,
      routeUrl,
      renderRoute,
      optionalTrackingTags
    );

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
  const notFoundHtml = buildRenderedHtml(
    templateHtml,
    domain,
    '/404/',
    renderRoute,
    optionalTrackingTags
  );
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
