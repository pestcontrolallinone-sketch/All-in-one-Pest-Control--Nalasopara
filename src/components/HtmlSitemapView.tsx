import { ArrowRight, Building2, FileText, Globe, MapPin, Shield } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { BRANCH_PAGES } from '../data/branchPages';
import { LOCATION_PAGES } from '../data/locationPages';
import { LOCALITY_PAGES } from '../data/localityPages';
import { MAIN_PAGES } from '../data/mainPages';
import { SERVICE_PAGES } from '../data/servicePages';
import { BUSINESS } from '../data/business';
import { getPageDates } from '../data/pageDates';

interface HtmlSitemapViewProps {
  onNavigate: (url: string) => void;
}

export default function HtmlSitemapView({ onNavigate }: HtmlSitemapViewProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  const totalUrls =
    MAIN_PAGES.length +
    BRANCH_PAGES.length +
    SERVICE_PAGES.length +
    LOCATION_PAGES.length +
    LOCALITY_PAGES.length +
    BLOG_POSTS.length +
    1;

  const groupedLocalities = LOCALITY_PAGES.reduce(
    (acc, page) => {
      const parent = page.locationMeta?.parentCityName || 'Other Areas';
      (acc[parent] = acc[parent] || []).push(page);
      return acc;
    },
    {} as Record<string, typeof LOCALITY_PAGES>
  );

  return (
    <div className="pb-20">
      <section className="border-b border-slate-200 bg-white pt-10 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-semibold tracking-wider text-teal-800 uppercase">
            Complete HTML Sitemap · {totalUrls} Canonical URLs · Individually Updated Jul–Dec 2026
          </p>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            All In One Pest Control — HTML Sitemap &amp; Site Directory
          </h1>
          <p data-aio-summary="true" className="max-w-3xl text-base leading-relaxed text-slate-600">
            Browse every verified branch, pest control treatment guide, Mumbai &amp; Maharashtra service area, home prevention article, and customer policy on {BUSINESS.brandName}.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <a
              href="/sitemap.xml"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-medium text-slate-700 hover:border-teal-700 hover:text-teal-800"
            >
              <Globe className="h-3.5 w-3.5 text-teal-700" />
              XML Sitemap (/sitemap.xml)
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-teal-800">
            <FileText className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              Main Pages &amp; Trust Policies ({MAIN_PAGES.length})
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm">
            {MAIN_PAGES.map((p) => (
              <li key={p.url}>
                <a
                  href={p.url}
                  onClick={(e) => handleNav(e, p.url)}
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-teal-800 hover:underline underline-offset-4"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-teal-700 shrink-0" />
                  <span>{p.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-teal-800">
            <Building2 className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              Verified Local Branches ({BRANCH_PAGES.length})
            </h2>
          </div>
          <ul className="space-y-3 text-sm">
            {BRANCH_PAGES.map((b) => (
              <li key={b.url} className="rounded-lg border border-slate-100 bg-slate-50/70 p-3">
                <a
                  href={b.url}
                  onClick={(e) => handleNav(e, b.url)}
                  className="font-semibold text-slate-900 hover:text-teal-800 hover:underline underline-offset-4"
                >
                  {b.title}
                </a>
                <p className="mt-0.5 text-xs text-slate-500">
                  {b.availabilityNote} · Updated {getPageDates(b.url).displayModified}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-teal-800">
            <Shield className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              Pest Control Services ({SERVICE_PAGES.length})
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm">
            {SERVICE_PAGES.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  onClick={(e) => handleNav(e, s.url)}
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-teal-800 hover:underline underline-offset-4"
                >
                  <ArrowRight className="h-3.5 w-3.5 text-teal-700 shrink-0" />
                  <span>{s.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center gap-2 text-teal-800">
            <FileText className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              Pest Prevention &amp; Cost Guides ({BLOG_POSTS.length})
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm">
            {BLOG_POSTS.map((post) => (
              <li key={post.url}>
                <a
                  href={post.url}
                  onClick={(e) => handleNav(e, post.url)}
                  className="inline-flex items-start gap-1.5 text-slate-700 hover:text-teal-800 hover:underline underline-offset-4"
                >
                  <ArrowRight className="mt-1 h-3.5 w-3.5 text-teal-700 shrink-0" />
                  <span>
                    {post.h1}{' '}
                    <span className="text-xs text-slate-400">
                      (Updated {getPageDates(post.url, post.publishedDate).displayModified})
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 lg:col-span-2">
          <div className="flex items-center gap-2 text-teal-800">
            <MapPin className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              City &amp; Maharashtra Regional Landing Pages ({LOCATION_PAGES.length})
            </h2>
          </div>
          <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-sm">
            {LOCATION_PAGES.map((loc) => (
              <li key={loc.url}>
                <a
                  href={loc.url}
                  onClick={(e) => handleNav(e, loc.url)}
                  className="inline-flex items-center gap-1.5 text-slate-700 hover:text-teal-800 hover:underline underline-offset-4"
                >
                  <MapPin className="h-3.5 w-3.5 text-teal-700 shrink-0" />
                  <span>{loc.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6 lg:col-span-2">
          <div className="flex items-center gap-2 text-teal-800">
            <MapPin className="h-5 w-5" />
            <h2 className="font-display text-xl font-bold text-slate-900">
              All Neighborhood &amp; Small-City Landing Pages ({LOCALITY_PAGES.length})
            </h2>
          </div>
          <div className="space-y-5">
            {Object.entries(groupedLocalities).map(([parentCity, pages]) => (
              <div key={parentCity} className="border-t border-slate-100 pt-4 first:border-t-0 first:pt-0 space-y-2.5">
                <h3 className="font-display text-sm font-bold text-slate-800">
                  {parentCity} Localities ({pages.length})
                </h3>
                <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 text-xs">
                  {pages.map((loc) => (
                    <li key={loc.url}>
                      <a
                        href={loc.url}
                        onClick={(e) => handleNav(e, loc.url)}
                        className="inline-flex items-center gap-1 text-slate-700 hover:text-teal-800 hover:underline underline-offset-2"
                      >
                        <ArrowRight className="h-3 w-3 text-teal-700 shrink-0" />
                        <span>{loc.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
