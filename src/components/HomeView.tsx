import { type ComponentType, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BRANCHES, BUSINESS, FOUNDER, getResponsiveImageMeta, makeImageSpec } from '../data/business';
import { REGION_GROUP_TABS, RegionGroupId, SERVICE_REGIONS } from '../data/serviceRegions';
import { REGION_LOCALITY_LINKS } from '../data/regionLinks';
import { HOME_BLOG_PREVIEWS } from '../data/homeBlogPreviews';
import { getPageDates } from '../data/pageDates';
import { PageRecord } from '../types/seo';
import ResilientImage from './ResilientImage';
import ProtectedEmailLink from './ProtectedEmailLink';
import InspectionForm from './InspectionForm';
import FaqAccordion from './FaqAccordion';
import ServicesDirectorySection from './ServicesDirectorySection';
import SocialProfilesSection from './SocialProfilesSection';
import GallerySection from './GallerySection';
import NalasoparaReviewsCarousel from './NalasoparaReviewsCarousel';
import BeforeAfterShowcase from './BeforeAfterShowcase';

interface BranchMapProps {
  onNavigate?: (url: string) => void;
}

interface HomeViewProps {
  page: PageRecord;
  onNavigate: (url: string) => void;
}

const HERO_SLIDES = [
  {
    key: 'heroScrollMosquito' as const,
    tag: 'Mosquito & Exterior Barrier',
    caption: 'Protect balconies, lawns & living spaces from mosquitoes and monsoon insects',
    spec: makeImageSpec(
      'heroScrollMosquito',
      'all-in-one-pest-control-mosquito-villa-protection.webp',
      'All In One Pest Control technician performing outdoor mosquito barrier misting around a modern residential villa garden at twilight',
      'Outdoor Mosquito & Perimeter Pest Control by All In One Pest Control'
    ),
  },
  {
    key: 'heroScrollTermite' as const,
    tag: 'Termite Woodwork Defense',
    caption: 'Stop silent skirting & furniture termites before wooden interiors turn hollow',
    spec: makeImageSpec(
      'heroScrollTermite',
      'all-in-one-pest-control-termite-skirting-damage-prevention.webp',
      'All In One Pest Control uniformed technician performing precision anti-termite wood skirting treatment in a modern Mumbai apartment',
      'Residential Woodwork & Soil Termite Control by All In One Pest Control'
    ),
  },
  {
    key: 'heroSliderCockroach' as const,
    tag: 'Odorless Kitchen Gel',
    caption: 'Targeted cabinet-hinge & sink gel baiting — zero cupboard emptying required',
    spec: makeImageSpec(
      'heroSliderCockroach',
      'all-in-one-pest-control-odorless-kitchen-cockroach-gel-service.webp',
      'All In One Pest Control technician with branded kit applying odorless cockroach gel drops inside a modular kitchen cabinet',
      'Odorless Kitchen Cockroach Gel Treatment by All In One Pest Control'
    ),
  },
  {
    key: 'heroScrollProtected' as const,
    tag: 'Pest-Free Sanctuary',
    caption: 'Spotless long-term protection for homes, villas & societies across Mumbai & Vasai-Virar',
    spec: makeImageSpec(
      'heroScrollProtected',
      'all-in-one-pest-control-pest-free-protected-residence.webp',
      'All In One Pest Control supervisor beside branded service SUV outside a modern twilight home in Mumbai',
      'Complete Pest-Free Home & Society Care by All In One Pest Control'
    ),
  },
  {
    key: 'heroBrandedBedbug' as const,
    tag: 'Bed Bug Steam & Seam Care',
    caption: 'Deep steam and crevice bed bug treatment for peaceful family bedrooms',
    spec: makeImageSpec(
      'heroBrandedBedbug',
      'all-in-one-pest-control-bedbug-bedroom-steam-treatment.webp',
      'All In One Pest Control technician in branded dark teal polo treating a teak bedroom frame with stainless steel sprayer',
      'Bedroom Bed Bug Steam & Crevice Treatment by All In One Pest Control'
    ),
  },
  {
    key: 'heroBrandedCommercial' as const,
    tag: 'Corporate Office & Pantry IPM',
    caption: 'Discreet, odorless pest maintenance for corporate offices and pantries across Mumbai',
    spec: makeImageSpec(
      'heroBrandedCommercial',
      'all-in-one-pest-control-commercial-office-pantry-ipm.webp',
      'All In One Pest Control uniformed technician applying discreet pantry perimeter spray inside a modern Mumbai office',
      'Corporate Office & Pantry Pest Care by All In One Pest Control'
    ),
  },
  {
    key: 'heroBrandedSociety' as const,
    tag: 'Housing Society Perimeter Barrier',
    caption: 'Twilight mosquito misting and common-area AMC protection for residential towers',
    spec: makeImageSpec(
      'heroBrandedSociety',
      'all-in-one-pest-control-housing-society-perimeter-care.webp',
      'All In One Pest Control technician and branded service van treating a landscaped residential apartment society courtyard at twilight',
      'Residential Society Garden & Perimeter Pest Control by All In One Pest Control'
    ),
  },
  {
    key: 'heroBrandedRestaurant' as const,
    tag: 'Restaurant & Bakery Food Hygiene',
    caption: 'FSSAI-aligned inspection logs and tamper-resistant baiting for commercial kitchens',
    spec: makeImageSpec(
      'heroBrandedRestaurant',
      'all-in-one-pest-control-restaurant-commercial-kitchen-audit.webp',
      'All In One Pest Control supervisor in branded uniform inspecting wall bait stations in a stainless steel commercial restaurant kitchen',
      'Restaurant & Commercial Kitchen Pest Audit by All In One Pest Control'
    ),
  },
];

const TOTAL_LOCATION_PAGES_COUNT = 32;
const TOTAL_LOCALITY_PAGES_COUNT = 112;
const TOTAL_AREA_PAGES_COUNT = TOTAL_LOCATION_PAGES_COUNT + TOTAL_LOCALITY_PAGES_COUNT;

