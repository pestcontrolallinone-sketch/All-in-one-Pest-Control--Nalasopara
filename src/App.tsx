import {
  Suspense,
  lazy,
  type ComponentType,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { HOME_PAGE_RECORD } from './data/homePage';
import {
  buildHomeSeoPayload,
  normalizeRoutePath,
  type ResolvedSeoPayload,
} from './data/homeSeo';
import type { BlogPostRecord, PageRecord } from './types/seo';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import SeoHeadManager from './components/SeoHeadManager';
import HomeView from './components/HomeView';
import ErrorBoundary from './components/ErrorBoundary';
import { GMP_QUOTA_EVENT } from './lib/gmpQuota';

const LazySubPageView = lazy(() => import('./components/SubPageView'));
const LazyBlogArticleView = lazy(() => import('./components/BlogArticleView'));
const LazyHtmlSitemapView = lazy(() => import('./components/HtmlSitemapView'));
const LazyNotFoundView = lazy(() => import('./components/NotFoundView'));
const LazyWhatsAppChatbot = lazy(() => import('./components/WhatsAppChatbot'));

export interface AppViewComponents {
  SubPageView?: ComponentType<{ page: PageRecord; onNavigate: (url: string) => void }>;
  BlogArticleView?: ComponentType<{ post: BlogPostRecord; onNavigate: (url: string) => void }>;
  HtmlSitemapView?: ComponentType<{ onNavigate: (url: string) => void }>;
  NotFoundView?: ComponentType<{ requestedPath: string; onNavigate: (url: string) => void }>;
}

export interface ResolvedRouteState {
  path: string;
  isHtmlSitemap: boolean;
  matchedPage?: PageRecord;
  matchedBlog?: BlogPostRecord;
  seo: ResolvedSeoPayload;
}

interface AppProps {
  initialPath?: string;
  initialRoute?: ResolvedRouteState;
  eagerViews?: AppViewComponents;
}

export default function App({ initialPath, initialRoute, eagerViews }: AppProps = {}) {
  const homeSeo = useMemo(() => buildHomeSeoPayload(), []);
  const [routeState, setRouteState] = useState<ResolvedRouteState>(() => {
    if (initialRoute) return initialRoute;
    const startPath = initialPath
      ? normalizeRoutePath(initialPath)
      : typeof window !== 'undefined'
        ? normalizeRoutePath(window.location.pathname)
        : '/';
    return {
      path: startPath,
      isHtmlSitemap: startPath === '/sitemap/',
      matchedPage: startPath === '/' ? HOME_PAGE_RECORD : undefined,
      seo: homeSeo,
    };
  });
  const [showChatbot, setShowChatbot] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const allPagesModRef = useRef<typeof import('./data/allPages') | null>(null);
  const latestPathRef = useRef<string>(routeState.path);

  const resolveAndCommitRoute = useCallback(
    async (target: string) => {
      latestPathRef.current = target;
      if (target === '/') {
        setRouteState({
          path: '/',
          isHtmlSitemap: false,
          matchedPage: HOME_PAGE_RECORD,
          seo: homeSeo,
        });
        return;
      }

      try {
        let mod = allPagesModRef.current;
        if (!mod) {
          mod = await import('./data/allPages');
          allPagesModRef.current = mod;
        }
        const isHtmlSitemap = target === '/sitemap/';
        const matchedBlog = mod.findBlogByPath(target);
        const matchedPage = mod.findPageByPath(target);
        const seo = mod.resolveSeoForPath(target);

        if (isHtmlSitemap) {
          await import('./components/HtmlSitemapView');
        } else if (matchedBlog) {
          await import('./components/BlogArticleView');
        } else if (matchedPage && matchedPage.url !== '/') {
          await import('./components/SubPageView');
        } else if (!matchedPage) {
          await import('./components/NotFoundView');
        }

        if (latestPathRef.current !== target) return;
        setRouteState({
          path: target,
          isHtmlSitemap,
          matchedPage,
          matchedBlog,
          seo,
        });
      } catch {
        if (typeof window !== 'undefined' && latestPathRef.current === target) {
          window.location.assign(target);
        }
      }
    },
    [homeSeo]
  );

  useEffect(() => {
    if (
      routeState.path !== '/' &&
      !routeState.isHtmlSitemap &&
      !routeState.matchedBlog &&
      !routeState.matchedPage
    ) {
      void resolveAndCommitRoute(routeState.path);
    }
  }, [routeState.path, routeState.isHtmlSitemap, routeState.matchedBlog, routeState.matchedPage, resolveAndCommitRoute]);

  useEffect(() => {
    const handlePopState = () => {
      void resolveAndCommitRoute(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [resolveAndCommitRoute]);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener(GMP_QUOTA_EVENT, handleQuotaExceeded);
    return () => window.removeEventListener(GMP_QUOTA_EVENT, handleQuotaExceeded);
  }, []);

  useEffect(() => {
    let timeoutId: number | undefined;
    let idleId: number | undefined;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(() => setShowChatbot(true), { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(() => setShowChatbot(true), 800);
    }
    return () => {
      if (idleId !== undefined && typeof w.cancelIdleCallback === 'function') {
        w.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  const navigate = useCallback(
    (rawUrl: string) => {
      const target = normalizeRoutePath(rawUrl);
      if (typeof window !== 'undefined' && normalizeRoutePath(window.location.pathname) !== target) {
        window.history.pushState({}, '', target);
      }
      void resolveAndCommitRoute(target);
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [resolveAndCommitRoute]
  );

  const seoPayload = routeState.seo;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <SeoHeadManager
        seoTitle={seoPayload.title}
        metaDescription={seoPayload.description}
        canonicalPath={seoPayload.canonical}
        ogType={seoPayload.ogType}
        ogImageUrl={seoPayload.ogImageUrl}
        ogImageAlt={seoPayload.ogImageAlt}
        geoPlacename={seoPayload.geoPlacename}
        geoPosition={seoPayload.geoPosition}
        robotsContent={seoPayload.robots}
        jsonLd={seoPayload.jsonLd}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      {mapsQuotaExceeded && (
        <div
          role="status"
          className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm"
        >
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <SiteHeader currentPath={routeState.path} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        <ErrorBoundary resetKey={routeState.path}>
          {routeState.isHtmlSitemap ? (
            eagerViews?.HtmlSitemapView ? (
              <eagerViews.HtmlSitemapView onNavigate={navigate} />
            ) : (
              <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
                <LazyHtmlSitemapView onNavigate={navigate} />
              </Suspense>
            )
          ) : routeState.matchedBlog ? (
            eagerViews?.BlogArticleView ? (
              <eagerViews.BlogArticleView post={routeState.matchedBlog} onNavigate={navigate} />
            ) : (
              <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
                <LazyBlogArticleView post={routeState.matchedBlog} onNavigate={navigate} />
              </Suspense>
            )
          ) : routeState.matchedPage ? (
            routeState.matchedPage.url === '/' ? (
              <HomeView page={routeState.matchedPage} onNavigate={navigate} />
            ) : eagerViews?.SubPageView ? (
              <eagerViews.SubPageView page={routeState.matchedPage} onNavigate={navigate} />
            ) : (
              <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
                <LazySubPageView page={routeState.matchedPage} onNavigate={navigate} />
              </Suspense>
            )
          ) : eagerViews?.NotFoundView ? (
            <eagerViews.NotFoundView requestedPath={routeState.path} onNavigate={navigate} />
          ) : (
            <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
              <LazyNotFoundView requestedPath={routeState.path} onNavigate={navigate} />
            </Suspense>
          )}
        </ErrorBoundary>
      </main>

      <SiteFooter onNavigate={navigate} />

      {showChatbot && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <LazyWhatsAppChatbot
              currentPath={routeState.path}
              areaContext={
                routeState.matchedPage
                  ? {
                      cityOrArea: routeState.matchedPage.locationMeta?.cityOrArea,
                      dispatchType: routeState.matchedPage.locationMeta?.dispatchType,
                      regionZone: routeState.matchedPage.locationMeta?.regionZone,
                      primaryBranchId: routeState.matchedPage.primaryBranchId,
                      commonPests: routeState.matchedPage.locationMeta?.commonPests,
                      pageTitle: routeState.matchedPage.title,
                    }
                  : undefined
              }
            />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}
