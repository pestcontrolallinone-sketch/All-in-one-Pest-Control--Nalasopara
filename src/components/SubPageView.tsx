import { type ComponentType, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  User,
} from 'lucide-react';
import { BRANCHES, BUSINESS, FOUNDER, getResponsiveImageMeta, makeImageSpec } from '../data/business';
import { getCityFamousAreas, getRealCityAreaNames } from '../data/locationPages';
import { SERVICE_PAGES } from '../data/servicePages';
import { REGION_GROUP_TABS, RegionGroupId, SERVICE_REGIONS } from '../data/serviceRegions';
import { BLOG_POSTS } from '../data/blogPosts';
import { getPageDates } from '../data/pageDates';
import {
  buildAreaWhatsAppUrl,
  detectCategoryFromText,
} from '../data/whatsappAutomation';
import { PageRecord } from '../types/seo';
import ResilientImage from './ResilientImage';
import ProtectedEmailLink from './ProtectedEmailLink';
import InspectionForm from './InspectionForm';
import FeedbackForm from './FeedbackForm';
import FaqAccordion from './FaqAccordion';
import ServicesDirectorySection from './ServicesDirectorySection';
import SocialProfilesSection from './SocialProfilesSection';
import GallerySection from './GallerySection';
import NalasoparaReviewsCarousel from './NalasoparaReviewsCarousel';
import BeforeAfterShowcase, { BeforeAfterServiceId } from './BeforeAfterShowcase';

interface BranchMapProps {
  initialBranchId?: 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
  singleBranchOnly?: boolean;
  onNavigate?: (url: string) => void;
}

interface SubPageViewProps {
  page: PageRecord;
  onNavigate: (url: string) => void;
}

