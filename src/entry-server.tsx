import { renderToString } from 'react-dom/server';
import App, { type AppViewComponents, type ResolvedRouteState } from './App';
import {
  ALL_66_PAGES,
  findBlogByPath,
  findPageByPath,
  normalizeRoutePath,
  resolveSeoForPath,
} from './data/allPages';
import { BLOG_POSTS } from './data/blogPosts';
import { BUSINESS } from './data/business';
import { getPageDates } from './data/pageDates';
import { RETIRED_LOCALITY_REDIRECTS } from './data/cityMicroLocalities';
import { CONSOLIDATED_CITY_ALIASES } from './data/locationPages';
import SubPageView from './components/SubPageView';
import BlogArticleView from './components/BlogArticleView';
import HtmlSitemapView from './components/HtmlSitemapView';
import NotFoundView from './components/NotFoundView';

const EAGER_VIEWS: AppViewComponents = {
  SubPageView,
  BlogArticleView,
  HtmlSitemapView,
  NotFoundView,
};

export const ALL_PRERENDER_ROUTES: string[] = Array.from(
  new Set([
    ...ALL_66_PAGES.map((p) => p.url),
    ...BLOG_POSTS.map((b) => b.url),
    '/sitemap/',
  ])
);

const PRERENDER_ROUTE_SET = new Set(ALL_PRERENDER_ROUTES.map((r) => r.toLowerCase()));

const RAW_REDIRECT_ALIASES: Record<string, string> = {
  '/amc-plans/': '/annual-maintenance-contract/',
  '/annual-pest-control-amc/': '/annual-maintenance-contract/',
  '/services/': '/pest-control-services/',
  '/bed-bug-treatment/': '/bed-bug-pest-control/',
  '/termite-treatment/': '/termite-control/',
  '/mosquito-pest-control/': '/mosquito-control/',
  '/ant-pest-control/': '/ant-control/',
  '/lizard-pest-control/': '/lizard-control/',
  '/fly-pest-control/': '/fly-control/',
  '/bird-netting-control/': '/bird-control-service/',
  '/bird-control/': '/bird-control-service/',
  '/pigeon-netting/': '/bird-control-service/',
  '/sanitation-services/': '/sanitation-service/',
  '/disinfection-sanitation/': '/sanitation-service/',
  '/sanitization-service/': '/sanitation-service/',
  ...CONSOLIDATED_CITY_ALIASES,
  ...RETIRED_LOCALITY_REDIRECTS,
};

// Never let a redirect alias shadow a live canonical page in ALL_PRERENDER_ROUTES / sitemap.xml
export const ALL_REDIRECT_ALIASES: Record<string, string> = Object.fromEntries(
  Object.entries(RAW_REDIRECT_ALIASES).filter(([from, to]) => {
    const normFrom = from.toLowerCase();
    const normTo = to.toLowerCase();
    return !PRERENDER_ROUTE_SET.has(normFrom) && normFrom !== normTo;
  })
);

export function renderRoute(routeUrl: string) {
  const normalizedPath = normalizeRoutePath(routeUrl);
  const seo = resolveSeoForPath(normalizedPath);
  const initialRoute: ResolvedRouteState = {
    path: normalizedPath,
    isHtmlSitemap: normalizedPath === '/sitemap/',
    matchedBlog: findBlogByPath(normalizedPath),
    matchedPage: findPageByPath(normalizedPath),
    seo,
  };
  const html = renderToString(
    <App initialPath={normalizedPath} initialRoute={initialRoute} eagerViews={EAGER_VIEWS} />
  );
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
  '/pest-control-nalasopara-east/',
  '/pest-control-nalasopara-west/',
  '/pest-control-vasai/',
  '/pest-control-vasai-east/',
  '/pest-control-vasai-west/',
  '/pest-control-virar/',
  '/pest-control-virar-east/',
  '/pest-control-virar-west/',
  '/pest-control-naigaon/',
  '/pest-control-naigaon-east/',
  '/pest-control-naigaon-west/',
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
    const { dateModified } = getPageDates(url, matchedBlog?.publishedDate);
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

    return `  <url>\n    <loc>${escapeXml(`${BUSINESS.domain}${url}`)}</loc>\n    <lastmod>${dateModified}</lastmod>\n    <priority>${priority}</priority>${imageNodes ? `\n${imageNodes}` : ''}\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}
