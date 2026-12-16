import { createRoot, hydrateRoot } from 'react-dom/client';
import App, { type AppViewComponents, type ResolvedRouteState } from './App.tsx';
import { normalizeRoutePath } from './data/homeSeo.ts';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
const currentPath = normalizeRoutePath(window.location.pathname);

function renderOrHydrate(initialRoute?: ResolvedRouteState, eagerViews?: AppViewComponents) {
  const appNode = (
    <ErrorBoundary>
      <App initialPath={currentPath} initialRoute={initialRoute} eagerViews={eagerViews} />
    </ErrorBoundary>
  );

  if (rootElement.hasChildNodes()) {
    hydrateRoot(rootElement, appNode);
  } else {
    createRoot(rootElement).render(appNode);
  }
}

if (currentPath === '/') {
  renderOrHydrate();
} else {
  (async () => {
    const allPages = await import('./data/allPages.ts');
    const isHtmlSitemap = currentPath === '/sitemap/';
    const matchedBlog = allPages.findBlogByPath(currentPath);
    const matchedPage = allPages.findPageByPath(currentPath);
    const seo = allPages.resolveSeoForPath(currentPath);

    const eagerViews: AppViewComponents = {};
    if (isHtmlSitemap) {
      eagerViews.HtmlSitemapView = (await import('./components/HtmlSitemapView.tsx')).default;
    } else if (matchedBlog) {
      eagerViews.BlogArticleView = (await import('./components/BlogArticleView.tsx')).default;
    } else if (matchedPage && matchedPage.url !== '/') {
      eagerViews.SubPageView = (await import('./components/SubPageView.tsx')).default;
    } else if (!matchedPage) {
      eagerViews.NotFoundView = (await import('./components/NotFoundView.tsx')).default;
    }

    renderOrHydrate(
      {
        path: currentPath,
        isHtmlSitemap,
        matchedPage,
        matchedBlog,
        seo,
      },
      eagerViews
    );
  })().catch(() => {
    renderOrHydrate();
  });
}