export default function SubPageView({ page, onNavigate }: SubPageViewProps) {
  const [blogFilter, setBlogFilter] = useState<'All' | 'Service Guide' | 'Local Hygiene Guide'>('All');
  const [regionGroup, setRegionGroup] = useState<'all' | RegionGroupId>('all');
  const [areaSearch, setAreaSearch] = useState('');
  const [selectedCityArea, setSelectedCityArea] = useState<string>('');
  const [bookingMode, setBookingMode] = useState<'residential' | 'commercial'>('residential');
  const [BranchMapComp, setBranchMapComp] = useState<ComponentType<BranchMapProps> | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const q = new URLSearchParams(window.location.search).get('q') || '';
      if (q) setAreaSearch(q);
    }
  }, []);

  useEffect(() => {
    const needsMap =
      page.url === '/branches/' ||
      page.url === '/contact-us/' ||
      page.phase === 'Phase 2 – Branch Pages';
    if (!needsMap || BranchMapComp) return;
    let cancelled = false;
    import('./BranchMapSection')
      .then((mod) => {
        if (!cancelled) setBranchMapComp(() => mod.default);
      })
      .catch(() => {
        // Keep static branch details visible if map chunk fails on flaky network
      });
    return () => {
      cancelled = true;
    };
  }, [page.url, page.phase, BranchMapComp]);

  const branch = BRANCHES[page.primaryBranchId];
  const pageDates = getPageDates(page.url);
  const cityFamousAreas = page.locationMeta ? getCityFamousAreas(page.url) : [];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  const handleSelectFamousArea = (areaLabel: string) => {
    setSelectedCityArea(`${areaLabel}, ${page.locationMeta?.cityOrArea || ''}`);
    const formEl = document.getElementById('city-booking-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookMode = (mode: 'residential' | 'commercial') => {
    setBookingMode(mode);
    const formEl = document.getElementById('city-booking-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAreaSearchChange = (value: string) => {
    setAreaSearch(value);
    if (typeof window !== 'undefined') {
      const nextUrl = value.trim()
        ? `${window.location.pathname}?q=${encodeURIComponent(value.trim())}`
        : window.location.pathname;
      window.history.replaceState({}, '', nextUrl);
    }
  };

  const filteredBlogs = BLOG_POSTS.filter((post) =>
    blogFilter === 'All' ? true : post.category === blogFilter
  );

  const searchQ = areaSearch.trim().toLowerCase();
  const filteredRegions = SERVICE_REGIONS.filter((reg) => {
    if (regionGroup !== 'all' && reg.group !== regionGroup) return false;
    if (!searchQ) return true;
    return (
      reg.regionName.toLowerCase().includes(searchQ) ||
      reg.summary.toLowerCase().includes(searchQ) ||
      reg.localities.some((loc) => loc.label.toLowerCase().includes(searchQ))
    );
  });

  const matchedServicesForSearch = searchQ
    ? SERVICE_PAGES.filter(
        (svc) =>
          svc.title.toLowerCase().includes(searchQ) ||
          svc.primaryKeyword.toLowerCase().includes(searchQ) ||
          svc.leadSummary.toLowerCase().includes(searchQ)
      ).slice(0, 6)
    : [];

  const matchedBlogsForSearch = searchQ
    ? BLOG_POSTS.filter(
        (post) =>
          post.h1.toLowerCase().includes(searchQ) ||
          post.primaryKeyword.toLowerCase().includes(searchQ) ||
          post.aeoSummary.toLowerCase().includes(searchQ)
      ).slice(0, 4)
    : [];

  return (
    <div className="pb-20">
      {/* Breadcrumb & Page Header */}
      <section className="border-b border-slate-200 bg-white pt-8 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="hover:text-teal-700 hover:underline underline-offset-4"
            >
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            {page.locationMeta ? (
              <>
                <a
                  href="/service-areas/"
                  onClick={(e) => handleNav(e, '/service-areas/')}
                  className="hover:text-teal-700 hover:underline underline-offset-4"
                >
                  Service Areas
                </a>
                <ChevronRight className="h-3.5 w-3.5" />
                {page.locationMeta.parentCityUrl && page.locationMeta.parentCityName && (
                  <>
                    <a
                      href={page.locationMeta.parentCityUrl}
                      onClick={(e) => handleNav(e, page.locationMeta!.parentCityUrl!)}
                      className="hover:text-teal-700 hover:underline underline-offset-4"
                    >
                      {page.locationMeta.parentCityName}
                    </a>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </>
                )}
              </>
            ) : (
              <>
                <span>{page.phase}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </>
            )}
            <span className="font-medium text-slate-800">{page.title}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="flex flex-col space-y-5 lg:col-span-7">
              <div className="space-y-4">
                <p className="text-xs font-medium text-teal-800">
                  {page.availabilityNote}
                </p>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {page.h1}
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-slate-600">{page.leadSummary}</p>
              </div>

              {/* AEO / AI Overview Direct Answer Box */}
              <div data-aio-summary="true" className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-700">
                  <span>Quick Answer · Open 24/7 (Mon–Sun)</span>
                  <div className="flex flex-wrap items-center gap-2">
                    {(Boolean(page.serviceMeta) || Boolean(page.locationMeta) || page.url === '/our-process/' || page.url === '/safety-guidelines/') && (
                      <>
                        <a
                          href="/owner-vivek-kumar-jha/"
                          onClick={(e) => handleNav(e, '/owner-vivek-kumar-jha/')}
                          className="text-slate-600 hover:text-teal-800 hover:underline underline-offset-2"
                        >
                          Reviewed by Vivek Kumar Jha (Founder)
                        </a>
                        <span aria-hidden="true" className="text-slate-300">·</span>
                      </>
                    )}
                    <time dateTime={pageDates.dateModified} className="text-teal-800">
                      Updated {pageDates.displayModified}
                    </time>
                  </div>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{page.aeoDirectAnswer}</p>
              </div>

              {/* Direct Call, WhatsApp & City Booking Jump CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`tel:${branch.phoneDigits}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4" />
                  Call {branch.shortName}: {branch.phone}
                </a>
                <a
                  href={buildAreaWhatsAppUrl({
                    branchId: branch.id,
                    areaName: page.locationMeta?.cityOrArea,
                    dispatchType: page.locationMeta?.dispatchType,
                    serviceName: page.serviceMeta ? page.title : undefined,
                    category: detectCategoryFromText(`${page.url} ${page.title}`) || undefined,
                    pagePath: page.url,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-teal-700" />
                  WhatsApp Branch
                </a>
                {page.locationMeta ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleBookMode('residential')}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-teal-700/30 bg-teal-50/80 px-4 py-2.5 text-sm font-semibold text-teal-900 hover:bg-teal-100 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book Home Pest Control
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBookMode('commercial')}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Get Commercial Contract Quote
                      <ArrowRight className="h-4 w-4 text-teal-300" />
                    </button>
                  </>
                ) : (
                  branch.googleMapsUrl && (
                    <a
                      href={branch.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <MapPin className="h-4 w-4 text-[#EA4335]" />
                      Google Profile ({branch.shortName})
                    </a>
                  )
                )}
              </div>

              {page.locationMeta && (
                <div className="grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4 text-xs text-slate-700 sm:grid-cols-4">
                  <div className="flex items-center gap-1.5 font-medium">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-teal-700" />
                    <span>Est. 2019 · 24/7 Desk</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" />
                    <span>Odorless Gel Options</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" />
                    <span>Upfront Inspection Quote</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" />
                    <span>Direct Branch Crew</span>
                  </div>
                </div>
              )}
            </div>

            {page.images[0] && (() => {
              const heroMeta = getResponsiveImageMeta(page.images[0].src);
              const aspectClass =
                heroMeta.width / heroMeta.height > 1.5
                  ? 'aspect-[16/9] w-full object-cover object-center'
                  : heroMeta.height > heroMeta.width
                    ? 'aspect-[3/4] w-full object-cover object-top'
                    : 'aspect-[4/3] w-full object-cover object-top';
              return (
                <div className="flex flex-col lg:col-span-5">
                  <ResilientImage
                    image={page.images[0]}
                    priority={true}
                    sizes="(max-width: 1024px) 92vw, 500px"
                    className={aspectClass}
                    showCaption={true}
                  />
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto mt-12 max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        {/* Specialized Layout: /branches/ */}
        {page.url === '/branches/' && (
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {Object.values(BRANCHES).map((b) => {
              const officePhoto =
                b.id === 'nalasopara'
                  ? makeImageSpec(
                      'nalasoparaOffice',
                      'all-in-one-pest-control-nalasopara-office-signboard.jpg',
                      'All In One Pest Control Nalasopara Branch office storefront and signboard displaying +91 7250384494',
                      'Verified Office & Signboard – Nalasopara Branch'
                    )
                  : b.id === 'vasai'
                    ? makeImageSpec(
                        'vasaiOffice',
                        'all-in-one-pest-control-vasai-office-signboard.jpg',
                        'All In One Pest Control Vasai Branch office storefront and signboard displaying +91 85418 12412',
                        'Verified Office & Signboard – Vasai Branch'
                      )
                    : b.id === 'virar'
                      ? makeImageSpec(
                          'virarOffice',
                          'all-in-one-pest-control-virar-office-signboard.jpg',
                          'All In One Pest Control Virar East Branch shopfront and signboard displaying +91 9031917407 and Vrindavan Complex Sahakar Nagar address',
                          'Verified Office & Signboard – Virar Branch'
                        )
                      : makeImageSpec(
                          'naigaonOffice',
                          'all-in-one-pest-control-naigaon-office-signboard.jpg',
                          'All In One Pest Control Naigaon East Branch shopfront and signboard displaying +91 9650816145 and Rashmi Star City address',
                          'Verified Office & Signboard – Naigaon Branch'
                        );

              return (
                <div
                  key={b.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div>
                    {officePhoto && (
                      <div
                        className={`border-b border-slate-200 bg-slate-100 ${
                          b.id === 'nalasopara' ? 'flex aspect-[4/3] items-center justify-center' : ''
                        }`}
                      >
                        <ResilientImage
                          image={officePhoto}
                          borderless={true}
                          sizes="(max-width: 1024px) 92vw, 580px"
                          className={
                            b.id === 'nalasopara'
                              ? 'aspect-[16/9] w-full object-cover'
                              : 'aspect-[4/3] w-full object-cover'
                          }
                          showCaption={false}
                        />
                      </div>
                    )}
                    <div className="space-y-3 p-6">
                      <p className="text-xs font-medium text-teal-800">
                        {b.id === 'nalasopara' ? 'Verified Main Branch' : 'Verified Branch'} · Sole Owner:{' '}
                        {BUSINESS.ownerName}
                      </p>
                      <h2 className="font-display text-xl font-bold text-slate-900">{b.name}</h2>
                      <p className="text-sm leading-relaxed text-slate-600">{b.address}</p>
                      <p className="text-xs text-slate-500">Coverage: {b.coverageSummary}</p>
                      <p className="text-xs text-slate-500">{b.hours}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 border-t border-slate-100 px-6 py-4">
                    <a
                      href={`tel:${b.phoneDigits}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 tabular-nums"
                    >
                      <Phone className="h-4 w-4" />
                      {b.phone}
                    </a>
                    <a
                      href={b.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                    >
                      <MapPin className="h-4 w-4 text-[#EA4335]" />
                      Google Profile
                    </a>
                    <a
                      href={`/branches/${b.id}/`}
                      onClick={(e) => handleNav(e, `/branches/${b.id}/`)}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50"
                    >
                      Branch Details
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {page.url === '/branches/' &&
          (BranchMapComp ? (
            <BranchMapComp onNavigate={onNavigate} />
          ) : (
            <div className="flex h-[540px] items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-xs font-medium text-slate-600">
              Loading branch locations map...
            </div>
          ))}

        {/* Specialized Layout: Individual Branch Pages (/branches/nalasopara/, etc.) */}
        {page.phase === 'Phase 2 – Branch Pages' &&
          (BranchMapComp ? (
            <BranchMapComp
              initialBranchId={page.primaryBranchId}
              singleBranchOnly={true}
              onNavigate={onNavigate}
            />
          ) : (
            <div className="flex h-[540px] items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-xs font-medium text-slate-600">
              Loading branch location map...
            </div>
          ))}

        {/* Specialized Layout: /contact-us/ (All 4 Branches Full Directory + Interactive Map) */}
        {page.url === '/contact-us/' && (
          <section className="space-y-8">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-teal-800">
                All Four Branches Under Sole Owner {BUSINESS.ownerName} · Email:{' '}
                <ProtectedEmailLink className="font-semibold text-teal-800 hover:underline" />
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                Branch Offices, Addresses, Phone Numbers &amp; Email ID
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {Object.values(BRANCHES).map((b) => (
                <div
                  key={b.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-medium text-teal-800">
                          Verified Branch · {BUSINESS.ownerName}
                        </p>
                        <h3 className="mt-0.5 font-display text-xl font-bold text-slate-900">
                          {b.name}
                        </h3>
                      </div>
                      <a
                        href={`/branches/${b.id}/`}
                        onClick={(e) => handleNav(e, `/branches/${b.id}/`)}
                        className="text-xs font-semibold text-teal-700 hover:underline whitespace-nowrap shrink-0"
                      >
                        Branch Page →
                      </a>
                    </div>

                    <div className="space-y-2 text-sm text-slate-600">
                      <p className="flex items-start gap-2">
                        <MapPin className="mt-1 h-4 w-4 shrink-0 text-teal-700" />
                        <span>{b.address}</span>
                      </p>
                      <p className="flex items-center gap-2 tabular-nums">
                        <Phone className="h-4 w-4 shrink-0 text-teal-700" />
                        <a
                          href={`tel:${b.phoneDigits}`}
                          className="font-semibold text-slate-900 hover:text-teal-700"
                        >
                          {b.phone}
                        </a>
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="h-4 w-4 shrink-0 text-teal-700" />
                        <ProtectedEmailLink className="font-medium text-slate-800 hover:text-teal-700" />
                      </p>
                    </div>

                    <p className="text-xs text-slate-500">
                      Hours: {b.hours} · Coverage: {b.coverageSummary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2 border-t border-slate-100">
                    <a
                      href={`tel:${b.phoneDigits}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 whitespace-nowrap shrink-0 tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call {b.phone}
                    </a>
                    <a
                      href={buildAreaWhatsAppUrl({
                        branchId: b.id,
                        areaName: b.name,
                        pagePath: `/branches/${b.id}/`,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-teal-700" />
                      WhatsApp
                    </a>
                    {b.googleMapsUrl && (
                      <a
                        href={b.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        <MapPin className="h-3.5 w-3.5 text-[#EA4335]" />
                        Google Profile
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {BranchMapComp ? (
              <BranchMapComp onNavigate={onNavigate} />
            ) : (
              <div className="flex h-[540px] items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-xs font-medium text-slate-600">
                Loading branch locations map...
              </div>
            )}
          </section>
        )}

        {/* Specialized Layout: /pest-control-services/ */}
        {page.url === '/pest-control-services/' && (
          <section className="space-y-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
              Complete Directory of {SERVICE_PAGES.length} Pest Control Treatments
            </h2>
            <ServicesDirectorySection
              onNavigate={onNavigate}
              defaultExpandAll={false}
              services={SERVICE_PAGES}
            />
          </section>
        )}

        {/* Specialized Layout: /service-areas/ */}
        {page.url === '/service-areas/' && (
          <section className="space-y-8">
            <div className="space-y-4">
              <div className="relative max-w-xl">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={areaSearch}
                  onChange={(e) => handleAreaSearchChange(e.target.value)}
                  aria-label="Search any Nalasopara, Vasai, Virar, Naigaon, Mira Road, Mumbai, Thane, or service keyword"
                  placeholder="Search city, area or pest service (e.g., Shanti Nagar, Termite, Cockroach, Bed Bug)..."
                  className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-900 focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20 focus:outline-none"
                />
              </div>

              <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                {REGION_GROUP_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRegionGroup(tab.id)}
                    className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      regionGroup === tab.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {searchQ && (matchedServicesForSearch.length > 0 || matchedBlogsForSearch.length > 0) && (
              <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-5 space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                  Matching Pest Services &amp; Guides for “{areaSearch.trim()}”
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {matchedServicesForSearch.map((svc) => (
                    <a
                      key={svc.url}
                      href={svc.url}
                      onClick={(e) => handleNav(e, svc.url)}
                      className="rounded-lg border border-slate-200 bg-white p-3.5 transition-colors hover:border-teal-600"
                    >
                      <p className="text-xs font-semibold text-teal-800">Service Guide</p>
                      <p className="mt-0.5 text-sm font-bold text-slate-900">{svc.title}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">{svc.leadSummary}</p>
                    </a>
                  ))}
                  {matchedBlogsForSearch.map((post) => (
                    <a
                      key={post.url}
                      href={post.url}
                      onClick={(e) => handleNav(e, post.url)}
                      className="rounded-lg border border-slate-200 bg-white p-3.5 transition-colors hover:border-teal-600"
                    >
                      <p className="text-xs font-semibold text-slate-500">{post.category}</p>
                      <p className="mt-0.5 text-sm font-bold text-slate-900">{post.h1}</p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">{post.aeoSummary}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {filteredRegions.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center space-y-3">
                <p className="text-base font-semibold text-slate-900">
                  No listed locality matched “{areaSearch}”.
                </p>
                <p className="text-sm text-slate-600">
                  We still accept enquiries for surrounding areas in Vasai-Virar, Palghar, Thane &amp; Mumbai. Call{' '}
                  <a href="tel:917250384494" className="font-mono font-semibold text-teal-700 underline tabular-nums">
                    +91 7250384494
                  </a>{' '}
                  to check technician arrival timing at your address.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    handleAreaSearchChange('');
                    setRegionGroup('all');
                  }}
                  className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-200 cursor-pointer"
                >
                  Reset search &amp; filters
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredRegions.map((reg) => {
                  const regBranch = BRANCHES[reg.branchId];
                  const matchedLocalities = reg.localities.filter(
                    (loc) =>
                      !searchQ ||
                      reg.regionName.toLowerCase().includes(searchQ) ||
                      loc.label.toLowerCase().includes(searchQ)
                  );
                  const shownLocalities = searchQ ? matchedLocalities : matchedLocalities.slice(0, 6);
                  const extraLocCount = matchedLocalities.length - shownLocalities.length;

                  return (
                    <article
                      key={reg.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        <div className="flex items-center border-b border-slate-200 bg-slate-100 lg:col-span-4 lg:border-r lg:border-b-0">
                          <ResilientImage
                            image={reg.image}
                            borderless={true}
                            showCaption={false}
                            sizes="(max-width: 1024px) 92vw, 380px"
                            className="aspect-[4/3] w-full object-cover object-top"
                          />
                        </div>

                        <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-8">
                          <div>
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                <span className="font-mono font-semibold text-teal-800 tabular-nums">
                                  City {reg.number}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {reg.isSameDayLocal
                                    ? 'Same-Day Local Branch (Open 24/7)'
                                    : 'Priority Scheduled Route (Open 24/7)'}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-slate-700 tabular-nums">
                                  {regBranch.name}: {regBranch.phone}
                                </span>
                              </div>
                              <a
                                href={reg.hubUrl}
                                onClick={(e) => handleNav(e, reg.hubUrl)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-teal-700 underline underline-offset-4 whitespace-nowrap shrink-0"
                              >
                                Open {reg.regionName} Page →
                              </a>
                            </div>

                            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                              <a
                                href={reg.hubUrl}
                                onClick={(e) => handleNav(e, reg.hubUrl)}
                                className="hover:text-teal-700 transition-colors"
                              >
                                Pest Control {reg.regionName}
                              </a>
                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-slate-600">
                              {reg.summary}
                            </p>

                            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3 text-xs">
                              <span className="font-semibold text-slate-700">Covered Areas:</span>
                              {shownLocalities.map((loc) => (
                                <a
                                  key={`${reg.id}-${loc.label}`}
                                  href={loc.url}
                                  onClick={(e) => handleNav(e, loc.url)}
                                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-800 transition-colors hover:border-teal-600 hover:bg-white hover:text-teal-700"
                                >
                                  {loc.label}
                                </a>
                              ))}
                              {extraLocCount > 0 && (
                                <a
                                  href={reg.hubUrl}
                                  onClick={(e) => handleNav(e, reg.hubUrl)}
                                  className="font-semibold text-teal-800 hover:underline"
                                >
                                  +{extraLocCount} more
                                </a>
                              )}
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                            <a
                              href={`tel:${regBranch.phoneDigits}`}
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 tabular-nums"
                            >
                              Call {regBranch.shortName}: {regBranch.phone}
                            </a>
                            <a
                              href={buildAreaWhatsAppUrl({
                                branchId: regBranch.id,
                                areaName: reg.regionName,
                                dispatchType: reg.isSameDayLocal
                                  ? 'Same-Day Local Branch Dispatch'
                                  : 'Priority Scheduled Dispatch',
                                pagePath: reg.hubUrl,
                              })}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                            >
                              WhatsApp Branch
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Specialized Layout: /blog/ */}
        {page.url === '/blog/' && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Original Service &amp; Locality Guides ({filteredBlogs.length})
              </h2>
              <div className="flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                {(['All', 'Service Guide', 'Local Hygiene Guide'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setBlogFilter(tab)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      blogFilter === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredBlogs.map((post) => {
                const isFeatured = post.id === 'happy-new-year-2027';
                return (
                  <a
                    key={post.id}
                    href={post.url}
                    onClick={(e) => handleNav(e, post.url)}
                    className={`premium-surface group overflow-hidden rounded-xl border bg-white transition-colors hover:border-gold-400/70 ${
                      isFeatured
                        ? 'border-gold-400/45 md:col-span-2 grid grid-cols-1 md:grid-cols-12'
                        : 'border-slate-200 flex flex-col justify-between'
                    }`}
                  >
                    <div
                      className={`overflow-hidden bg-slate-100 ${
                        isFeatured
                          ? 'md:col-span-7 border-b md:border-b-0 md:border-r border-slate-200'
                          : 'border-b border-slate-200'
                      }`}
                    >
                      <ResilientImage
                        image={post.image}
                        borderless={true}
                        showCaption={false}
                        sizes={
                          isFeatured
                            ? '(max-width: 768px) 92vw, 680px'
                            : '(max-width: 768px) 92vw, 560px'
                        }
                        className={`${
                          isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'
                        } h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]`}
                      />
                    </div>
                    <div
                      className={`flex flex-col justify-between p-6 ${
                        isFeatured ? 'md:col-span-5 md:p-8' : 'flex-1'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-gold-700">
                            {isFeatured ? 'Featured · ' : ''}
                            {post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{post.publishedDate}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <h3
                          className={`font-display font-bold text-slate-900 group-hover:text-teal-800 ${
                            isFeatured ? 'text-xl sm:text-2xl' : 'text-lg'
                          }`}
                        >
                          {post.h1}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-600">{post.aeoSummary}</p>
                      </div>
                      <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 group-hover:text-teal-700">
                        {isFeatured ? 'Open Wishes & 2027 Guide' : 'Read complete article'}{' '}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {/* Specialized Layout: /gallery/ */}
        {page.url === '/gallery/' && (
          <section className="space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-teal-800">
                Branch Office, Treatment Execution &amp; Service Areas
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Field Inspection, Branches &amp; Area Highlights
              </h2>
            </div>
            <GallerySection onNavigate={onNavigate} variant="full" />
          </section>
        )}

        {/* Specialized Layout: Founder Profile Card on /about-us/ and /owner-vivek-kumar-jha/ */}
        {(page.url === '/about-us/' || page.url === '/owner-vivek-kumar-jha/') && (
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                  {(() => {
                    const founderMeta = getResponsiveImageMeta(FOUNDER.photo);
                    return (
                      <img
                        src={FOUNDER.photo}
                        srcSet={founderMeta.srcSet}
                        sizes="(max-width: 1024px) 92vw, 340px"
                        alt={`${FOUNDER.name} – ${FOUNDER.designation}`}
                        title={`${FOUNDER.name} – ${FOUNDER.designation}`}
                        width={founderMeta.width}
                        height={founderMeta.height}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[3/4] w-full object-cover object-top"
                      />
                    );
                  })()}
                  <div className="border-t border-slate-200 bg-slate-50 px-4 py-3">
                    <p className="font-display text-base font-bold text-slate-900">{FOUNDER.name}</p>
                    <p className="mt-0.5 text-xs font-medium text-teal-800">{FOUNDER.designation}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-8">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-teal-800">Founder Profile &amp; Leadership</p>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    About the Founder – {FOUNDER.name}
                  </h2>
                </div>

                <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {FOUNDER.bioParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 space-y-4">
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
                    Founder Details
                  </h3>
                  <dl className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <User className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Name</dt>
                        <dd className="font-semibold text-slate-900">{FOUNDER.name}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <User className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Designation</dt>
                        <dd className="font-semibold text-slate-900">{FOUNDER.designation}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Current Residence</dt>
                        <dd className="font-medium text-slate-800">{FOUNDER.currentResidence}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Hometown</dt>
                        <dd className="font-medium text-slate-800">{FOUNDER.hometown}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Education</dt>
                        <dd className="font-medium text-slate-800">{FOUNDER.education}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Globe className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <div>
                        <dt className="text-xs font-medium text-slate-500">Company &amp; Website</dt>
                        <dd className="font-medium text-slate-800">
                          {FOUNDER.company} ·{' '}
                          <a
                            href="/"
                            onClick={(e) => handleNav(e, '/')}
                            className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
                          >
                            {FOUNDER.website}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Core Prose Sections (H2 / H3) */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {(() => {
              const visibleSections = page.sections.filter(
                (sec) =>
                  !(
                    (page.url === '/about-us/' && sec.h2 === 'About the Founder – Vivek Kumar Jha') ||
                    (page.url === '/owner-vivek-kumar-jha/' &&
                      sec.h2 === 'Vision, Background & Leadership Across All Branches')
                  )
              );
              const tocItems: { id: string; label: string }[] = [
                ...visibleSections.map((s, idx) => ({ id: `sec-${idx}`, label: s.h2 })),
                ...(page.howToSteps && page.howToSteps.length > 0
                  ? [{ id: 'step-by-step', label: 'Step-by-Step Protocol' }]
                  : []),
                ...(page.comparisonTable ? [{ id: 'comparison', label: 'Comparison Guide' }] : []),
                ...(cityFamousAreas.length > 0
                  ? [{ id: 'covered-areas', label: `Covered ${page.locationMeta?.cityOrArea} Areas` }]
                  : []),
                ...(page.faqs.length > 0 ? [{ id: 'faqs', label: 'FAQs' }] : []),
              ];
              return (
                <>
                  {tocItems.length >= 3 && (
                    <nav
                      aria-label="On This Page"
                      className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        On This Page
                      </p>
                      <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium text-teal-800">
                        {tocItems.map((item) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              className="hover:text-teal-950 hover:underline underline-offset-2"
                            >
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  )}

                  {visibleSections.map((sec, idx) => (
                    <article key={sec.h2} id={`sec-${idx}`} className="space-y-4 scroll-mt-24">
                      <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                        {sec.h2}
                      </h2>
                      {sec.paragraphs.map((p, i) => (
                        <p key={i} className="text-base leading-relaxed text-slate-700">
                          {p}
                        </p>
                      ))}
                      {sec.h3Sections && (
                        <div className="mt-4 space-y-5 pt-2">
                          {sec.h3Sections.map((sub) => (
                            <div
                              key={sub.h3}
                              className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5"
                            >
                              <h3 className="font-display text-base font-bold text-slate-900">
                                {sub.h3}
                              </h3>
                              <p className="text-sm leading-relaxed text-slate-600">{sub.body}</p>
                              {sub.bullets && (
                                <ul className="mt-2 space-y-1.5 pl-5 text-sm text-slate-700 list-disc">
                                  {sub.bullets.map((b) => (
                                    <li key={b}>{b}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}

                  {page.howToSteps && page.howToSteps.length > 0 && (
                    <div
                      id="step-by-step"
                      className="rounded-xl border border-slate-200 bg-white p-6 space-y-4 scroll-mt-24"
                    >
                      <div className="space-y-1">
                        <p className="text-xs font-semibold uppercase tracking-wider text-teal-800">
                          Field Execution Steps
                        </p>
                        <h2 className="font-display text-xl font-bold text-slate-900">
                          Step-by-Step {page.title} Guide
                        </h2>
                      </div>
                      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {page.howToSteps.map((step, idx) => (
                          <li
                            key={step.name}
                            className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
                          >
                            <span className="text-xs font-mono font-bold text-teal-800 tabular-nums">
                              Step 0{idx + 1}
                            </span>
                            <h3 className="font-display text-sm font-bold text-slate-900">
                              {step.name}
                            </h3>
                            <p className="text-xs leading-relaxed text-slate-600">{step.text}</p>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {page.comparisonTable && (
                    <div
                      id="comparison"
                      data-aio-table="true"
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden scroll-mt-24"
                    >
                      <div className="border-b border-slate-200 bg-slate-50/80 px-6 py-4">
                        <h2 className="font-display text-lg font-bold text-slate-900">
                          {page.comparisonTable.caption}
                        </h2>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <caption className="sr-only">{page.comparisonTable.caption}</caption>
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-700">
                              {page.comparisonTable.headers.map((head) => (
                                <th key={head} scope="col" className="px-5 py-3">
                                  {head}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200">
                            {page.comparisonTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="hover:bg-slate-50/60">
                                {row.map((cell, cIdx) => (
                                  <td
                                    key={cIdx}
                                    className={`px-5 py-3.5 align-top ${
                                      cIdx === 0 ? 'font-semibold text-slate-900' : 'text-slate-600'
                                    }`}
                                  >
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}

            {page.url === '/owner-vivek-kumar-jha/' &&
              page.sections[0]?.h3Sections
                ?.filter((sub) => sub.h3 !== 'Founder Details')
                .map((sub) => (
                  <div key={sub.h3} className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
                    <h2 className="font-display text-xl font-bold text-slate-900">{sub.h3}</h2>
                    <p className="text-sm leading-relaxed text-slate-600">{sub.body}</p>
                    {sub.bullets && (
                      <ul className="mt-2 space-y-1.5 pl-5 text-sm text-slate-700 list-disc">
                        {sub.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

            {/* Specialized: Location Work Gallery & Local Context */}
            {page.images.length > 1 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-teal-800">Actual Treatment Work Photos</p>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Service Work &amp; Field Execution in {page.locationMeta?.cityOrArea || page.title}
                  </h2>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {page.images.slice(1).map((img) => (
                    <ResilientImage
                      key={img.filename}
                      image={img}
                      showCaption={true}
                      className="aspect-[4/3] w-full object-cover object-top"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* City Landing Page: Interactive Treatments + Famous Neighborhoods Booking Grid */}
            {page.locationMeta && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* 50% Residential Card */}
                  <div className="flex flex-col justify-between rounded-xl border border-teal-200 bg-teal-50/35 p-6 space-y-4">
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                          Residential Pest Control · Homes &amp; Flats
                        </p>
                        <h2 className="mt-1 font-display text-lg font-bold text-slate-900">
                          1RK, 1BHK, 2BHK, 3BHK, Bungalows &amp; Villas in {page.locationMeta.cityOrArea}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          Low-odor treatments for kitchens, bedrooms, bathrooms, balconies, terraces &amp; gardens — plus yearly Home Pest Control AMC.
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: 'Residential Pest Care', url: '/residential-pest-control/' },
                          { label: 'Cockroach Gel Control', url: '/cockroach-pest-control/' },
                          { label: 'Bed Bug 2-Visit Care', url: '/bed-bug-pest-control/' },
                          { label: 'Anti-Termite Drilling', url: '/termite-control/' },
                          { label: 'Rat & Rodent Control', url: '/rat-rodent-control/' },
                          { label: 'Mosquito & General', url: '/mosquito-control/' },
                          { label: 'Ant / Lizard / Spider', url: '/ant-control/' },
                          { label: 'Home Pest AMC', url: '/annual-maintenance-contract/' },
                        ].map((svc) => (
                          <a
                            key={`res-${svc.url}`}
                            href={svc.url}
                            onClick={(e) => handleNav(e, svc.url)}
                            className="group flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 hover:border-teal-600 hover:text-teal-800"
                          >
                            <span className="truncate">{svc.label}</span>
                            <ArrowRight className="h-3 w-3 shrink-0 text-teal-700" />
                          </a>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBookMode('residential')}
                      className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 cursor-pointer"
                    >
                      Book Home Pest Control
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* 50% Commercial Card */}
                  <div className="flex flex-col justify-between rounded-xl border border-slate-300 bg-slate-50 p-6 space-y-4">
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-700">
                          Commercial Pest Control · Contracts &amp; AMC
                        </p>
                        <h2 className="mt-1 font-display text-lg font-bold text-slate-900">
                          Hotels, Restaurants, Societies, Offices &amp; Industrial in {page.locationMeta.cityOrArea}
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          FSSAI-aligned audit logs &amp; monthly, quarterly or yearly AMC for kitchens, cafes, bakeries, malls, warehouses, hospitals, schools &amp; banks.
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: 'Commercial Pest Care', url: '/commercial-pest-control/' },
                          { label: 'Hotels & Restaurants', url: '/restaurant-hotel-pest-control/' },
                          { label: 'Housing Societies AMC', url: '/apartment-society-pest-control/' },
                          { label: 'Offices, Shops & Malls', url: '/office-shop-pest-control/' },
                          { label: 'Warehouses & Factories', url: '/warehouse-industrial-pest-control/' },
                          { label: 'Pre/Post Termite', url: '/pre-post-construction-termite-treatment/' },
                          { label: 'ULV Sanitation', url: '/sanitation-service/' },
                          { label: 'Monthly/Yearly AMC', url: '/annual-maintenance-contract/' },
                        ].map((svc) => (
                          <a
                            key={`com-${svc.url}`}
                            href={svc.url}
                            onClick={(e) => handleNav(e, svc.url)}
                            className="group flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-800 hover:border-slate-700 hover:text-slate-950"
                          >
                            <span className="truncate">{svc.label}</span>
                            <ArrowRight className="h-3 w-3 shrink-0 text-slate-600" />
                          </a>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBookMode('commercial')}
                      className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
                    >
                      Get Commercial Contract Quotation
                      <ArrowRight className="h-3.5 w-3.5 text-teal-300" />
                    </button>
                  </div>
                </div>

                {cityFamousAreas.length > 0 && (
                  <div id="covered-areas" className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div className="space-y-1">
                        <p className="text-xs font-medium text-teal-800">
                          Click Any Neighborhood Below to Pre-Fill Your Booking Form
                        </p>
                        <h2 className="font-display text-xl font-bold text-slate-900">
                          Famous {page.locationMeta.cityOrArea} Areas &amp; Societies We Cover ({cityFamousAreas.length})
                        </h2>
                      </div>
                      <span className="text-xs text-slate-500">
                        {page.locationMeta.dispatchType}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {cityFamousAreas.map((loc) => {
                        const isPicked = selectedCityArea.startsWith(loc.label);
                        return (
                          <div
                            key={loc.label}
                            className={`flex flex-col justify-between rounded-lg border p-3.5 transition-colors ${
                              isPicked
                                ? 'border-teal-700 bg-teal-50/70'
                                : 'border-slate-200 bg-slate-50/50 hover:border-teal-600 hover:bg-white'
                            }`}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                {loc.url ? (
                                  <a
                                    href={loc.url}
                                    onClick={(e) => handleNav(e, loc.url!)}
                                    className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-teal-700 hover:underline underline-offset-2"
                                  >
                                    <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                                    {loc.label}
                                  </a>
                                ) : (
                                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900">
                                    <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                                    {loc.label}
                                  </span>
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleSelectFamousArea(loc.label)}
                                  className="text-[11px] font-semibold text-teal-800 hover:text-teal-950 whitespace-nowrap shrink-0 cursor-pointer"
                                >
                                  Book Here →
                                </button>
                              </div>
                              <p className="mt-1 text-xs text-slate-500">{loc.landmarks}</p>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-700">{loc.tip}</p>
                            </div>
                            {loc.url && (
                              <a
                                href={loc.url}
                                onClick={(e) => handleNav(e, loc.url!)}
                                className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-teal-700 hover:underline"
                              >
                                View {loc.label} page
                                <ArrowRight className="h-3 w-3" />
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}

            {page.locationMeta && (() => {
              const areaNames = getRealCityAreaNames(page.url, 26);
              return (
                <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-teal-800">
                    <MapPin className="h-4 w-4" />
                    <span>{page.locationMeta.cityOrArea} Local Service Profile &amp; Nearby Coverage</span>
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium text-slate-500">Dispatch Schedule</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">{page.locationMeta.dispatchType}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Coordinating Branch</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                        {page.locationMeta.nearestBranchLabel}
                      </p>
                    </div>
                  </div>
                  {areaNames.length > 0 && (
                    <div className="border-t border-slate-100 pt-4 space-y-1.5">
                      <p className="text-xs font-semibold text-slate-700">
                        East, West &amp; Nearby Areas Served Around {page.locationMeta.cityOrArea}
                      </p>
                      <p className="text-xs leading-relaxed text-slate-600">
                        {areaNames.join(' · ')}
                      </p>
                    </div>
                  )}
                  {page.secondaryKeywords.length > 0 && (
                    <div className="border-t border-slate-100 pt-3 space-y-1">
                      <p className="text-xs font-semibold text-slate-700">
                        Popular Local Searches Covered
                      </p>
                      <p className="text-xs leading-relaxed text-slate-500">
                        {page.secondaryKeywords.slice(0, 18).join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Specialized: Nalasopara Top-20 5-Star Highlighted Reviews */}
            {(page.url === '/reviews/' ||
              page.url === '/branches/nalasopara/' ||
              page.url === '/pest-control-nalasopara/') && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-teal-800">
                    Nalasopara Branch · Top 20 Highlighted 5-Star Reviews
                  </p>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    What Nalasopara Customers Say on Google
                  </h2>
                </div>
                <NalasoparaReviewsCarousel />
              </div>
            )}

            {/* Specialized: Reviews Feedback Form */}
            {page.url === '/reviews/' && <FeedbackForm />}

            {/* Specialized: Before & After Service Results on All Service & Service Area Pages */}
            {(Boolean(page.locationMeta) ||
              Boolean(page.serviceMeta) ||
              page.url === '/service-areas/' ||
              page.url === '/pest-control-services/' ||
              page.url === '/our-process/' ||
              page.url === '/safety-guidelines/' ||
              page.url === '/gallery/') && (() => {
              const url = page.url;
              const defaultTab: BeforeAfterServiceId = url.includes('bed-bug')
                ? 'bedbug'
                : url.includes('termite')
                  ? 'termite'
                  : url.includes('mosquito')
                    ? 'mosquito'
                    : url.includes('rat') || url.includes('rodent')
                      ? 'rats'
                      : url.includes('ant-')
                        ? 'ants'
                        : url.includes('lizard') || url.includes('spider')
                          ? 'lizard'
                          : url.includes('cockroach') || Boolean(page.locationMeta) || url === '/service-areas/'
                            ? 'cockroach'
                            : 'allservices';
              return (
                <BeforeAfterShowcase
                  key={`${page.url}-${defaultTab}`}
                  defaultTab={defaultTab}
                  areaLabel={
                    page.locationMeta?.cityOrArea ||
                    (url === '/service-areas/' ? 'Vasai-Virar, Mumbai & Thane' : undefined)
                  }
                  onNavigate={onNavigate}
                />
              );
            })()}

            {/* Specialized: About / Owner / Contact Social Media Profiles */}
            {(page.url === '/about-us/' ||
              page.url === '/owner-vivek-kumar-jha/' ||
              page.url === '/contact-us/') && <SocialProfilesSection />}

            {/* FAQs */}
            <div id="faqs" className="scroll-mt-24">
              <FaqAccordion faqs={page.faqs} />
            </div>
          </div>

          {/* Right Sidebar: Inspection Form, Trust Signals, Internal & External Links */}
          <aside id="city-booking-form" className="space-y-6 lg:col-span-4 scroll-mt-24">
            <InspectionForm
              defaultArea={selectedCityArea || page.locationMeta?.cityOrArea || ''}
              defaultService={
                bookingMode === 'commercial'
                  ? 'Commercial Pest Control / AMC'
                  : page.serviceMeta?.serviceName || 'Cockroach Pest Control'
              }
              defaultPropertyType={
                bookingMode === 'commercial'
                  ? 'Hotel / Restaurant / Commercial Kitchen'
                  : '1 BHK / 2 BHK Apartment'
              }
              defaultBranchId={page.primaryBranchId}
            />

            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900">Trust &amp; Service Standards</h3>
              <ul className="space-y-2 text-xs leading-relaxed text-slate-600 list-disc pl-4">
                {page.eeatNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              <p className="pt-1 text-xs text-slate-500">
                Email: <ProtectedEmailLink className="text-teal-700 hover:underline" />
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900">Related Pages</h3>
              <ul className="space-y-2 text-sm">
                {page.internalLinks.map((lnk) => (
                  <li key={lnk.url}>
                    <a
                      href={lnk.url}
                      onClick={(e) => handleNav(e, lnk.url)}
                      className="inline-flex items-center gap-1.5 text-teal-700 hover:underline underline-offset-4"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                      <span>{lnk.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
