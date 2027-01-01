import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import zlib from 'zlib';

const rootDir = process.cwd();
const distDir = path.resolve(rootDir, 'dist');
const publicDir = path.resolve(rootDir, 'public');
const ssrBundlePath = path.resolve(rootDir, '.ssr-temp/entry-server.js');

const HERO_LCP_PRELOAD_TAG =
  '<link rel="preload" as="image" type="image/avif" href="/src/assets/images/hero_villa_mosquito_branded_1797249150387-1024w.avif" imagesrcset="/src/assets/images/hero_villa_mosquito_branded_1797249150387-480w.avif 480w, /src/assets/images/hero_villa_mosquito_branded_1797249150387-800w.avif 800w, /src/assets/images/hero_villa_mosquito_branded_1797249150387-1024w.avif 1024w, /src/assets/images/hero_villa_mosquito_branded_1797249150387-1280w.avif 1280w, /src/assets/images/hero_villa_mosquito_branded_1797249150387.avif 1600w" imagesizes="(max-width: 767px) 100vw, (max-width: 1366px) 1024px, (max-width: 1680px) 1280px, 1600px" fetchpriority="high" />';

const COMPRESSIBLE_EXTS = new Set([
  '.html',
  '.js',
  '.mjs',
  '.css',
  '.json',
  '.xml',
  '.txt',
  '.svg',
]);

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

function prepareHtmlTemplate(html: string): string {
  const linkMatch = html.match(/<link\s+rel="stylesheet"[^>]*href="(\/assets\/index-[^"]+\.css)"[^>]*>/i);
  let updated = html;

  if (linkMatch) {
    const cssHref = linkMatch[1];
    const cssDiskPath = path.resolve(distDir, cssHref.replace(/^\/+/, ''));
    if (fs.existsSync(cssDiskPath)) {
      const cssContent = fs.readFileSync(cssDiskPath, 'utf-8').trim();
      updated = updated.replace(
        linkMatch[0],
        () => `<style id="app-styles">${cssContent}</style>`
      );
      // Drop the dev-only critical layout-lock duplicate once full CSS is inlined
      updated = updated.replace(/<style\s+id="app-layout-lock">[\s\S]*?<\/style>\s*/i, '');
    } else {
      updated = updated.replace(
        linkMatch[0],
        () =>
          `<link rel="preload" as="style" href="${cssHref}" /><link rel="stylesheet" href="${cssHref}" media="print" data-async-css="1" /><noscript><link rel="stylesheet" href="${cssHref}" /></noscript>`
      );
    }
  }

  const moduleScriptMatch = updated.match(
    /<script\s+type="module"[^>]*src="\/assets\/index-[^"]+\.js"[^>]*><\/script>/i
  );
  if (moduleScriptMatch) {
    updated = updated
      .replace(moduleScriptMatch[0], '')
      .replace('</body>', () => `  ${moduleScriptMatch[0]}\n  </body>`);
  }

  const activateScriptMatch = updated.match(/<script\s+defer\s+src="\/css-activate\.js"><\/script>/i);
  if (activateScriptMatch) {
    updated = updated
      .replace(activateScriptMatch[0], '')
      .replace('</body>', () => `  ${activateScriptMatch[0]}\n  </body>`);
  }

  return updated;
}

function buildOptionalTrackingTags(): { headTags: string; bodyTags: string } {
  const headTags: string[] = [];
  const bodyTags: string[] = [];
  const gscCode = process.env.VITE_GSC_VERIFICATION?.trim();
  if (gscCode && /^[A-Za-z0-9_-]{8,128}$/.test(gscCode)) {
    headTags.push(`<meta name="google-site-verification" content="${escapeAttr(gscCode)}" />`);
  }

  const gaId = process.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (gaId && /^(G|AW|GT)-[A-Z0-9]+$/i.test(gaId)) {
    const safeGaId = escapeAttr(gaId);
    bodyTags.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}"></script>` +
      `<script defer src="/ga-init.js" data-ga-id="${safeGaId}"></script>`
    );
  }

  return { headTags: headTags.join(''), bodyTags: bodyTags.join('') };
}

