import { Suspense, lazy, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  User,
} from 'lucide-react';
import { BRANCHES, BUSINESS, FOUNDER, makeImageSpec } from '../data/business';
import { LOCATION_PAGES } from '../data/locationPages';
import { REGION_GROUP_TABS, RegionGroupId, SERVICE_REGIONS } from '../data/serviceRegions';
import { BLOG_POSTS } from '../data/blogPosts';
import { ALL_66_PAGES } from '../data/allPages';
import { PageRecord } from '../types/seo';
import ResilientImage from './ResilientImage';
import InspectionForm from './InspectionForm';
import FeedbackForm from './FeedbackForm';
import FaqAccordion from './FaqAccordion';
import ServicesDirectorySection from './ServicesDirectorySection';
import SocialProfilesSection from './SocialProfilesSection';
import GallerySection from './GallerySection';
import NalasoparaReviewsCarousel from './NalasoparaReviewsCarousel';
import BeforeAfterShowcase, { BeforeAfterServiceId } from './BeforeAfterShowcase';

const BranchMapSection = lazy(() => import('./BranchMapSection'));

interface SubPageViewProps {
  page: PageRecord;
  onNavigate: (url: string) => void;
}

export default function SubPageView({ page, onNavigate }: SubPageViewProps) {
  const [blogFilter, setBlogFilter] = useState<'All' | 'Service Guide' | 'Local Hygiene Guide'>('All');
  const [regionGroup, setRegionGroup] = useState<'all' | RegionGroupId>('all');
  const [areaSearch, setAreaSearch] = useState('');

  const branch = BRANCHES[page.primaryBranchId];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  const filteredBlogs = BLOG_POSTS.filter((post) =>
    blogFilter === 'All' ? true : post.category === blogFilter
  );

  const nalasoparaClusterPages = LOCATION_PAGES.filter(
    (loc) => loc.url === '/pest-control-nalasopara/' || Boolean(loc.locationMeta?.subLocalityGroup)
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
                {page.locationMeta.subLocalityGroup && (
                  <>
                    <a
                      href="/pest-control-nalasopara/"
                      onClick={(e) => handleNav(e, '/pest-control-nalasopara/')}
                      className="hover:text-teal-700 hover:underline underline-offset-4"
                    >
                      Pest Control Nalasopara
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

          <div className="mt-6 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between space-y-5 lg:col-span-7">
              <div className="space-y-4">
                <p className="text-xs font-medium text-teal-800 tabular-nums">
                  Page {page.pageNumber} of {ALL_66_PAGES.length} · {page.availabilityNote}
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
                  <time dateTime="2026-12-11" className="text-teal-800">
                    Updated Dec 2026
                  </time>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{page.aeoDirectAnswer}</p>
              </div>

              {/* Direct Call & WhatsApp CTA */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`tel:${branch.phoneDigits}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-800 whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4" />
                  Call {branch.shortName}: {branch.phone}
                </a>
                <a
                  href={branch.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-teal-700" />
                  WhatsApp Branch
                </a>
                {branch.googleMapsUrl && (
                  <a
                    href={branch.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <MapPin className="h-4 w-4 text-[#EA4335]" />
                    Google Profile ({branch.shortName})
                  </a>
                )}
              </div>
            </div>

            {page.images[0] && (
              <div className="lg:col-span-5">
                <ResilientImage
                  image={page.images[0]}
                  priority={true}
                  className="h-64 w-full object-cover object-top lg:h-full"
                  showCaption={true}
                />
              </div>
            )}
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
                          'All In One Pest Control Virar East Branch shopfront and signboard displaying +91 9031384494 and Vrindavan Complex Sahakar Nagar address',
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
                      <div className="border-b border-slate-200 bg-slate-100">
                        <ResilientImage
                          image={officePhoto}
                          borderless={true}
                          className="aspect-[4/3] w-full object-cover"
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

        {page.url === '/branches/' && (
          <Suspense fallback={<div className="h-[400px] rounded-xl border border-slate-200 bg-slate-100" />}>
            <BranchMapSection onNavigate={onNavigate} />
          </Suspense>
        )}

        {/* Specialized Layout: Individual Branch Pages (/branches/nalasopara/, etc.) */}
        {page.phase === 'Phase 2 – Branch Pages' && (
          <Suspense fallback={<div className="h-[400px] rounded-xl border border-slate-200 bg-slate-100" />}>
            <BranchMapSection
              initialBranchId={page.primaryBranchId}
              singleBranchOnly={true}
              onNavigate={onNavigate}
            />
          </Suspense>
        )}

        {/* Specialized Layout: /contact-us/ (All 4 Branches Full Directory + Interactive Map) */}
        {page.url === '/contact-us/' && (
          <section className="space-y-8">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-teal-800">
                All Four Branches Under Sole Owner {BUSINESS.ownerName} · Official Email: {BUSINESS.email}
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
                        <a
                          href={`mailto:${BUSINESS.email}`}
                          className="font-medium text-slate-800 hover:text-teal-700"
                        >
                          {BUSINESS.email}
                        </a>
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
                      href={b.whatsappUrl}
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

            <Suspense fallback={<div className="h-[400px] rounded-xl border border-slate-200 bg-slate-100" />}>
              <BranchMapSection onNavigate={onNavigate} />
            </Suspense>
          </section>
        )}

        {/* Specialized Layout: /pest-control-services/ */}
        {page.url === '/pest-control-services/' && (
          <section className="space-y-10">
            <ServicesDirectorySection onNavigate={onNavigate} defaultExpandAll={true} />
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
                  onChange={(e) => setAreaSearch(e.target.value)}
                  aria-label="Search any Nalasopara, Vasai, Virar, Naigaon, Mira Road, Mumbai, Thane, or Palghar locality"
                  placeholder="Search any area (e.g., Shanti Nagar, IC Colony, Thakur Village, Hiranandani, Lokhandwala)..."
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
                    setAreaSearch('');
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

                  return (
                    <article
                      key={reg.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-12">
                        <div className="aspect-[4/3] border-b border-slate-200 bg-slate-100 lg:col-span-4 lg:aspect-auto lg:border-r lg:border-b-0">
                          <ResilientImage
                            image={reg.image}
                            borderless={true}
                            showCaption={false}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>

                        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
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
                                <span>Open {reg.regionName} Page</span>
                                <ArrowRight className="h-3.5 w-3.5" />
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

                            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                              {reg.summary}
                            </p>

                            <div className="mt-5 border-t border-slate-200 pt-4">
                              <p className="mb-3 text-xs font-semibold text-slate-700">
                                Dedicated Pages in {reg.regionName} ({matchedLocalities.length})
                              </p>
                              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                {matchedLocalities.map((loc) => (
                                  <a
                                    key={loc.url}
                                    href={loc.url}
                                    onClick={(e) => handleNav(e, loc.url)}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-teal-600 hover:bg-white hover:text-teal-700"
                                  >
                                    <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                                    <span className="truncate">{loc.label}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
                            <a
                              href={`tel:${regBranch.phoneDigits}`}
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 tabular-nums"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              Call {regBranch.shortName}: {regBranch.phone}
                            </a>
                            <a
                              href={regBranch.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                            >
                              <MessageCircle className="h-3.5 w-3.5 text-teal-700" />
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
              {filteredBlogs.map((post) => (
                <a
                  key={post.id}
                  href={post.url}
                  onClick={(e) => handleNav(e, post.url)}
                  className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-teal-600"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span>{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.publishedDate}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-teal-700">
                      {post.h1}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600">{post.aeoSummary}</p>
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                    Read complete article <ArrowRight className="h-3.5 w-3.5" />
                  </p>
                </a>
              ))}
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
                  <img
                    src={FOUNDER.photo}
                    alt={`${FOUNDER.name} – ${FOUNDER.designation}`}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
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
            {page.sections
              .filter(
                (sec) =>
                  !(
                    (page.url === '/about-us/' && sec.h2 === 'About the Founder – Vivek Kumar Jha') ||
                    (page.url === '/owner-vivek-kumar-jha/' &&
                      sec.h2 === 'Vision, Background & Leadership Across All Branches')
                  )
              )
              .map((sec) => (
              <article key={sec.h2} className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">{sec.h2}</h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-base leading-relaxed text-slate-700">
                    {p}
                  </p>
                ))}
                {sec.h3Sections && (
                  <div className="mt-4 space-y-5 pt-2">
                    {sec.h3Sections.map((sub) => (
                      <div key={sub.h3} className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
                        <h3 className="font-display text-base font-bold text-slate-900">{sub.h3}</h3>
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

            {(page.url === '/pest-control-nalasopara/' ||
              page.url === '/pest-control-nalasopara-east/' ||
              page.url === '/pest-control-nalasopara-west/') && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-teal-800">Nalasopara Local Coverage Directory</p>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Nalasopara East &amp; West Localities Covered
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-sm sm:grid-cols-3">
                  {nalasoparaClusterPages
                    .filter((loc) => loc.url !== page.url)
                    .map((loc) => (
                      <a
                        key={loc.url}
                        href={loc.url}
                        onClick={(e) => handleNav(e, loc.url)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-teal-600 hover:text-teal-700"
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                        <span className="truncate">{loc.title.replace('Pest Control ', '')}</span>
                      </a>
                    ))}
                </div>
              </div>
            )}

            {page.locationMeta &&
              page.url !== '/pest-control-nalasopara/' &&
              page.url !== '/pest-control-nalasopara-east/' &&
              page.url !== '/pest-control-nalasopara-west/' &&
              (() => {
                const matchedRegion = SERVICE_REGIONS.find(
                  (r) =>
                    r.hubUrl === page.url ||
                    (page.locationMeta?.parentCityUrl && r.hubUrl === page.locationMeta.parentCityUrl) ||
                    r.localities.some((l) => l.url === page.url)
                );
                if (!matchedRegion) return null;
                const subLinks = matchedRegion.localities.filter(
                  (l) => l.url !== page.url && !l.url.startsWith('/branches/')
                );
                if (subLinks.length === 0) return null;
                return (
                  <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-teal-800">
                        {matchedRegion.regionName} Local Coverage Directory
                      </p>
                      <h2 className="font-display text-xl font-bold text-slate-900">
                        Famous {matchedRegion.regionName} Areas With Dedicated Pages ({subLinks.length})
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 text-sm sm:grid-cols-3">
                      {subLinks.map((loc) => (
                        <a
                          key={loc.url}
                          href={loc.url}
                          onClick={(e) => handleNav(e, loc.url)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-teal-600 hover:text-teal-700"
                        >
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-700" />
                          <span className="truncate">{loc.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })()}

            {page.locationMeta && (
              <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-teal-800">
                  <MapPin className="h-4 w-4" />
                  <span>{page.locationMeta.cityOrArea} Local Service Profile</span>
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
              </div>
            )}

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
            <FaqAccordion faqs={page.faqs} />
          </div>

          {/* Right Sidebar: Inspection Form, Trust Signals, Internal & External Links */}
          <aside className="space-y-6 lg:col-span-4">
            <InspectionForm
              defaultArea={page.locationMeta?.cityOrArea || ''}
              defaultService={page.serviceMeta?.serviceName || 'Cockroach Pest Control'}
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
                Email:{' '}
                <a href={`mailto:${BUSINESS.email}`} className="text-teal-700 hover:underline">
                  {BUSINESS.email}
                </a>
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
