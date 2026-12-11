import { useState } from 'react';
import { ArrowRight, Check, Copy, Download, Search } from 'lucide-react';
import {
  ALL_66_PAGES,
  buildPageJsonLd,
  formatAll66PagesAndBlogs,
  formatPageForCopyPaste,
} from '../data/allPages';
import { BLOG_POSTS } from '../data/blogPosts';
import { BUSINESS } from '../data/business';
import { PagePhase, PageRecord } from '../types/seo';

interface MasterSeoKitProps {
  onNavigate: (url: string) => void;
}

const PHASES: ('All' | PagePhase)[] = [
  'All',
  'Phase 1 – Main Pages',
  'Phase 2 – Branch Pages',
  'Phase 3 – Service Pages',
  'Phase 4 – City SEO Pages',
  'Phase 5 – Locality SEO Pages',
];

export default function MasterSeoKit({ onNavigate }: MasterSeoKitProps) {
  const [phase, setPhase] = useState<'All' | PagePhase>('All');
  const [query, setQuery] = useState('');
  const [selectedPage, setSelectedPage] = useState<PageRecord>(ALL_66_PAGES[0]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPages = ALL_66_PAGES.filter((p) => {
    const matchesPhase = phase === 'All' ? true : p.phase === phase;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.url.toLowerCase().includes(q) ||
      p.seoTitle.toLowerCase().includes(q) ||
      p.primaryKeyword.toLowerCase().includes(q) ||
      String(p.pageNumber) === q;
    return matchesPhase && matchesQuery;
  });

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDownloadMasterTxt = () => {
    const content = formatAll66PagesAndBlogs();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `all-in-one-pest-control-${ALL_66_PAGES.length}-pages-master.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-teal-800">
              {ALL_66_PAGES.length} Pages + {BLOG_POSTS.length} Original Blog Articles
            </p>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Complete {ALL_66_PAGES.length}-Page Website, HTML Sitemap &amp; SEO Index
            </h1>
            <p className="max-w-3xl text-sm text-slate-600">
              Every page from Page 1 to Page {ALL_66_PAGES.length} includes original content, SEO title, meta description, keywords, H1/H2/H3 structure, AEO answer, image filenames/alt/captions, JSON-LD schema, FAQs, and branch CTAs.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => copyText(formatAll66PagesAndBlogs(), 'all')}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 whitespace-nowrap"
            >
              {copiedId === 'all' ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copiedId === 'all' ? `Copied All ${ALL_66_PAGES.length} Pages!` : `Copy All ${ALL_66_PAGES.length} Pages + Blogs`}
            </button>
            <button
              type="button"
              onClick={handleDownloadMasterTxt}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <Download className="h-4 w-4 text-teal-700" />
              Download Master .txt
            </button>
          </div>
        </div>

        {/* Search & Phase Tabs */}
        <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search page #, suburb, service, or URL..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm focus:border-teal-700 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
            {PHASES.map((ph) => (
              <button
                key={ph}
                type="button"
                onClick={() => setPhase(ph)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  phase === ph ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {ph === 'All' ? `All (${ALL_66_PAGES.length})` : ph.replace('Phase ', 'P').split('–')[0].trim()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Master Split View */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left List of Pages */}
        <div className="lg:col-span-5">
          <div className="max-h-[700px] divide-y divide-slate-200 overflow-y-auto rounded-xl border border-slate-200 bg-white">
            {filteredPages.map((p) => {
              const active = selectedPage.pageNumber === p.pageNumber;
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => setSelectedPage(p)}
                  className={`flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors ${
                    active ? 'bg-teal-50/80' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500 tabular-nums">
                      Page {p.pageNumber} · {p.phase}
                    </p>
                    <p className="truncate font-display text-sm font-bold text-slate-900">{p.title}</p>
                    <p className="truncate font-mono text-xs text-slate-500">{p.url}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-teal-700">Inspect</span>
                </button>
              );
            })}
            {filteredPages.length === 0 && (
              <p className="p-6 text-center text-sm text-slate-500">No pages match your filter.</p>
            )}
          </div>
        </div>

        {/* Right Copy-Paste Inspector */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-teal-800 tabular-nums">
                  Page {selectedPage.pageNumber} · {selectedPage.phase}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
                  {selectedPage.title}
                </h2>
                <p className="font-mono text-xs text-slate-500">
                  {BUSINESS.domain}
                  {selectedPage.url}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    copyText(formatPageForCopyPaste(selectedPage), `page-${selectedPage.pageNumber}`)
                  }
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-teal-800"
                >
                  {copiedId === `page-${selectedPage.pageNumber}` ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copiedId === `page-${selectedPage.pageNumber}` ? 'Copied!' : 'Copy Page Block'}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(selectedPage.url)}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                >
                  Open Live Page
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="font-semibold text-slate-800">SEO Title</p>
                <p className="mt-1 text-slate-600">{selectedPage.seoTitle}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <p className="font-semibold text-slate-800">Meta Description</p>
                <p className="mt-1 text-slate-600">{selectedPage.metaDescription}</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <p>
                <strong className="text-slate-800">Primary Keyword:</strong>{' '}
                <span className="text-slate-600">{selectedPage.primaryKeyword}</span>
              </p>
              <p>
                <strong className="text-slate-800">Secondary Keywords:</strong>{' '}
                <span className="text-slate-600">{selectedPage.secondaryKeywords.join(', ')}</span>
              </p>
              <p>
                <strong className="text-slate-800">Image Filename &amp; Alt:</strong>{' '}
                <span className="font-mono text-slate-600">{selectedPage.images[0]?.filename}</span> —{' '}
                <span className="text-slate-600">{selectedPage.images[0]?.alt}</span>
              </p>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-slate-800">
                Complete Copy-Paste Text Preview (with H1/H2/H3, FAQs &amp; JSON-LD)
              </p>
              <pre className="max-h-96 overflow-auto rounded-lg bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-200 whitespace-pre-wrap">
                {formatPageForCopyPaste(selectedPage)}
              </pre>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-xs text-slate-500">
              <span>Schema Types: {buildPageJsonLd(selectedPage)['@graph'] ? 'LocalBusiness / Service / FAQPage / Breadcrumb' : ''}</span>
              <button
                type="button"
                onClick={() =>
                  copyText(JSON.stringify(buildPageJsonLd(selectedPage), null, 2), `schema-${selectedPage.pageNumber}`)
                }
                className="font-medium text-teal-700 hover:underline"
              >
                {copiedId === `schema-${selectedPage.pageNumber}` ? 'JSON-LD Copied!' : 'Copy JSON-LD Only'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
