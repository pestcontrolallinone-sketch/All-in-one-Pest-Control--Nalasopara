import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ALL_66_PAGES,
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
import WhatsAppChatbot from './components/WhatsAppChatbot';

const MasterSeoKit = lazy(() => import('./components/MasterSeoKit'));

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizeRoutePath(initialPath);
    if (typeof window === 'undefined') return '/';
    return normalizeRoutePath(window.location.pathname);
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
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

  const isMasterKit = currentPath === '/seo-master-index/' || currentPath === '/sitemap/';
  const matchedBlog = useMemo(() => findBlogByPath(currentPath), [currentPath]);
  const matchedPage = useMemo(
    () => findPageByPath(currentPath) ?? ALL_66_PAGES[0],
    [currentPath]
  );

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
        jsonLd={seoPayload.jsonLd}
      />

      <SiteHeader currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {isMasterKit ? (
          <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-600">Loading directory...</div>}>
            <MasterSeoKit onNavigate={navigate} />
          </Suspense>
        ) : matchedBlog ? (
          <BlogArticleView post={matchedBlog} onNavigate={navigate} />
        ) : matchedPage.url === '/' ? (
          <HomeView page={matchedPage} onNavigate={navigate} />
        ) : (
          <SubPageView page={matchedPage} onNavigate={navigate} />
        )}
      </main>

      <SiteFooter onNavigate={navigate} />

      <WhatsAppChatbot currentPath={currentPath} />
    </div>
  );
}
