import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  findBlogByPath,
  findPageByPath,
  normalizeRoutePath,
  resolveSeoForPath,
} from './data/allPages';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import SeoHeadManager from './components/SeoHeadManager';
import HomeView from './components/HomeView';
import SubPageView from './components/SubPageView';
import BlogArticleView from './components/BlogArticleView';
import HtmlSitemapView from './components/HtmlSitemapView';
import NotFoundView from './components/NotFoundView';
import ErrorBoundary from './components/ErrorBoundary';

const LazyWhatsAppChatbot = lazy(() => import('./components/WhatsAppChatbot'));

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizeRoutePath(initialPath);
    if (typeof window === 'undefined') return '/';
    return normalizeRoutePath(window.location.pathname);
  });
  const [showChatbot, setShowChatbot] = useState(false);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    let timeoutId: number | undefined;
    let idleId: number | undefined;
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof w.requestIdleCallback === 'function') {
      idleId = w.requestIdleCallback(() => setShowChatbot(true), { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(() => setShowChatbot(true), 450);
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

  const navigate = useCallback((rawUrl: string) => {
    const target = normalizeRoutePath(rawUrl);
    if (typeof window !== 'undefined' && normalizeRoutePath(window.location.pathname) !== target) {
      window.history.pushState({}, '', target);
    }
    setCurrentPath(target);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const isHtmlSitemap = currentPath === '/sitemap/';
  const matchedBlog = useMemo(() => findBlogByPath(currentPath), [currentPath]);
  const matchedPage = useMemo(() => findPageByPath(currentPath), [currentPath]);

  const seoPayload = useMemo(() => resolveSeoForPath(currentPath), [currentPath]);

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

      <SiteHeader currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        <ErrorBoundary resetKey={currentPath}>
          {isHtmlSitemap ? (
            <HtmlSitemapView onNavigate={navigate} />
          ) : matchedBlog ? (
            <BlogArticleView post={matchedBlog} onNavigate={navigate} />
          ) : matchedPage ? (
            matchedPage.url === '/' ? (
              <HomeView page={matchedPage} onNavigate={navigate} />
            ) : (
              <SubPageView page={matchedPage} onNavigate={navigate} />
            )
          ) : (
            <NotFoundView requestedPath={currentPath} onNavigate={navigate} />
          )}
        </ErrorBoundary>
      </main>

      <SiteFooter onNavigate={navigate} />

      {showChatbot && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <LazyWhatsAppChatbot currentPath={currentPath} />
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}
