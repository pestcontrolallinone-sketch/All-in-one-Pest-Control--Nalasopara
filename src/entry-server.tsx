import { renderToString } from 'react-dom/server';
import App from './App';
import {
  ALL_66_PAGES,
  findBlogByPath,
  findPageByPath,
  resolveSeoForPath,
} from './data/allPages';
import { BLOG_POSTS } from './data/blogPosts';
import { BUSINESS } from './data/business';

export const ALL_PRERENDER_ROUTES: string[] = Array.from(
  new Set([
    ...ALL_66_PAGES.map((p) => p.url),
    ...BLOG_POSTS.map((b) => b.url),
    '/sitemap/',
  ])
);

export function renderRoute(routeUrl: string) {
  const html = renderToString(<App initialPath={routeUrl} />);
  const seo = resolveSeoForPath(routeUrl);
  return { html, seo };
}

const PRIORITY_09_ROUTES = new Set([
  '/pest-control-services/',
  '/residential-pest-control/',
  '/commercial-pest-control/',
  '/cockroach-pest-control/',
  '/termite-control/',
  '/bed-bug-pest-control/',
  '/rat-rodent-control/',
  '/mosquito-control/',
  '/pest-control-mumbai/',
  '/pest-control-nalasopara/',
  '/pest-control-vasai/',
  '/pest-control-virar/',
  '/pest-control-naigaon/',
  '/pest-control-mira-road/',
  '/pest-control-borivali/',
  '/pest-control-andheri/',
  '/pest-control-thane/',
  '/pest-control-navi-mumbai/',
  '/pest-control-pune/',
]);

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function generateSitemapXml(): string {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ALL_PRERENDER_ROUTES.map((url) => {
    const priority =
      url === '/'
        ? '1.0'
        : PRIORITY_09_ROUTES.has(url)
          ? '0.9'
          : url.startsWith('/branches/') || url.startsWith('/pest-control-')
            ? '0.8'
            : url === '/sitemap/'
              ? '0.5'
              : '0.7';

    const matchedPage = findPageByPath(url);
    const matchedBlog = findBlogByPath(url);
    const images = matchedBlog
      ? [matchedBlog.image]
      : matchedPage
        ? matchedPage.images
        : [];

    const imageNodes = images
      .map(
        (img) =>
          `    <image:image>\n      <image:loc>${escapeXml(`${BUSINESS.domain}${img.src}`)}</image:loc>\n      <image:title>${escapeXml(img.alt)}</image:title>\n      <image:caption>${escapeXml(img.caption)}</image:caption>\n    </image:image>`
      )
      .join('\n');

    return `  <url>\n    <loc>${escapeXml(`${BUSINESS.domain}${url}`)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>${imageNodes ? `\n${imageNodes}` : ''}\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}
