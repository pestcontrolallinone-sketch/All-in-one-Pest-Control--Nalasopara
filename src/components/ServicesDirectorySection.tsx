import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle, Phone } from 'lucide-react';
import { BRANCHES } from '../data/business';
import { FEATURED_SERVICE_PAGES } from '../data/featuredServices';
import {
  buildAreaWhatsAppUrl,
  detectCategoryFromText,
} from '../data/whatsappAutomation';
import { PageRecord } from '../types/seo';
import ResilientImage from './ResilientImage';

interface ServicesDirectorySectionProps {
  onNavigate: (url: string) => void;
  defaultExpandAll?: boolean;
  variant?: 'preview' | 'full';
  services?: PageRecord[];
}

type CardTab = 'overview' | 'checklist' | 'faqs';
type ServiceFilterId = 'all' | 'residential' | 'commercial' | 'treatments';

const PRIORITY_SERVICE_ORDER = [
  '/cockroach-pest-control/',
  '/bed-bug-pest-control/',
  '/termite-control/',
  '/residential-pest-control/',
  '/commercial-pest-control/',
  '/annual-maintenance-contract/',
  '/restaurant-hotel-pest-control/',
  '/office-shop-pest-control/',
  '/apartment-society-pest-control/',
  '/warehouse-industrial-pest-control/',
];

const PRIORITY_RANK = new Map<string, number>(
  PRIORITY_SERVICE_ORDER.map((url, idx) => [url, idx])
);

const RESIDENTIAL_URLS = new Set([
  '/residential-pest-control/',
  '/flat-apartment-pest-control/',
  '/bungalow-villa-pest-control/',
  '/chawl-room-pest-control/',
  '/kitchen-pest-control/',
  '/bedroom-bathroom-pest-control/',
  '/home-pest-control-amc/',
  '/cockroach-pest-control/',
  '/bed-bug-pest-control/',
  '/termite-control/',
  '/rat-rodent-control/',
  '/mosquito-control/',
  '/ant-control/',
  '/lizard-control/',
  '/spider-control/',
  '/fly-control/',
  '/general-pest-control/',
  '/bird-control-service/',
  '/sanitation-service/',
  '/annual-maintenance-contract/',
]);

const COMMERCIAL_URLS = new Set([
  '/commercial-pest-control/',
  '/annual-maintenance-contract/',
  '/restaurant-hotel-pest-control/',
  '/apartment-society-pest-control/',
  '/office-shop-pest-control/',
  '/warehouse-industrial-pest-control/',
  '/cloud-kitchen-bakery-pest-control/',
  '/hospital-clinic-pest-control/',
  '/school-college-hostel-pest-control/',
  '/factory-food-processing-pest-control/',
  '/shopping-mall-supermarket-pest-control/',
  '/bank-corporate-office-pest-control/',
  '/banquet-marriage-hall-pest-control/',
  '/gym-salon-spa-pest-control/',
  '/lodge-guest-house-resort-pest-control/',
  '/temple-community-hall-pest-control/',
  '/pre-post-construction-termite-treatment/',
  '/rat-rodent-control/',
  '/sanitation-service/',
]);

const FILTER_TABS: { id: ServiceFilterId; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'residential', label: 'Residential & Home' },
  { id: 'commercial', label: 'Commercial, Hotel & AMC' },
  { id: 'treatments', label: 'Pest Treatments' },
];

const TOTAL_SERVICE_COUNT = 36;
const PREVIEW_SERVICE_COUNT = 3;