function buildRenderedHtml(
  preparedTemplateHtml: string,
  domain: string,
  routeUrl: string,
  renderRoute: (url: string) => { html: string; seo: any },
  trackingTags: { headTags: string; bodyTags: string }
): string {
  const { html: appHtml, seo } = renderRoute(routeUrl);
  const canonicalFull = `${domain}${seo.canonical}`;
  const safeJsonLd = JSON.stringify(seo.jsonLd)
    .replace(/</g, '\\u003c')
    .replace(/pestcontrolallinone@gmail\.com/gi, 'pestcontrolallinone\\u0040gmail.com');
  const icbmValue = seo.geoPosition.replace(';', ', ');

  let pageHtml = preparedTemplateHtml;

  const preloadMatch = appHtml.match(/^((?:<link\s+rel="preload"[^>]*\/>)+)/i);
  const rawAppHtml = preloadMatch ? appHtml.slice(preloadMatch[1].length) : appHtml;
  const cleanAppHtml = rawAppHtml.replace(
    /pestcontrolallinone@gmail\.com/gi,
    'pestcontrolallinone [at] gmail [dot] com'
  );
  const heroPreloadTag = routeUrl === '/' ? HERO_LCP_PRELOAD_TAG : preloadMatch ? preloadMatch[1] : '';

  if (heroPreloadTag) {
    pageHtml = pageHtml.replace(
      /(<meta\s+name="viewport"[^>]*\/>)/i,
      (_, vp) => `${vp}\n    ${heroPreloadTag}`
    );
  }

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
    /<link\s+rel="alternate"\s+hreflang="en-in"[\s\S]*?\/>/i,
    `<link rel="alternate" hreflang="en-in" href="${escapeAttr(canonicalFull)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<link\s+rel="alternate"\s+hreflang="x-default"[\s\S]*?\/>/i,
    `<link rel="alternate" hreflang="x-default" href="${escapeAttr(canonicalFull)}" />`
  );
  const graphList = Array.isArray(seo.jsonLd?.['@graph']) ? seo.jsonLd['@graph'] : [];
  const modNode = graphList.find((n: any) => typeof n?.dateModified === 'string');
  const pubNode = graphList.find((n: any) => typeof n?.datePublished === 'string');
  const blogNode = graphList.find((n: any) => n?.['@type'] === 'BlogPosting');
  if (modNode?.dateModified) {
    const modIso = `${modNode.dateModified}T00:00:00+05:30`;
    pageHtml = replaceOrInsertHeadTag(
      pageHtml,
      /<meta\s+property="article:modified_time"[\s\S]*?\/>/i,
      `<meta property="article:modified_time" content="${escapeAttr(modIso)}" />`
    );
    pageHtml = replaceOrInsertHeadTag(
      pageHtml,
      /<meta\s+property="og:updated_time"[\s\S]*?\/>/i,
      `<meta property="og:updated_time" content="${escapeAttr(modIso)}" />`
    );
  }
  if (seo.ogType === 'article' && pubNode?.datePublished) {
    const pubIso = `${pubNode.datePublished}T00:00:00+05:30`;
    pageHtml = replaceOrInsertHeadTag(
      pageHtml,
      /<meta\s+property="article:published_time"[\s\S]*?\/>/i,
      `<meta property="article:published_time" content="${escapeAttr(pubIso)}" />`
    );
    const authorName = typeof blogNode?.author?.name === 'string' ? blogNode.author.name : 'Mr. Vivek Kumar Jha';
    pageHtml = replaceOrInsertHeadTag(
      pageHtml,
      /<meta\s+property="article:author"[\s\S]*?\/>/i,
      `<meta property="article:author" content="${escapeAttr(authorName)}" />`
    );
    if (typeof blogNode?.articleSection === 'string' && blogNode.articleSection.trim()) {
      pageHtml = replaceOrInsertHeadTag(
        pageHtml,
        /<meta\s+property="article:section"[\s\S]*?\/>/i,
        `<meta property="article:section" content="${escapeAttr(blogNode.articleSection.trim())}" />`
      );
    }
  }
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
  const socialOgUrl =
    seo.ogImageUrl && /\.(jpe?g|png)$/i.test(seo.ogImageUrl)
      ? seo.ogImageUrl
      : `${domain}/og-share.jpg`;
  const isDefaultShareOg = socialOgUrl.endsWith('/og-share.jpg');
  const isPngOg = socialOgUrl.endsWith('.png');
  const isNalasoparaJpeg = socialOgUrl.includes('All_in_one_pestv_control__Interial_Images_Nalasopara');
  const isNewYear2027Hero = socialOgUrl.includes('happy-new-year-2027-wishes-all-in-one-pest-control');
  const ogWidth = isDefaultShareOg ? '1200' : isNewYear2027Hero ? '1376' : isNalasoparaJpeg ? '1079' : '1200';
  const ogHeight = isDefaultShareOg ? '630' : isNewYear2027Hero ? '768' : isNalasoparaJpeg ? '794' : '900';

  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${escapeAttr(socialOgUrl)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:secure_url"[\s\S]*?\/>/i,
    `<meta property="og:image:secure_url" content="${escapeAttr(socialOgUrl)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:type"[\s\S]*?\/>/i,
    `<meta property="og:image:type" content="${isPngOg ? 'image/png' : 'image/jpeg'}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:width"[\s\S]*?\/>/i,
    `<meta property="og:image:width" content="${ogWidth}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:height"[\s\S]*?\/>/i,
    `<meta property="og:image:height" content="${ogHeight}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/i,
    `<meta property="og:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<link\s+rel="image_src"[\s\S]*?\/>/i,
    `<link rel="image_src" href="${escapeAttr(socialOgUrl)}" />`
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
    `<meta name="twitter:image" content="${escapeAttr(socialOgUrl)}" />`
  );
  pageHtml = replaceOrInsertHeadTag(
    pageHtml,
    /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/i,
    `<meta name="twitter:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`
  );

  const jsonLdScript = `<script id="dynamic-page-jsonld" type="application/ld+json">${safeJsonLd}</script>`;
  if (trackingTags.headTags) {
    pageHtml = pageHtml.replace('</head>', () => `  ${trackingTags.headTags}\n  </head>`);
  }
  pageHtml = pageHtml.replace(
    '</body>',
    () => `  ${jsonLdScript}${trackingTags.bodyTags}\n  </body>`
  );
  pageHtml = pageHtml.replace('<div id="root"></div>', () => `<div id="root">${cleanAppHtml}</div>`);
  return pageHtml;
}