export default function HomeView({ page, onNavigate }: HomeViewProps) {
  const homeDates = getPageDates('/');
  const [regionGroup, setRegionGroup] = useState<'all' | RegionGroupId>('all');
  const [showAllAreas, setShowAllAreas] = useState(false);
  const [homeBookingMode, setHomeBookingMode] = useState<'residential' | 'commercial'>('residential');
  const [heroIndex, setHeroIndex] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<Record<number, boolean>>({ 0: true });
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [BranchMapComp, setBranchMapComp] = useState<ComponentType<BranchMapProps> | null>(null);
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const mapWrapperRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const preloadSecondTimer = window.setTimeout(() => {
      setLoadedSlides((prev) => (prev[1] ? prev : { ...prev, 1: true }));
    }, 2600);
    const interval = window.setInterval(() => {
      setHeroIndex((prev) => {
        const nextIdx = (prev + 1) % HERO_SLIDES.length;
        const afterNextIdx = (nextIdx + 1) % HERO_SLIDES.length;
        setLoadedSlides((loaded) =>
          loaded[nextIdx] && loaded[afterNextIdx]
            ? loaded
            : { ...loaded, [nextIdx]: true, [afterNextIdx]: true }
        );
        return nextIdx;
      });
    }, 3200);
    return () => {
      window.clearTimeout(preloadSecondTimer);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const el = mapWrapperRef.current;
    if (!el || shouldLoadMap) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadMap(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  useEffect(() => {
    if (!shouldLoadMap || BranchMapComp) return;
    let cancelled = false;
    import('./BranchMapSection')
      .then((mod) => {
        if (!cancelled) setBranchMapComp(() => mod.default);
      })
      .catch(() => {
        // Fallback branch cards remain fully usable if dynamic map chunk fails
      });
    return () => {
      cancelled = true;
    };
  }, [shouldLoadMap, BranchMapComp]);

  const handleHeroNext = () => {
    setHeroIndex((prev) => {
      const nextIdx = (prev + 1) % HERO_SLIDES.length;
      setLoadedSlides((loaded) => ({
        ...loaded,
        [nextIdx]: true,
        [(nextIdx + 1) % HERO_SLIDES.length]: true,
      }));
      return nextIdx;
    });
  };
  const handleHeroPrev = () => {
    setHeroIndex((prev) => {
      const nextIdx = (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
      setLoadedSlides((loaded) => ({ ...loaded, [nextIdx]: true }));
      return nextIdx;
    });
  };

  const handleHeroTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleHeroTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      if (delta < 0) handleHeroNext();
      else handleHeroPrev();
    }
    touchStartX.current = null;
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  const filteredRegions = SERVICE_REGIONS.filter((reg) =>
    regionGroup === 'all' ? true : reg.group === regionGroup
  );
  const displayedRegions =
    regionGroup === 'all' && !showAllAreas ? filteredRegions.slice(0, 6) : filteredRegions;
  const founderMeta = getResponsiveImageMeta(FOUNDER.photo);

  return (
    <div className="space-y-16 pb-20 lg:space-y-20">
      {/* 1. Hero Auto-Scroll Slider Showcase – Mobile-Top Image + Full-Width Desktop Auto Slider */}
      <section
        aria-label="Featured Pest Control Showcase"
        className="border-b border-slate-200 bg-slate-950 text-white"
      >
        <div className="hero-stage relative overflow-hidden md:min-h-[640px] lg:min-h-[680px] md:flex md:items-start">
          {/* Smooth Horizontal Auto-Scrolling Photography Track */}
          <div
            onTouchStart={handleHeroTouchStart}
            onTouchEnd={handleHeroTouchEnd}
            className="hero-backdrop relative aspect-[16/9] w-full overflow-hidden bg-slate-900 md:absolute md:inset-0 md:aspect-auto md:h-full"
          >
            <div
              className={`flex h-full w-full transition-transform duration-700 ease-out will-change-transform hero-track-pos-${heroIndex}`}
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isFailed = Boolean(failedSlides[slide.key]);
                const slideMeta = getResponsiveImageMeta(slide.spec.src);
                const shouldRenderImg = idx === 0 || Boolean(loadedSlides[idx]);
                return (
                  <div
                    key={slide.key}
                    aria-hidden={idx !== heroIndex}
                    className="relative h-full w-full shrink-0 bg-slate-900"
                  >
                    {!shouldRenderImg ? (
                      <div className="h-full w-full bg-slate-900" aria-hidden="true" />
                    ) : !isFailed ? (
                      <picture className="block h-full w-full">
                        {slideMeta.avifSrcSet && (
                          <source
                            type="image/avif"
                            srcSet={slideMeta.avifSrcSet}
                            sizes="(max-width: 767px) 100vw, (max-width: 1366px) 1024px, (max-width: 1680px) 1280px, 1600px"
                          />
                        )}
                        <img
                          src={slide.spec.src}
                          srcSet={slideMeta.srcSet}
                          sizes="(max-width: 767px) 100vw, (max-width: 1366px) 1024px, (max-width: 1680px) 1280px, 1600px"
                          alt={slide.spec.alt}
                          title={slide.spec.caption}
                          width={slideMeta.width}
                          height={slideMeta.height}
                          loading={idx === 0 ? 'eager' : 'lazy'}
                          fetchPriority={idx === 0 ? 'high' : 'low'}
                          decoding={idx === 0 ? 'sync' : 'async'}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedSlides((prev) => ({ ...prev, [slide.key]: true }))
                          }
                          className="h-full w-full object-cover object-center"
                        />
                      </picture>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 to-teal-950 p-6 text-center">
                        <ShieldCheck className="h-10 w-10 text-teal-400" />
                        <p className="text-sm font-medium text-slate-200">{slide.tag}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Measured Contrast Scrims (lighter on right so branded technician/equipment stays crisp) */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20 md:bg-gradient-to-r md:from-slate-950/92 md:via-slate-950/60 md:to-slate-950/10" />
          </div>

          {/* Foreground Content Container */}
          <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 md:py-14 lg:px-8 lg:py-16">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-5">
                <p className="text-xs font-medium tracking-wide text-teal-300">
                  Laxmi Niwas, Yashvant Viva Township, Nalasopara East · Vasai-Virar · Mumbai · All Over Maharashtra
                </p>
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-white [text-wrap:balance] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                  {page.h1}
                </h1>
                <h2 className="font-display text-base font-semibold text-teal-200 sm:text-xl">
                  Pest Control, Bird Control &amp; Sanitation Service — Nalasopara, Vasai-Virar &amp; All Over Maharashtra
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  {page.leadSummary}
                </p>

                {/* Clean 2x3 service focus grid (no static pill capsules) */}
                <div className="grid grid-cols-2 gap-2 pt-1 text-xs text-slate-200 sm:grid-cols-3">
                  {[
                    'Cockroach Gel Control',
                    'Termite Wood Barrier',
                    'Bed Bug Steam Care',
                    'Rodent & Rat Proofing',
                    'Mosquito & Ant Control',
                    'Free Inspection Visit',
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-white/15 bg-slate-900/65 px-3 py-2 font-medium text-slate-100 backdrop-blur-xs"
                    >
                      {item}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#free-enquiry"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal-500 whitespace-nowrap shrink-0"
                  >
                    Schedule Home Inspection
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href={`tel:${BRANCHES.nalasopara.phoneDigits}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap shrink-0 tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-teal-300" />
                    Call +91 7250384494
                  </a>
                  <a
                    href={BRANCHES.nalasopara.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/25 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4 text-teal-300" />
                    WhatsApp
                  </a>
                </div>

                <p className="text-xs text-slate-300">
                  Sole Owner: {BUSINESS.ownerName} ·{' '}
                  <strong className="font-semibold text-white">Open 24/7 (Monday – Sunday)</strong> ·{' '}
                  <time dateTime={homeDates.dateModified}>Updated {homeDates.displayModified}</time>
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Light surface container below full-bleed hero for Summary & 4 Branch Quick Strip */}
        <div className="bg-white text-slate-900">
          <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div data-aio-summary="true" className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
            <p className="text-xs font-semibold tracking-wide text-teal-800 uppercase">
              Quick Summary · 4 Local Branches · HQ: Laxmi Niwas, Nalasopara East · Updated {homeDates.displayModified}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{page.aeoDirectAnswer}</p>
          </div>

          {/* 4-Column Verified Branches Quick Strip below Hero */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.values(BRANCHES).map((b) => (
              <a
                key={b.id}
                href={`/branches/${b.id}/`}
                onClick={(e) => handleNav(e, `/branches/${b.id}/`)}
                className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition-colors duration-150 hover:border-teal-600 hover:bg-white"
              >
                <p className="text-xs font-medium text-teal-800">Verified Branch Office</p>
                <h2 className="mt-1 font-display text-base font-bold text-slate-900 group-hover:text-teal-700">
                  {b.name}
                </h2>
                <p className="mt-1.5 font-mono text-sm font-medium text-slate-800 tabular-nums">
                  {b.phone}
                </p>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {b.coverageSummary}
                </p>
              </a>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* 2. About All In One Pest Control & 3. Why Choose Us? */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 space-y-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <ResilientImage
                image={makeImageSpec(
                  'vasaiVirarArea',
                  'vasai-virar-residential-society-pest-control-coverage.jpg',
                  'Residential apartment buildings in Vasai-Virar Maharashtra served by All In One Pest Control',
                  'Local residential societies across Vasai, Virar, Nalasopara, and Naigaon.'
                )}
                className="aspect-[16/9] w-full object-cover"
                sizes="(max-width: 1024px) 92vw, 480px"
                showCaption={true}
              />
            </div>
            <div className="flex flex-col justify-center space-y-5 lg:col-span-7">
              <p className="text-xs font-medium text-teal-800">
                About All In One Pest Control · Sole Owner: {BUSINESS.ownerName} · Est. {BUSINESS.establishedYear}
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Local Technicians in Nalasopara (Laxmi Niwas), Vasai-Virar &amp; Maharashtra Since 2019
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {page.sections[0].paragraphs[0]}
              </p>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {page.sections[0].paragraphs[1]}
              </p>
              <div className="flex flex-wrap gap-5 pt-1 text-sm font-medium">
                <a
                  href="/about-us/"
                  onClick={(e) => handleNav(e, '/about-us/')}
                  className="text-teal-700 underline underline-offset-4 hover:text-teal-800"
                >
                  Read About Us
                </a>
                <a
                  href="/owner-vivek-kumar-jha/"
                  onClick={(e) => handleNav(e, '/owner-vivek-kumar-jha/')}
                  className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
                >
                  Owner Profile: {BUSINESS.ownerName}
                </a>
                <a
                  href="/safety-guidelines/"
                  onClick={(e) => handleNav(e, '/safety-guidelines/')}
                  className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
                >
                  Before &amp; After Safety Guidelines
                </a>
              </div>
            </div>
          </div>

          {/* About the Founder – Vivek Kumar Jha */}
          <div className="border-t border-slate-200 pt-8">
            <div className="grid grid-cols-1 items-start gap-8 rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-7 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                  <img
                    src={FOUNDER.photo}
                    srcSet={founderMeta.srcSet}
                    sizes="(max-width: 1024px) 92vw, 340px"
                    alt={`${FOUNDER.name} – ${FOUNDER.designation}`}
                    title={`${FOUNDER.name} – ${FOUNDER.designation}`}
                    width={founderMeta.width}
                    height={founderMeta.height}
                    loading="lazy"
                    fetchPriority="low"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                  <div className="border-t border-slate-200 px-4 py-3">
                    <p className="font-display text-sm font-bold text-slate-900">{FOUNDER.name}</p>
                    <p className="mt-0.5 text-xs font-medium text-teal-800">{FOUNDER.designation}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-8">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-teal-800">Founder Profile</p>
                  <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    About the Founder – {FOUNDER.name}
                  </h3>
                </div>

                <div className="space-y-2.5 text-sm leading-relaxed text-slate-600">
                  {FOUNDER.bioParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <dl className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="text-slate-500">Name</dt>
                    <dd className="font-semibold text-slate-900">{FOUNDER.name}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Designation</dt>
                    <dd className="font-semibold text-slate-900">{FOUNDER.designation}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Current Residence</dt>
                    <dd className="font-medium text-slate-800">{FOUNDER.currentResidence}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Hometown</dt>
                    <dd className="font-medium text-slate-800">{FOUNDER.hometown}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Education</dt>
                    <dd className="font-medium text-slate-800">{FOUNDER.education}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Company &amp; Hours</dt>
                    <dd className="font-medium text-slate-800">
                      {FOUNDER.company} · Open 24/7 (Mon–Sun) ·{' '}
                      <a
                        href="/owner-vivek-kumar-jha/"
                        onClick={(e) => handleNav(e, '/owner-vivek-kumar-jha/')}
                        className="text-teal-700 underline underline-offset-2 hover:text-teal-800"
                      >
                        Full Founder Profile
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Why Choose Us? */}
          <div className="border-t border-slate-200 pt-8 space-y-5">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs font-medium text-teal-800">Why Choose Us?</p>
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Practical Standards Homes &amp; Societies Can Verify
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <ShieldCheck className="h-4 w-4 text-teal-700" />
                  <span>Clear Quote Before Work</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  We inspect drains, kitchen hinges, and door frames first and confirm exact charges upfront before starting.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <MapPin className="h-4 w-4 text-teal-700" />
                  <span>4 Verified Local Branches</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Physical dispatch desks in Nalasopara, Vasai, Virar &amp; Naigaon under sole owner {BUSINESS.ownerName}.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <CheckCircle2 className="h-4 w-4 text-teal-700" />
                  <span>Low-Odor Family Options</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Targeted gel baits and enclosed treatments tailored for occupied homes with children, elders, and pets.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Phone className="h-4 w-4 text-teal-700" />
                  <span>Open 24/7 Customer Desk</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Round-the-clock phone &amp; WhatsApp desk Monday to Sunday (24 hours), with clear arrival windows for Mumbai &amp; Thane.
                </p>
              </div>
            </div>
          </div>

          <SocialProfilesSection compact={true} />
        </div>
      </section>

      {/* 4. Our Pest Control Services (All 20 Services) */}
      <section className="cv-auto mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-teal-800">Our Pest, Bird Control &amp; Sanitation Services</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              All 36 Specialized Treatments for Homes &amp; Workplaces
            </h2>
          </div>
          <a
            href="/pest-control-services/"
            onClick={(e) => handleNav(e, '/pest-control-services/')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
          >
            View all 36 service guides
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8">
          <ServicesDirectorySection onNavigate={onNavigate} variant="preview" />
        </div>

        {/* AI Overview & Quick Treatment Comparison Table */}
        <div
          data-aio-table="true"
          className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white"
        >
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
            <p className="text-xs font-semibold text-teal-800">
              Treatment Guide · Quick Scope &amp; Prep Overview
            </p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-slate-900">
              Pest Control Methods, Visit Duration &amp; Preparation Summary
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table
              aria-label="Pest control treatment method, duration, preparation, and follow-up comparison"
              className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm"
            >
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/60 text-slate-700">
                  <th scope="col" className="px-4 py-3 font-semibold">Pest Service</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Primary Method</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Visit Time</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Resident Prep</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Follow-Up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                    <a
                      href="/cockroach-pest-control/"
                      onClick={(e) => handleNav(e, '/cockroach-pest-control/')}
                      className="text-teal-800 hover:underline"
                    >
                      Cockroach Control
                    </a>
                  </th>
                  <td className="px-4 py-3">Odorless gel baiting + hinge check</td>
                  <td className="px-4 py-3 tabular-nums">45–75 mins</td>
                  <td className="px-4 py-3">Cover open food; utensils stay</td>
                  <td className="px-4 py-3">Follow-up &amp; quarterly AMC</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                    <a
                      href="/termite-control/"
                      onClick={(e) => handleNav(e, '/termite-control/')}
                      className="text-teal-800 hover:underline"
                    >
                      Termite Control
                    </a>
                  </th>
                  <td className="px-4 py-3">6mm drill-fill-seal chemical barrier</td>
                  <td className="px-4 py-3 tabular-nums">2–4 hours</td>
                  <td className="px-4 py-3">Clear skirting &amp; wood bases</td>
                  <td className="px-4 py-3">Written service warranty</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                    <a
                      href="/bed-bug-pest-control/"
                      onClick={(e) => handleNav(e, '/bed-bug-pest-control/')}
                      className="text-teal-800 hover:underline"
                    >
                      Bed Bug Treatment
                    </a>
                  </th>
                  <td className="px-4 py-3">Seam, box-bed &amp; crevice treatment</td>
                  <td className="px-4 py-3 tabular-nums">60–120 mins</td>
                  <td className="px-4 py-3">Hot-wash linens; 3–4h air out</td>
                  <td className="px-4 py-3">14–21 day second stage visit</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                    <a
                      href="/rat-rodent-control/"
                      onClick={(e) => handleNav(e, '/rat-rodent-control/')}
                      className="text-teal-800 hover:underline"
                    >
                      Rodent &amp; Rat Control
                    </a>
                  </th>
                  <td className="px-4 py-3">Entry proofing + traps / bait box</td>
                  <td className="px-4 py-3 tabular-nums">45–90 mins</td>
                  <td className="px-4 py-3">Flag AC sleeves &amp; drain gaps</td>
                  <td className="px-4 py-3">Outdoor tamper-resistant checks</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                    <a
                      href="/mosquito-control/"
                      onClick={(e) => handleNav(e, '/mosquito-control/')}
                      className="text-teal-800 hover:underline"
                    >
                      Mosquito &amp; Society Care
                    </a>
                  </th>
                  <td className="px-4 py-3">Sump larvicide + dusk misting</td>
                  <td className="px-4 py-3 tabular-nums">45–90 mins</td>
                  <td className="px-4 py-3">Cover aquariums &amp; pet bowls</td>
                  <td className="px-4 py-3">Monthly society fogging AMC</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                    <a
                      href="/bird-control-service/"
                      onClick={(e) => handleNav(e, '/bird-control-service/')}
                      className="text-teal-800 hover:underline"
                    >
                      Bird Control Service
                    </a>
                  </th>
                  <td className="px-4 py-3">HDPE netting &amp; polycarbonate spikes</td>
                  <td className="px-4 py-3 tabular-nums">60–150 mins</td>
                  <td className="px-4 py-3">Clear balcony parapet &amp; AC edge</td>
                  <td className="px-4 py-3">Annual tension hook inspection</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">
                    <a
                      href="/sanitation-service/"
                      onClick={(e) => handleNav(e, '/sanitation-service/')}
                      className="text-teal-800 hover:underline"
                    >
                      Sanitation Service
                    </a>
                  </th>
                  <td className="px-4 py-3">High-touch wipe + ULV cold-mist</td>
                  <td className="px-4 py-3 tabular-nums">30–60 mins</td>
                  <td className="px-4 py-3">Cover open food &amp; papers</td>
                  <td className="px-4 py-3">20–30 min dwell + ventilate</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Residential Pest Control & 6. Commercial Pest Control */}
      <section className="cv-auto border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-teal-800">
              Residential Pest Control &amp; Commercial Pest Control
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Tailored Programs for Occupied Flats &amp; Commercial Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50">
              <ResilientImage
                image={makeImageSpec(
                  'kitchenHygiene',
                  'home-kitchen-pest-control-vasai-virar.jpg',
                  'Clean modern residential kitchen maintained with low-odor gel pest control',
                  'Occupied home treatments focus on clean kitchens, wardrobes, and family comfort.'
                )}
                borderless={true}
                className="aspect-[4/3] w-full object-cover"
                sizes="(max-width: 768px) 92vw, 560px"
                showCaption={false}
              />
              <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-teal-800">Residential Pest Control</p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Apartments, Bungalows, Societies &amp; Move-In Prep
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Low-odor kitchen cockroach gel, pre- &amp; post-construction termite barriers for wooden wardrobes, and multi-stage bed bug inspection designed for 1RK, 1BHK, 2BHK, 3BHK, 4BHK flats, duplexes, bungalows, villas &amp; chawls — plus annual Home Pest Control AMC.
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500">
                    Covers: Kitchen · Bedroom · Bathroom · Balcony · Terrace · Garden · Home AMC
                  </p>
                </div>
                <div className="space-y-3 pt-1">
                  <div className="flex flex-wrap gap-4 text-sm font-medium">
                    <a
                      href="/residential-pest-control/"
                      onClick={(e) => handleNav(e, '/residential-pest-control/')}
                      className="text-teal-700 underline underline-offset-4 hover:text-teal-800"
                    >
                      Residential Pest Control
                    </a>
                    <a
                      href="/cockroach-pest-control/"
                      onClick={(e) => handleNav(e, '/cockroach-pest-control/')}
                      className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
                    >
                      Cockroach &amp; Bed Bug
                    </a>
                    <a
                      href="/pre-post-construction-termite-treatment/"
                      onClick={(e) => handleNav(e, '/pre-post-construction-termite-treatment/')}
                      className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
                    >
                      Termite &amp; Home AMC
                    </a>
                  </div>
                  <a
                    href="#free-enquiry"
                    onClick={() => setHomeBookingMode('residential')}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                  >
                    Book Home Pest Control
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50">
              <ResilientImage
                image={makeImageSpec(
                  'commercialFacility',
                  'commercial-amc-pantry-office-hygiene.jpg',
                  'Clean commercial pantry and organized storage shelves protected by scheduled pest AMC',
                  'Scheduled off-hour IPM logs for restaurants, offices, clinics, and godowns.'
                )}
                borderless={true}
                className="aspect-[4/3] w-full object-cover"
                sizes="(max-width: 768px) 92vw, 560px"
                showCaption={false}
              />
              <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-teal-800">Commercial Pest Control &amp; AMC (50% Focus)</p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Hotels, Restaurants, Societies, Offices, Shops &amp; Factories
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    Monthly, quarterly &amp; yearly contracts with FSSAI/HACCP inspection logs, commercial cockroach/rodent/termite control, and discreet off-hour visits.
                  </p>
                  <p className="text-xs leading-relaxed text-slate-500">
                    Sectors: Hotels · Resorts · Restaurants · Cloud Kitchens · Cafes · Bakeries · Bars · Housing Societies · Malls · Supermarkets · Offices · Shops · Showrooms · Warehouses · Godowns · Factories · Hospitals · Clinics · Medical Stores · Schools · Colleges · Hostels · Banks · Gyms · Salons · Spas · Cinema/Banquet Halls &amp; Temples
                  </p>
                </div>
                <div className="space-y-3 pt-1">
                  <div className="flex flex-wrap gap-4 text-sm font-medium">
                    <a
                      href="/restaurant-hotel-pest-control/"
                      onClick={(e) => handleNav(e, '/restaurant-hotel-pest-control/')}
                      className="text-teal-700 underline underline-offset-4 hover:text-teal-800"
                    >
                      Hotels &amp; Restaurants
                    </a>
                    <a
                      href="/apartment-society-pest-control/"
                      onClick={(e) => handleNav(e, '/apartment-society-pest-control/')}
                      className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
                    >
                      Housing Societies
                    </a>
                    <a
                      href="/office-shop-pest-control/"
                      onClick={(e) => handleNav(e, '/office-shop-pest-control/')}
                      className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
                    >
                      Offices &amp; Shops
                    </a>
                    <a
                      href="/warehouse-industrial-pest-control/"
                      onClick={(e) => handleNav(e, '/warehouse-industrial-pest-control/')}
                      className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
                    >
                      Warehouses &amp; MIDC
                    </a>
                  </div>
                  <a
                    href="#free-enquiry"
                    onClick={() => setHomeBookingMode('commercial')}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    Get Commercial Contract Quotation
                    <ArrowRight className="h-3.5 w-3.5 text-teal-300" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Comparison Showcase */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <BeforeAfterShowcase onNavigate={onNavigate} />
      </div>

      {/* 7. Our Service Areas — Primary Core Target (Nalasopara, Vasai, Virar, Naigaon) + All Mumbai & Maharashtra */}
      <section className="cv-auto border-y border-slate-800 bg-slate-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="space-y-2.5">
              <p className="text-xs font-semibold tracking-wider text-teal-300 uppercase">
                Primary Core Belt + All Mumbai &amp; Maharashtra Network
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Nalasopara, Vasai &amp; Virar HQ — Covering All {TOTAL_LOCATION_PAGES_COUNT} City Hubs &amp; {TOTAL_LOCALITY_PAGES_COUNT} East/West &amp; District Pages
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Same-day local dispatch runs straight from our 4 physical branches in <strong className="font-semibold text-white">Nalasopara, Vasai, Virar &amp; Naigaon</strong>, alongside scheduled coverage across every Mumbai suburb, Thane, Palghar, Navi Mumbai, Pune, Nashik, Nagpur &amp; all 36 Maharashtra districts.
              </p>
            </div>

            <a
              href="/service-areas/"
              onClick={(e) => handleNav(e, '/service-areas/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 hover:text-white whitespace-nowrap shrink-0"
            >
              Explore All {TOTAL_AREA_PAGES_COUNT} Area Pages
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Tier 1: Primary Target Spotlight — Nalasopara, Vasai, Virar & Naigaon (East & West) */}
          <div className="rounded-xl border border-teal-500/40 bg-teal-950/35 p-5 sm:p-6">
            <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p className="text-xs font-semibold tracking-wide text-teal-300 uppercase">
                Main Target Zone · Same-Day Branch Dispatch (East &amp; West)
              </p>
              <span className="text-xs text-slate-300">Open 24/7 · Mon–Sun · Direct Local Technicians</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  city: 'Nalasopara',
                  hub: '/pest-control-nalasopara/',
                  east: '/pest-control-nalasopara-east/',
                  west: '/pest-control-nalasopara-west/',
                  phone: BRANCHES.nalasopara.phone,
                  digits: BRANCHES.nalasopara.phoneDigits,
                  note: 'Main HQ · Yashvant Viva Township',
                },
                {
                  city: 'Vasai',
                  hub: '/pest-control-vasai/',
                  east: '/pest-control-vasai-east/',
                  west: '/pest-control-vasai-west/',
                  phone: BRANCHES.vasai.phone,
                  digits: BRANCHES.vasai.phoneDigits,
                  note: 'Branch · Shree Sai Plaza, Navghar',
                },
                {
                  city: 'Virar',
                  hub: '/pest-control-virar/',
                  east: '/pest-control-virar-east/',
                  west: '/pest-control-virar-west/',
                  phone: BRANCHES.virar.phone,
                  digits: BRANCHES.virar.phoneDigits,
                  note: 'Branch · Vrindavan Complex, Sahakar Nagar',
                },
                {
                  city: 'Naigaon',
                  hub: '/pest-control-naigaon/',
                  east: '/pest-control-naigaon-east/',
                  west: '/pest-control-naigaon-west/',
                  phone: BRANCHES.naigaon.phone,
                  digits: BRANCHES.naigaon.phoneDigits,
                  note: 'Branch · Rashmi Star City East',
                },
              ].map((core) => (
                <div
                  key={core.city}
                  className="flex flex-col justify-between rounded-lg border border-teal-500/30 bg-slate-900/80 p-4"
                >
                  <div>
                    <p className="text-[11px] font-medium text-teal-300">{core.note}</p>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      <a
                        href={core.hub}
                        onClick={(e) => handleNav(e, core.hub)}
                        className="hover:text-teal-300"
                      >
                        Pest Control {core.city}
                      </a>
                    </h3>
                    <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                      <a
                        href={core.east}
                        onClick={(e) => handleNav(e, core.east)}
                        className="rounded-md border border-slate-600 bg-slate-800 px-2.5 py-1 font-medium text-slate-200 hover:border-teal-400 hover:text-white"
                      >
                        {core.city} East
                      </a>
                      <a
                        href={core.west}
                        onClick={(e) => handleNav(e, core.west)}
                        className="rounded-md border border-slate-600 bg-slate-800 px-2.5 py-1 font-medium text-slate-200 hover:border-teal-400 hover:text-white"
                      >
                        {core.city} West
                      </a>
                    </div>
                  </div>
                  <a
                    href={`tel:${core.digits}`}
                    className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-teal-300 hover:text-white tabular-nums"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {core.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 p-1">
            {REGION_GROUP_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRegionGroup(tab.id)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  regionGroup === tab.id
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedRegions.map((reg) => {
              const branch = BRANCHES[reg.branchId];
              const visibleLocalities = reg.localities.slice(0, 4);
              const extraCount = reg.localities.length - visibleLocalities.length;

              return (
                <div
                  key={reg.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-700 bg-slate-800/75 transition-colors hover:border-teal-400/70"
                >
                  <div>
                    <a
                      href={reg.hubUrl}
                      onClick={(e) => handleNav(e, reg.hubUrl)}
                      className="block aspect-[4/3] w-full overflow-hidden border-b border-slate-700 bg-slate-800"
                    >
                      <ResilientImage
                        image={reg.image}
                        borderless={true}
                        showCaption={false}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 390px"
                        className="aspect-[4/3] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </a>
                    <div className="p-6 pb-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-semibold text-teal-300 tabular-nums">
                          {reg.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{reg.isSameDayLocal ? 'Same-Day Local Branch' : 'Scheduled Regional Route'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-300 tabular-nums">{branch.phone}</span>
                      </div>

                      <h3 className="mt-1.5 font-display text-xl font-semibold text-white">
                        <a
                          href={reg.hubUrl}
                          onClick={(e) => handleNav(e, reg.hubUrl)}
                          className="transition-colors hover:text-teal-300"
                        >
                          {reg.regionName}
                        </a>
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">
                        {reg.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-slate-700/80 pt-3 text-xs">
                        {visibleLocalities.map((loc) => (
                          <a
                            key={`${reg.id}-${loc.label}`}
                            href={loc.url}
                            onClick={(e) => handleNav(e, loc.url)}
                            className="text-slate-300 hover:text-teal-300 hover:underline underline-offset-4"
                          >
                            {loc.label}
                          </a>
                        ))}
                        {extraCount > 0 && (
                          <a
                            href={reg.hubUrl}
                            onClick={(e) => handleNav(e, reg.hubUrl)}
                            className="font-medium text-teal-300 hover:underline underline-offset-4"
                          >
                            +{extraCount} more
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 px-6 pt-3 pb-6">
                    <a
                      href={reg.hubUrl}
                      onClick={(e) => handleNav(e, reg.hubUrl)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-white"
                    >
                      <span>Open {reg.regionName} Page</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`tel:${branch.phoneDigits}`}
                      className="text-xs font-medium text-slate-400 hover:text-white tabular-nums"
                    >
                      Call Branch
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {regionGroup === 'all' && filteredRegions.length > 6 && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAllAreas((prev) => !prev)}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-600 bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-teal-400 hover:bg-slate-700 cursor-pointer"
              >
                {showAllAreas
                  ? 'Show Top 6 City Hubs'
                  : `Show All ${filteredRegions.length} City Landing Pages`}
              </button>
              <a
                href="/service-areas/"
                onClick={(e) => handleNav(e, '/service-areas/')}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-500"
              >
                Explore All {TOTAL_AREA_PAGES_COUNT} Area Pages
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}

          {/* Tier 3: Crawlable Complete Mumbai & Maharashtra Hub Directory (Always Rendered in SSR HTML) */}
          <div className="rounded-xl border border-slate-700 bg-slate-800/50 p-5 sm:p-6">
            <h3 className="font-display text-sm font-bold tracking-wide text-teal-300 uppercase">
              Direct Links — All 32 City Hubs Across Mumbai &amp; Maharashtra
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-6 text-xs sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <p className="mb-2 font-semibold text-white">Mumbai Western Suburbs &amp; South/Central</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-slate-300">
                  {[
                    ['Mumbai Hub', '/pest-control-mumbai/'],
                    ['Mira Road', '/pest-control-mira-road/'],
                    ['Bhayandar', '/pest-control-bhayandar/'],
                    ['Dahisar', '/pest-control-dahisar/'],
                    ['Borivali', '/pest-control-borivali/'],
                    ['Kandivali', '/pest-control-kandivali/'],
                    ['Malad', '/pest-control-malad/'],
                    ['Goregaon', '/pest-control-goregaon/'],
                    ['Jogeshwari', '/pest-control-jogeshwari/'],
                    ['Andheri', '/pest-control-andheri/'],
                    ['Vile Parle', '/pest-control-vile-parle/'],
                    ['Santacruz', '/pest-control-santacruz/'],
                    ['Khar', '/pest-control-khar/'],
                    ['Bandra', '/pest-control-bandra/'],
                    ['South & Central Mumbai', '/pest-control-south-mumbai/'],
                  ].map(([label, url]) => (
                    <a
                      key={url}
                      href={url}
                      onClick={(e) => handleNav(e, url)}
                      className="hover:text-teal-300 hover:underline underline-offset-4"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 font-semibold text-white">Eastern Suburbs, Thane &amp; Palghar Belt</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-slate-300">
                  {[
                    ['Nalasopara', '/pest-control-nalasopara/'],
                    ['Vasai', '/pest-control-vasai/'],
                    ['Virar', '/pest-control-virar/'],
                    ['Naigaon', '/pest-control-naigaon/'],
                    ['Kurla', '/pest-control-kurla/'],
                    ['Chembur', '/pest-control-chembur/'],
                    ['Ghatkopar', '/pest-control-ghatkopar/'],
                    ['Powai', '/pest-control-powai/'],
                    ['Mulund', '/pest-control-mulund/'],
                    ['Thane', '/pest-control-thane/'],
                    ['Palghar', '/pest-control-palghar/'],
                    ['Kalyan-Dombivli', '/pest-control-kalyan-dombivli/'],
                  ].map(([label, url]) => (
                    <a
                      key={url}
                      href={url}
                      onClick={(e) => handleNav(e, url)}
                      className="hover:text-teal-300 hover:underline underline-offset-4"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 font-semibold text-white">Navi Mumbai &amp; Major Maharashtra Cities</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-slate-300">
                  {[
                    ['Navi Mumbai', '/pest-control-navi-mumbai/'],
                    ['Pune & PCMC', '/pest-control-pune/'],
                    ['Nashik', '/pest-control-nashik/'],
                    ['Nagpur', '/pest-control-nagpur/'],
                    ['All Maharashtra Regional', '/pest-control-maharashtra/'],
                    ['Full HTML Sitemap', '/sitemap/'],
                  ].map(([label, url]) => (
                    <a
                      key={url}
                      href={url}
                      onClick={(e) => handleNav(e, url)}
                      className="hover:text-teal-300 hover:underline underline-offset-4"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 border-t border-slate-700/80 pt-4 text-xs">
              <p className="mb-2 font-semibold text-white">
                All Maharashtra District &amp; Regional City Pages ({REGION_LOCALITY_LINKS.maharashtra.length} Cities + MMR Satellites)
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-slate-300">
                {[
                  ...REGION_LOCALITY_LINKS.maharashtra,
                  { label: 'Ulhasnagar', url: '/pest-control-ulhasnagar/' },
                  { label: 'Ambernath East', url: '/pest-control-ambernath-east/' },
                  { label: 'Ambernath West', url: '/pest-control-ambernath-west/' },
                  { label: 'Badlapur East', url: '/pest-control-badlapur-east/' },
                  { label: 'Badlapur West', url: '/pest-control-badlapur-west/' },
                  { label: 'Bhiwandi', url: '/pest-control-bhiwandi/' },
                  { label: 'Airoli', url: '/pest-control-airoli/' },
                ].map((loc) => (
                  <a
                    key={loc.url}
                    href={loc.url}
                    onClick={(e) => handleNav(e, loc.url)}
                    className="hover:text-teal-300 hover:underline underline-offset-4"
                  >
                    {loc.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Our Branches – Complete 4-Branch Network */}
      <section className="cv-auto border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-teal-800">
                Our Branch Network · Sole Owner of All Four Branches: {BUSINESS.ownerName}
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Our 4 Verified Branches (Vasai, Virar, Nalasopara &amp; Naigaon)
              </h2>
            </div>
            <a
              href="/branches/"
              onClick={(e) => handleNav(e, '/branches/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
            >
              View branch pages
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {Object.values(BRANCHES).map((b) => {
              const officePhoto =
                b.id === 'nalasopara'
                  ? makeImageSpec(
                      'nalasoparaOffice',
                      'all-in-one-pest-control-nalasopara-office-signboard.jpg',
                      'All In One Pest Control Nalasopara Branch storefront and signboard displaying +91 7250384494',
                      'Verified Office & Signboard – Nalasopara Branch'
                    )
                  : b.id === 'vasai'
                    ? makeImageSpec(
                        'vasaiOffice',
                        'all-in-one-pest-control-vasai-office-signboard.jpg',
                        'All In One Pest Control Vasai Branch storefront and signboard displaying +91 85418 12412',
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
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-slate-50/50"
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
                    <div className="space-y-2.5 p-6">
                      <p className="text-xs font-medium text-teal-800">
                        {b.id === 'nalasopara' ? 'Main Dispatch Hub' : 'Verified Branch'} · {BUSINESS.ownerName}
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {b.id === 'nalasopara'
                          ? `${b.name} — Laxmi Niwas, Yashvant Viva Township`
                          : b.name}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-600">{b.address}</p>
                      <p className="text-xs text-slate-500">
                        {b.coverageSummary} · {b.hours}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2.5 border-t border-slate-200/70 px-6 py-4">
                    <a
                      href={`tel:${b.phoneDigits}`}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-medium text-white hover:bg-teal-800 tabular-nums"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {b.phone}
                    </a>
                    <a
                      href={b.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-teal-700" />
                      WhatsApp
                    </a>
                    <a
                      href={b.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#EA4335]" />
                      Google Profile
                    </a>
                    <a
                      href={`/branches/${b.id}/`}
                      onClick={(e) => handleNav(e, `/branches/${b.id}/`)}
                      className="inline-flex min-h-10 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                    >
                      Details
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div ref={mapWrapperRef} className="min-h-[580px]">
            {BranchMapComp ? (
              <BranchMapComp onNavigate={onNavigate} />
            ) : (
              <div className="flex h-[580px] items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-xs font-medium text-slate-600">
                Loading branch locations map...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. Why Professional Pest Control? */}
      <section className="cv-auto mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-medium text-teal-800">Why Professional Pest Control?</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Why DIY Sprays Often Push Colonies Deeper Instead of Solving Them
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Over-the-counter aerosol sprays only knock down visible insects on open tiles while driving German cockroaches, red ants, and bed bugs further behind electrical boards, modular plywood joints, and shared plumbing shafts.
            </p>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Professional Integrated Pest Management pairs slow-acting non-repellent gel baits, moisture-zone barrier drilling for termites, and entry-gap proofing so nesting colonies decline without soaking kitchen counters in harsh fumes.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-sm font-medium">
              <a
                href="/safety-guidelines/"
                onClick={(e) => handleNav(e, '/safety-guidelines/')}
                className="text-teal-700 underline underline-offset-4 hover:text-teal-800"
              >
                Read Before &amp; After Safety Guidelines
              </a>
              <a
                href="/our-process/"
                onClick={(e) => handleNav(e, '/our-process/')}
                className="text-slate-700 underline underline-offset-4 hover:text-slate-900"
              >
                See Our 4-Step Process
              </a>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-900">1. Targets Root Nesting Cracks</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Reaches concealed cabinet hinges, mattress piping, and door-frame joints rather than only surface spray spots.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-900">2. CIB&amp;RC-Aligned Formulations</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Measured low-odor public-health formulations with clear child, elder, and pet ventilation guidance.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-900">3. Structural Sealing &amp; Hygiene Advice</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Practical advice on drain traps, door sweeps, and damp leaks so infestations do not rebound quickly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Our Work Gallery */}
      <section className="cv-auto mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-teal-800">Our Work Gallery</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Inspection &amp; Hygiene Showcase
            </h2>
          </div>
          <a
            href="/gallery/"
            onClick={(e) => handleNav(e, '/gallery/')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
          >
            View full gallery
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8">
          <GallerySection onNavigate={onNavigate} variant="preview" />
        </div>
      </section>

      {/* 11. Our Working Process */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-teal-800">Our Working Process</p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {page.sections[2]?.h2 || 'How Our 4-Step Visit Works'}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {page.sections[2]?.paragraphs[0]}
              </p>
            </div>
            <a
              href="/our-process/"
              onClick={(e) => handleNav(e, '/our-process/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
            >
              Detailed process guide
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.sections[2]?.h3Sections?.map((step) => (
              <div
                key={step.h3}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-2.5"
              >
                <h3 className="font-display text-base font-bold text-slate-900">{step.h3}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Annual Maintenance Contract (AMC) & Genuine Value Offers */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-teal-800">
                Annual Maintenance Contract (AMC) &amp; Seasonal Offers
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Year-Round Protection Plans for Homes, Societies &amp; Businesses
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/annual-maintenance-contract/"
                onClick={(e) => handleNav(e, '/annual-maintenance-contract/')}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white hover:bg-teal-800 whitespace-nowrap shrink-0"
              >
                Explore AMC Plans
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="/offers/"
                onClick={(e) => handleNav(e, '/offers/')}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                Current Offers
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
              <p className="text-xs font-medium text-teal-800">01 · Home &amp; Flat Quarterly Care</p>
              <h3 className="font-display text-base font-bold text-slate-900">
                Scheduled 3- or 4-Visit Home AMC
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Routine kitchen cockroach gel refresh, ant &amp; drain-fly checks, and seasonal pre-monsoon inspection without repeating heavy sprays.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
              <p className="text-xs font-medium text-teal-800">02 · Co-operative Housing Societies</p>
              <h3 className="font-display text-base font-bold text-slate-900">
                Common-Area Drain, Mosquito &amp; Rodent AMC
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Coordinated meter-room, basement pump-room, garden fogging, and stairwell pest logs for managing committees.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 space-y-2">
              <p className="text-xs font-medium text-teal-800">03 · Food Outlets &amp; Offices</p>
              <h3 className="font-display text-base font-bold text-slate-900">
                Documented Commercial Audit Logs
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Monthly or bi-monthly service records covering pantries, storage racks, and rodent exclusion checkpoints.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Customer Reviews */}
      <section className="cv-auto border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-medium text-teal-800">
                Nalasopara Branch · Top 20 5-Star Highlighted Reviews
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Verified 5-Star Customer Reviews from Our Nalasopara Branch
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                Read highlighted 5.0-star feedback shared by real homeowners across Nalasopara East and West for our cockroach, bed bug, and residential pest treatments—supervised directly by sole owner {BUSINESS.ownerName}.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://g.page/r/CavofWuTz-rIEBE/review"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800 whitespace-nowrap shrink-0"
                >
                  Google Reviews Profile
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="/reviews/"
                  onClick={(e) => handleNav(e, '/reviews/')}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  Share Visit Feedback
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-1.5">
                <p className="text-xs font-semibold text-teal-800">Nalasopara Google Rating</p>
                <p className="font-display text-base font-bold text-slate-900">
                  4.9 / 5 Stars · 179 Reviews
                </p>
                <p className="text-xs leading-relaxed text-slate-600">
                  Authentic homeowner reviews posted publicly on our Nalasopara Google Business Profile.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-1.5">
                <p className="text-xs font-semibold text-teal-800">Direct Escalation</p>
                <p className="font-display text-base font-bold text-slate-900">
                  Follow-Up Accountability
                </p>
                <p className="text-xs leading-relaxed text-slate-600">
                  Every feedback submission is reviewed personally via{' '}
                  <ProtectedEmailLink className="font-medium text-slate-800 hover:text-teal-700" /> and branch helplines.
                </p>
              </div>
            </div>
          </div>

          <NalasoparaReviewsCarousel variant="preview" />
        </div>
      </section>

      {/* 14. Frequently Asked Questions */}
      <section className="cv-auto mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium text-teal-800">Frequently Asked Questions</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Quick Answers Before Booking Your Visit
            </h2>
          </div>
          <a
            href="/faqs/"
            onClick={(e) => handleNav(e, '/faqs/')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
          >
            Browse all FAQs
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <FaqAccordion faqs={page.faqs} />
      </section>

      {/* 15. Latest Blogs */}
      <section className="cv-auto mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-xs font-medium text-teal-800">Latest Blogs · Home Hygiene Guides</p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Practical Pest Prevention Guides
            </h2>
          </div>
          <a
            href="/blog/"
            onClick={(e) => handleNav(e, '/blog/')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
          >
            Browse all articles
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOME_BLOG_PREVIEWS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              onClick={(e) => handleNav(e, post.url)}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-teal-600"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-teal-700">
                  {post.h1}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">{post.aeoSummary}</p>
              </div>
              <p className="mt-4 text-xs font-semibold text-teal-700">Read guide</p>
            </a>
          ))}
        </div>
      </section>

      {/* 16. Contact / Get Free Enquiry */}
      <section id="free-enquiry" className="cv-auto mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <InspectionForm
              defaultService={
                homeBookingMode === 'commercial'
                  ? 'Commercial Pest Control / AMC'
                  : 'Cockroach Pest Control'
              }
              defaultPropertyType={
                homeBookingMode === 'commercial'
                  ? 'Hotel / Restaurant / Commercial Kitchen'
                  : '1 BHK / 2 BHK Apartment'
              }
            />
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <p className="text-xs font-medium text-teal-800">Contact / Get Free Enquiry</p>
              <h2 className="font-display text-2xl font-bold text-slate-900">
                Direct Branch Phone &amp; WhatsApp Lines
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Call or WhatsApp your nearest branch directly, or use +91 7250384494 for Mumbai, Thane, Mira-Bhayandar, and Palghar appointments. Open 24/7 (Monday – Sunday, 24 Hours).
              </p>
            </div>

            <div className="space-y-3">
              {Object.values(BRANCHES).map((b) => (
                <div
                  key={b.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{b.name}</p>
                    <p className="font-mono text-xs text-slate-600 tabular-nums">{b.phone}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${b.phoneDigits}`}
                      className="inline-flex min-h-9 items-center gap-1 rounded-md bg-teal-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-teal-800"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </a>
                    <a
                      href={b.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-teal-700" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs text-slate-600 space-y-1.5">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-teal-700" />
                <ProtectedEmailLink className="font-medium text-slate-800 hover:text-teal-700" />
              </p>
              <p>
                Opening Hours: <strong className="font-semibold text-slate-800">{BUSINESS.serviceHours}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
