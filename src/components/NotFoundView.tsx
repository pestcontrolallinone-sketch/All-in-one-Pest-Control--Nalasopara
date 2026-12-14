import { ArrowLeft, Compass, Home, Phone, Search } from 'lucide-react';
import { BRANCHES } from '../data/business';
import { ALL_66_PAGES } from '../data/allPages';

interface NotFoundViewProps {
  requestedPath: string;
  onNavigate: (url: string) => void;
}

export default function NotFoundView({ requestedPath, onNavigate }: NotFoundViewProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  const tokens = requestedPath
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 3 && !['pest', 'control', 'html', 'php', 'index'].includes(t));

  const suggestions =
    tokens.length > 0
      ? ALL_66_PAGES.filter((p) => {
          const hay = `${p.url} ${p.title} ${p.primaryKeyword}`.toLowerCase();
          return tokens.some((tok) => hay.includes(tok));
        }).slice(0, 4)
      : [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 space-y-6">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-800">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          The URL <span className="font-mono text-xs text-slate-800">{requestedPath}</span> does not exist or may have moved to one of our consolidated city or service pages. Use the quick links below or call our 24/7 desk directly.
        </p>

        {suggestions.length > 0 && (
          <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
              Suggested Matching Pages
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {suggestions.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  onClick={(e) => handleNav(e, item.url)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-900 hover:border-teal-600 hover:text-teal-800"
                >
                  {item.title}
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800"
          >
            <Home className="h-4 w-4" />
            Go to Home Page
          </a>
          <a
            href="/service-areas/"
            onClick={(e) => handleNav(e, '/service-areas/')}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            <Search className="h-4 w-4 text-teal-700" />
            Search Services &amp; Areas
          </a>
          <a
            href="/sitemap/"
            onClick={(e) => handleNav(e, '/sitemap/')}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50"
          >
            <Compass className="h-4 w-4 text-teal-700" />
            Open HTML Sitemap
          </a>
          <a
            href={`tel:${BRANCHES.nalasopara.phoneDigits}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 tabular-nums"
          >
            <Phone className="h-4 w-4 text-teal-700" />
            Call {BRANCHES.nalasopara.phone}
          </a>
        </div>

        <div className="border-t border-slate-200 pt-5">
          <a
            href="/pest-control-services/"
            onClick={(e) => handleNav(e, '/pest-control-services/')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-800 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            View All 18 Pest Control Services
          </a>
        </div>
      </div>
    </div>
  );
}