function writePrecompressedSidecars(dir: string): number {
  let compressedCount = 0;
  function walk(current: string) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
        continue;
      }
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!COMPRESSIBLE_EXTS.has(ext)) continue;

      const raw = fs.readFileSync(fullPath);
      if (raw.length < 256) continue;

      const brotliQuality = ext === '.html' ? 9 : 11;
      const br = zlib.brotliCompressSync(raw, {
        params: {
          [zlib.constants.BROTLI_PARAM_QUALITY]: brotliQuality,
        },
      });
      const gz = zlib.gzipSync(raw, { level: 9 });
      fs.writeFileSync(`${fullPath}.br`, br);
      fs.writeFileSync(`${fullPath}.gz`, gz);
      compressedCount += 1;
    }
  }
  walk(dir);
  return compressedCount;
}

async function run() {
  const ssrModule = await import(pathToFileURL(ssrBundlePath).href);
  const { ALL_PRERENDER_ROUTES, ALL_REDIRECT_ALIASES, renderRoute, generateSitemapXml } = ssrModule;

  const rawTemplateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const preparedTemplateHtml = prepareHtmlTemplate(rawTemplateHtml);
  const rawEnvDomain = process.env.SITE_URL || process.env.VITE_SITE_URL;
  const domain = (
    rawEnvDomain && !/allinonepestcontrolnallasopara\.in/i.test(rawEnvDomain)
      ? rawEnvDomain
      : 'https://allinonepestcontrols.in'
  ).replace(/\/+$/, '');
  const trackingTags = buildOptionalTrackingTags();

  let count = 0;
  for (const routeUrl of ALL_PRERENDER_ROUTES as string[]) {
    const pageHtml = buildRenderedHtml(
      preparedTemplateHtml,
      domain,
      routeUrl,
      renderRoute,
      trackingTags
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
    preparedTemplateHtml,
    domain,
    '/404/',
    renderRoute,
    trackingTags
  );
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');

  const sitemapXml = generateSitemapXml();
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');

  let writtenRedirectCount = 0;
  if (ALL_REDIRECT_ALIASES && typeof ALL_REDIRECT_ALIASES === 'object') {
    const activeRouteSet = new Set((ALL_PRERENDER_ROUTES as string[]).map((r) => r.toLowerCase()));
    const safeRedirects = Object.fromEntries(
      Object.entries(ALL_REDIRECT_ALIASES as Record<string, string>).filter(
        ([from, to]) => !activeRouteSet.has(from.toLowerCase()) && from.toLowerCase() !== to.toLowerCase()
      )
    );
    writtenRedirectCount = Object.keys(safeRedirects).length;
    fs.writeFileSync(
      path.join(distDir, 'redirects.json'),
      JSON.stringify(safeRedirects),
      'utf-8'
    );
  }

  const robotsPath = path.join(publicDir, 'robots.txt');
  if (fs.existsSync(robotsPath)) {
    const robotsTxt = fs
      .readFileSync(robotsPath, 'utf-8')
      .replace(/^Sitemap:\s*.*$/m, `Sitemap: ${domain}/sitemap.xml`);
    fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  }

  const compressedCount = writePrecompressedSidecars(distDir);
  console.log(
    `Pre-rendered ${count} static HTML pages + 404.html, wrote ${writtenRedirectCount} 301 redirect rules, pre-compressed ${compressedCount} assets (.br/.gz), and synced sitemap.xml.`
  );
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