export default function ServicesDirectorySection({
  onNavigate,
  defaultExpandAll = false,
  variant = 'full',
  services,
}: ServicesDirectorySectionProps) {
  const [showAllCards, setShowAllCards] = useState(variant === 'full');
  const [allServices, setAllServices] = useState<PageRecord[] | null>(services ?? null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    (services ?? FEATURED_SERVICE_PAGES).forEach((svc) => {
      initial[svc.url] = defaultExpandAll;
    });
    return initial;
  });

  const [activeTabs, setActiveTabs] = useState<Record<string, CardTab>>({});
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<ServiceFilterId>('all');

  useEffect(() => {
    if (!allServices) {
      let cancelled = false;
      setLoadingMore(true);
      import('../data/servicePages')
        .then((mod) => {
          if (!cancelled) {
            setAllServices(mod.SERVICE_PAGES);
            if (defaultExpandAll) {
              const nextExpanded: Record<string, boolean> = {};
              mod.SERVICE_PAGES.forEach((svc) => {
                nextExpanded[svc.url] = true;
              });
              setExpandedCards(nextExpanded);
            }
          }
        })
        .catch(() => {
          // Keep featured services visible if dynamic chunk fails
        })
        .finally(() => {
          if (!cancelled) setLoadingMore(false);
        });
      return () => {
        cancelled = true;
      };
    }
  }, [allServices, defaultExpandAll]);

  const rawPool = allServices ?? FEATURED_SERVICE_PAGES;
  const servicePool = [...rawPool].sort((a, b) => {
    const ra = PRIORITY_RANK.has(a.url) ? (PRIORITY_RANK.get(a.url) as number) : 999;
    const rb = PRIORITY_RANK.has(b.url) ? (PRIORITY_RANK.get(b.url) as number) : 999;
    return ra - rb;
  });
  const totalCount = allServices ? allServices.length : TOTAL_SERVICE_COUNT;

  const filteredPool = servicePool.filter((svc) => {
    if (activeFilter === 'residential') return RESIDENTIAL_URLS.has(svc.url);
    if (activeFilter === 'commercial') return COMMERCIAL_URLS.has(svc.url);
    if (activeFilter === 'treatments') {
      return ![
        '/residential-pest-control/',
        '/commercial-pest-control/',
        '/annual-maintenance-contract/',
        '/restaurant-hotel-pest-control/',
        '/apartment-society-pest-control/',
        '/office-shop-pest-control/',
        '/warehouse-industrial-pest-control/',
        '/cloud-kitchen-bakery-pest-control/',
        '/hospital-clinic-pest-control/',
        '/school-college-hostel-pest-control/',
        '/factory-food-processing-pest-control/',
        '/shopping-mall-supermarket-pest-control/',
        '/bank-corporate-office-pest-control/',
        '/banquet-marriage-hall-pest-control/',
        '/gym-salon-spa-pest-control/',
        '/lodge-guest-house-resort-pest-control/',
        '/temple-community-hall-pest-control/',
        '/flat-apartment-pest-control/',
        '/bungalow-villa-pest-control/',
        '/chawl-room-pest-control/',
        '/kitchen-pest-control/',
        '/bedroom-bathroom-pest-control/',
        '/home-pest-control-amc/',
      ].includes(svc.url);
    }
    return true;
  });

  const visibleServices =
    variant === 'preview' && !showAllCards && activeFilter === 'all'
      ? filteredPool.slice(0, PREVIEW_SERVICE_COUNT)
      : filteredPool;

  const allExpanded = visibleServices.every((svc) => expandedCards[svc.url]);

  const handleToggleAll = () => {
    const nextState = !allExpanded;
    const updated: Record<string, boolean> = { ...expandedCards };
    visibleServices.forEach((svc) => {
      updated[svc.url] = nextState;
    });
    setExpandedCards(updated);
  };

  const toggleCard = (url: string) => {
    setExpandedCards((prev) => ({ ...prev, [url]: !prev[url] }));
  };

  const setCardTab = (url: string, tab: CardTab) => {
    setActiveTabs((prev) => ({ ...prev, [url]: tab }));
    setExpandedCards((prev) => ({ ...prev, [url]: true }));
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <div className="space-y-2">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <p className="text-sm text-slate-600">
            Showing <span className="font-semibold text-slate-900 tabular-nums">{visibleServices.length}</span> of{' '}
            <span className="font-semibold text-slate-900 tabular-nums">{totalCount}</span> specialized pest treatments with inspection steps &amp; safety FAQs.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {variant === 'preview' && activeFilter === 'all' && (
            <button
              type="button"
              onClick={() => setShowAllCards((prev) => !prev)}
              disabled={loadingMore}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
            >
              {loadingMore
                ? 'Loading Services...'
                : showAllCards
                  ? `Show Top ${PREVIEW_SERVICE_COUNT} Services`
                  : `Show All ${totalCount} Services`}
            </button>
          )}
          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {allExpanded ? 'Collapse Details' : 'Expand Guides & FAQs'}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-150 ${allExpanded ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleServices.map((svc, idx) => (
          <ServiceShowcaseCard
            key={svc.url}
            svc={svc}
            index={idx}
            isExpanded={Boolean(expandedCards[svc.url])}
            activeTab={activeTabs[svc.url] || 'overview'}
            openFaqKey={openFaqKey}
            onToggleExpand={() => toggleCard(svc.url)}
            onSelectTab={(tab) => setCardTab(svc.url, tab)}
            onToggleFaq={(key) => setOpenFaqKey((prev) => (prev === key ? null : key))}
            onNav={handleNav}
          />
        ))}
      </div>

      {variant === 'preview' && activeFilter === 'all' && (
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setShowAllCards((prev) => !prev)}
            disabled={loadingMore}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 whitespace-nowrap cursor-pointer disabled:opacity-70"
          >
            {loadingMore
              ? 'Loading Services...'
              : showAllCards
                ? `Show Top ${PREVIEW_SERVICE_COUNT} Services`
                : `Show All ${totalCount} Services`}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ${showAllCards ? 'rotate-180' : ''}`}
            />
          </button>
        </div>
      )}
    </div>
  );
}

interface ServiceShowcaseCardProps {
  svc: PageRecord;
  index: number;
  isExpanded: boolean;
  activeTab: CardTab;
  openFaqKey: string | null;
  onToggleExpand: () => void;
  onSelectTab: (tab: CardTab) => void;
  onToggleFaq: (key: string) => void;
  onNav: (e: React.MouseEvent<HTMLAnchorElement>, url: string) => void;
}

function ServiceShowcaseCard({
  svc,
  index,
  isExpanded,
  activeTab,
  openFaqKey,
  onToggleExpand,
  onSelectTab,
  onToggleFaq,
  onNav,
}: ServiceShowcaseCardProps) {
  const prepBullets = svc.serviceMeta?.preparationSteps || [];
  const afterBullets = svc.serviceMeta?.aftercareSteps || [];
  const primarySection = svc.sections[0];
  const branch = BRANCHES[svc.primaryBranchId];

  return (
    <article className="premium-surface flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-gold-400/70">
      <div>
        <a
          href={svc.url}
          onClick={(e) => onNav(e, svc.url)}
          className="block overflow-hidden border-b border-slate-200 bg-slate-100"
        >
          <ResilientImage
            image={svc.images[0]}
            borderless={true}
            className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 hover:scale-[1.02]"
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px"
            showCaption={false}
          />
        </a>

        <div className="p-5 space-y-3.5">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-gold-700 tabular-nums">
              {String(index + 1).padStart(2, '0')} · {svc.serviceMeta?.recommendedFor.slice(0, 3).join(' · ')}
            </p>
            <h3 className="font-display text-xl font-bold text-slate-900">
              <a
                href={svc.url}
                onClick={(e) => onNav(e, svc.url)}
                className="hover:text-teal-700"
              >
                {svc.title}
              </a>
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">{svc.leadSummary}</p>
          </div>

          {/* Expandable guides control */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3">
            {isExpanded ? (
              <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
                {(
                  [
                    { id: 'overview', label: 'Process & Safety' },
                    { id: 'checklist', label: 'Prep & Aftercare' },
                    { id: 'faqs', label: `FAQs (${svc.faqs.length})` },
                  ] as { id: CardTab; label: string }[]
                ).map((tab) => {
                  const isSelected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSelectTab(tab.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        isSelected
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="text-xs text-slate-500">
                Process, Safety &amp; FAQs ({svc.faqs.length})
              </span>
            )}

            <button
              type="button"
              onClick={onToggleExpand}
              className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isExpanded ? 'Hide details' : 'Show content'}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${isExpanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>

          {isExpanded && (
            <div className="space-y-4 border-t border-slate-200 pt-4 text-sm">
              {activeTab === 'overview' && (
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Quick Summary
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-700">{svc.aeoDirectAnswer}</p>
                  </div>

                  {primarySection?.paragraphs[0] && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Why Infestations Occur
                      </p>
                      <p className="mt-1 leading-relaxed text-slate-600">
                        {primarySection.paragraphs[0]}
                      </p>
                    </div>
                  )}

                  {svc.serviceMeta && (
                    <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Inspection Focus</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {svc.serviceMeta.inspectionFocus}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-900">Treatment Method</p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {svc.serviceMeta.treatmentApproach}
                        </p>
                      </div>
                    </div>
                  )}

                  {primarySection?.paragraphs[1] && (
                    <div className="border-t border-slate-100 pt-3">
                      <p className="text-xs font-semibold text-slate-900">
                        Household &amp; Pet Safety Guidance
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {primarySection.paragraphs[1]}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'checklist' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      Before Visit (Preparation)
                    </p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600">
                      {prepBullets.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-900">
                      After Treatment (Aftercare)
                    </p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-600">
                      {afterBullets.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'faqs' && (
                <div className="divide-y divide-slate-200 border-y border-slate-200">
                  {svc.faqs.map((faq, fIdx) => {
                    const key = `${svc.url}::${fIdx}`;
                    const faqOpen = openFaqKey === key;
                    return (
                      <div key={faq.question}>
                        <button
                          type="button"
                          onClick={() => onToggleFaq(key)}
                          className="flex w-full items-center justify-between gap-3 py-2.5 text-left text-xs font-semibold text-slate-900 hover:text-teal-700"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-150 ${
                              faqOpen ? 'rotate-180 text-teal-700' : ''
                            }`}
                          />
                        </button>
                        {faqOpen && (
                          <p className="pb-3 text-xs leading-relaxed text-slate-600">{faq.answer}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Clean Card Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/60 px-6 py-3.5">
        <a
          href={svc.url}
          onClick={(e) => onNav(e, svc.url)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
        >
          Open full service page
          <ArrowRight className="h-3.5 w-3.5" />
        </a>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${branch.phoneDigits}`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 tabular-nums"
          >
            <Phone className="h-3 w-3 text-teal-700" />
            Call
          </a>
          <a
            href={buildAreaWhatsAppUrl({
              branchId: branch.id,
              serviceName: svc.title,
              category: detectCategoryFromText(`${svc.url} ${svc.title}`) || undefined,
              pagePath: svc.url,
            })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-800 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3 w-3" />
            Book on WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
