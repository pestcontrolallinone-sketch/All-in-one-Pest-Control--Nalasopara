import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { SITE_IMAGES, getResponsiveImageMeta } from '../data/business';
import { ImageSeoSpec } from '../types/seo';
import ResilientImage from './ResilientImage';

type GalleryCategory =
  | 'All'
  | 'Treatments & Inspection'
  | 'Commercial & Societies'
  | 'Branch Offices'
  | 'Service Areas';

interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  locality: string;
  targetUrl: string;
  targetLabel: string;
  featured?: boolean;
  image: ImageSeoSpec;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'area-vasai-field-dispatch',
    category: 'Service Areas',
    title: 'Vasai Co-operative Societies Dispatch',
    locality: 'Vasai West & East',
    targetUrl: '/pest-control-vasai/',
    targetLabel: 'Open Vasai Page',
    featured: true,
    image: {
      src: SITE_IMAGES.locVasai,
      filename: 'gallery-vasai-cooperative-society-dispatch.jpg',
      alt: 'All In One Pest Control field specialist arriving at a residential co-operative housing society gate in Vasai',
      caption: 'Local field dispatch from our Vasai Branch at Shree Sai Plaza near Vartak College Road.',
    },
  },
  {
    id: 'area-naigaon-courtyard',
    category: 'Service Areas',
    title: 'Naigaon Apartment Courtyard Coverage',
    locality: 'Naigaon East & West',
    targetUrl: '/pest-control-naigaon/',
    targetLabel: 'Open Naigaon Page',
    featured: true,
    image: {
      src: SITE_IMAGES.locNaigaon,
      filename: 'gallery-naigaon-apartment-courtyard-visit.jpg',
      alt: 'Technician walking into a residential apartment block courtyard in Naigaon for scheduled flat care',
      caption: 'Serving Rashmi Star City, Juchandra, and Sunteck WestWorld near Naigaon Station East.',
    },
  },
  {
    id: 'virar-wardrobe-wood-inspection',
    category: 'Treatments & Inspection',
    title: 'Wardrobe Hinges & Bedroom Termite Check',
    locality: 'Virar West & Global City',
    targetUrl: '/pest-control-virar/',
    targetLabel: 'Open Virar Page',
    featured: true,
    image: {
      src: SITE_IMAGES.locVirarWest,
      filename: 'gallery-bedroom-wooden-wardrobe-hinge-check.jpg',
      alt: 'Technician inspecting internal wooden wardrobe hinges inside a residential bedroom in Virar West',
      caption: 'Careful hinge-by-hinge sounding and woodwork inspection around occupied bedrooms.',
    },
  },
  {
    id: 'naigaon-clinic-pharmacy-care',
    category: 'Commercial & Societies',
    title: 'Clinic & Medical Store Hygiene Maintenance',
    locality: 'Naigaon & Vasai Retail',
    targetUrl: '/office-shop-pest-control/',
    targetLabel: 'Clinic & Shop Care',
    featured: true,
    image: {
      src: SITE_IMAGES.locNaigaonEast,
      filename: 'gallery-medical-clinic-shop-pest-hygiene.jpg',
      alt: 'Technician inspecting clean dispensing shelves inside a neighborhood clinic and medical store',
      caption: 'Odorless cabinet gel and discreet baiting around pharmacies, clinics, and retail counters.',
    },
  },
  {
    id: 'thane-wooden-console-inspection',
    category: 'Treatments & Inspection',
    title: 'Living Room Woodwork & Skirting Inspection',
    locality: 'Thane & Ghodbunder Road',
    targetUrl: '/pest-control-thane/',
    targetLabel: 'Open Thane Page',
    featured: true,
    image: {
      src: SITE_IMAGES.locThane,
      filename: 'gallery-living-room-tv-unit-termite-check.jpg',
      alt: 'Technician consulting a homeowner while inspecting lower wooden console edges inside a Thane flat',
      caption: 'On-site inspection of wooden entertainment units and skirting edges before treatment.',
    },
  },
  {
    id: 'andheri-hotel-headboard-check',
    category: 'Commercial & Societies',
    title: 'Hotel & Guest-Room Headboard Bed Bug Check',
    locality: 'Andheri East & West',
    targetUrl: '/restaurant-hotel-pest-control/',
    targetLabel: 'Hotel IPM',
    image: {
      src: SITE_IMAGES.locAndheriEast,
      filename: 'gallery-hotel-headboard-bedbug-inspection.jpg',
      alt: 'Pest specialist checking wooden headboard crevices with an inspection torch in Andheri',
      caption: 'Thorough flashlight seam and switchboard plate check for hotels, PGs, and residences.',
    },
  },
  {
    id: 'nalasopara-office-signboard',
    category: 'Branch Offices',
    title: 'Nalasopara Branch Office & Signboard',
    locality: 'Yashvant Viva Township, Nalasopara East',
    targetUrl: '/branches/nalasopara/',
    targetLabel: 'View Nalasopara Branch',
    image: {
      src: SITE_IMAGES.nalasoparaOffice,
      filename: 'all-in-one-pest-control-nalasopara-office-signboard.jpg',
      alt: 'All In One Pest Control Nalasopara Branch storefront and signboard displaying +91 7250384494',
      caption: 'Verified physical branch office and customer helpline desk in Nalasopara East.',
    },
  },
  {
    id: 'vasai-office-signboard',
    category: 'Branch Offices',
    title: 'Vasai Branch Office & Signboard',
    locality: 'Shree Sai Plaza, Vasai West',
    targetUrl: '/branches/vasai/',
    targetLabel: 'View Vasai Branch',
    image: {
      src: SITE_IMAGES.vasaiOffice,
      filename: 'all-in-one-pest-control-vasai-office-signboard.jpg',
      alt: 'All In One Pest Control Vasai Branch storefront and signboard at Shree Sai Plaza displaying +91 85418 12412',
      caption: 'Verified physical branch office near Vartak College Road, Vasai West (Mob: 85418 12412).',
    },
  },
  {
    id: 'virar-office-signboard',
    category: 'Branch Offices',
    title: 'Virar Branch Office & Signboard',
    locality: 'Sahakar Nagar, Virar East',
    targetUrl: '/branches/virar/',
    targetLabel: 'View Virar Branch',
    image: {
      src: SITE_IMAGES.virarOffice,
      filename: 'all-in-one-pest-control-virar-office-signboard.jpg',
      alt: 'All In One Pest Control Virar East Branch shopfront and signboard displaying +91 9031384494',
      caption: 'Verified physical branch office at Flat No. 110, Vrindavan Complex, Virar East (+91 9031384494).',
    },
  },
  {
    id: 'naigaon-office-signboard',
    category: 'Branch Offices',
    title: 'Naigaon Branch Office & Signboard',
    locality: 'Rashmi Star City, Naigaon East',
    targetUrl: '/branches/naigaon/',
    targetLabel: 'View Naigaon Branch',
    image: {
      src: SITE_IMAGES.naigaonOffice,
      filename: 'all-in-one-pest-control-naigaon-office-signboard.jpg',
      alt: 'All In One Pest Control Naigaon East Branch shopfront and signboard displaying +91 9650816145',
      caption: 'Verified physical branch office at Shop No. 12, Rashmi Star City, Naigaon East (+91 9650816145).',
    },
  },
  {
    id: 'kitchen-flashlight-inspection',
    category: 'Treatments & Inspection',
    title: 'Modular Kitchen Cabinet Gel Baiting',
    locality: 'Residential Flats',
    targetUrl: '/cockroach-pest-control/',
    targetLabel: 'Cockroach Control',
    image: {
      src: SITE_IMAGES.workCockroachKitchen,
      filename: 'all-in-one-pest-control-cockroach-kitchen-gel-treatment.jpg',
      alt: 'Technician applying odourless cockroach gel bait inside kitchen cabinet hinges',
      caption: 'Clean hinge-by-hinge kitchen gel application without disturbing daily utensils.',
    },
  },
  {
    id: 'termite-wood-protection',
    category: 'Treatments & Inspection',
    title: 'Door Frame Drill-Fill-Seal Termite Barrier',
    locality: 'Vasai & Virar Homes',
    targetUrl: '/termite-control/',
    targetLabel: 'Termite Control',
    image: {
      src: SITE_IMAGES.workTermiteDrilling,
      filename: 'all-in-one-pest-control-termite-doorframe-drilling-service.jpg',
      alt: 'Technician drilling discreet barrier holes beside a wooden apartment door frame',
      caption: 'Careful woodwork sounding and drill-fill-seal perimeter barrier protection.',
    },
  },
  {
    id: 'bedbug-mattress-inspection',
    category: 'Treatments & Inspection',
    title: 'Bedroom Cot Seam Bed Bug Treatment',
    locality: 'Residential & PG Rooms',
    targetUrl: '/bed-bug-pest-control/',
    targetLabel: 'Bed Bug Treatment',
    image: {
      src: SITE_IMAGES.workBedbugSteaming,
      filename: 'all-in-one-pest-control-bedbug-bedroom-spraying-service.jpg',
      alt: 'Technician treating wooden bed corners and mattress seams with stainless sprayer',
      caption: 'Detailed seam, headboard, and skirting treatment with planned follow-up.',
    },
  },
  {
    id: 'commercial-pantry-amc',
    category: 'Commercial & Societies',
    title: 'Commercial Pantry & Rodent Station Setup',
    locality: 'Offices, Cafes & Clinics',
    targetUrl: '/commercial-pest-control/',
    targetLabel: 'Commercial IPM',
    image: {
      src: SITE_IMAGES.workRodentCommercial,
      filename: 'all-in-one-pest-control-commercial-kitchen-hygiene-inspection.jpg',
      alt: 'Technician inspecting commercial storage shelves and fitting tamper-resistant rodent bait station',
      caption: 'Scheduled monthly and quarterly hygiene visits with written audit logs for workplaces and eateries.',
    },
  },
  {
    id: 'commercial-office-spraying-gallery',
    category: 'Commercial & Societies',
    title: 'Corporate Office & Pantry Perimeter Treatment',
    locality: 'Mumbai, Andheri & Thane',
    targetUrl: '/office-shop-pest-control/',
    targetLabel: 'Office & Shop Pest Care',
    image: {
      src: SITE_IMAGES.brandCommercialOfficeSpraying,
      filename: 'all-in-one-pest-control-commercial-office-pantry-treatment.jpg',
      alt: 'All In One Pest Control technician treating corporate office pantry counter with brass-wand sprayer',
      caption: 'Low-odor pantry and skirting care scheduled smoothly around active office teams.',
    },
  },
  {
    id: 'mosquito-society-perimeter',
    category: 'Treatments & Inspection',
    title: 'Society Garden & Drain Larvicide Spraying',
    locality: 'Housing Societies',
    targetUrl: '/mosquito-control/',
    targetLabel: 'Mosquito Control',
    image: {
      src: SITE_IMAGES.workMosquitoSprayer,
      filename: 'gallery-society-garden-mosquito-control.jpg',
      alt: 'Pest technician spraying residential society garden edges and perimeter drains with backpack sprayer',
      caption: 'Coordinated drain larvicide and perimeter fogging ahead of peak monsoon.',
    },
  },
  {
    id: 'lizard-balcony-wall-barrier',
    category: 'Treatments & Inspection',
    title: 'Balcony Ceiling & Wall Lighting Treatment',
    locality: 'High-Rise Flats',
    targetUrl: '/lizard-control/',
    targetLabel: 'Lizard Control',
    image: {
      src: SITE_IMAGES.workWallDisinfection,
      filename: 'gallery-balcony-wall-lighting-barrier.jpg',
      alt: 'Pest technician treating exterior balcony ceiling corner and window frame',
      caption: 'Targeted perimeter barrier treatment along window meshes, eaves, and wall lights.',
    },
  },
];

interface GallerySectionProps {
  onNavigate: (url: string) => void;
  variant?: 'preview' | 'full';
}

export default function GallerySection({ onNavigate, variant = 'full' }: GallerySectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [showAll, setShowAll] = useState(variant === 'full');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePool = GALLERY_ITEMS;
  const categoryFiltered =
    category === 'All'
      ? visiblePool
      : visiblePool.filter((item) => item.category === category);
  const filteredItems =
    variant === 'preview' && !showAll && category === 'All'
      ? categoryFiltered.slice(0, 1)
      : categoryFiltered;
  const isCompactSingle = variant === 'preview' && !showAll && category === 'All';

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredItems.length]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    setLightboxIndex(null);
    onNavigate(url);
  };

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  const categories: GalleryCategory[] = [
    'All',
    'Treatments & Inspection',
    'Commercial & Societies',
    'Branch Offices',
    'Service Areas',
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1">
          {categories.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setCategory(tab);
                setLightboxIndex(null);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === tab
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'All' ? `All (${visiblePool.length})` : tab}
            </button>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          Click any photograph to open full-screen inspection view
        </p>
      </div>

      {/* Bento Media Grid (or single spotlight card on homepage preview) */}
      {isCompactSingle && filteredItems[0] ? (
        (() => {
          const item = filteredItems[0];
          return (
            <article className="group grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-teal-600 md:grid-cols-12">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                className="relative block w-full overflow-hidden border-b border-slate-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 md:col-span-6 md:border-r md:border-b-0"
                aria-label={`Open full view of ${item.title}`}
              >
                <ResilientImage
                  image={item.image}
                  borderless={true}
                  showCaption={false}
                  sizes="(max-width: 768px) 92vw, 580px"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] md:h-full md:min-h-[280px]"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  <Expand className="h-3 w-3" />
                  Zoom
                </span>
              </button>

              <div className="flex flex-col justify-center gap-4 p-6 md:col-span-6 md:p-8">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.locality}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {item.image.caption}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={item.targetUrl}
                    onClick={(e) => handleNav(e, item.targetUrl)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
                  >
                    {item.targetLabel}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowAll(true)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Show All {visiblePool.length} Photos
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })()
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredItems.map((item, idx) => {
            const isHeroTile = category === 'All' && idx === 0;
            return (
              <article
                key={item.id}
                className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-teal-600 ${
                  isHeroTile ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`relative block w-full overflow-hidden border-b border-slate-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    item.id === 'nalasopara-office-signboard'
                      ? 'flex aspect-[4/3] items-center justify-center bg-slate-100'
                      : ''
                  }`}
                  aria-label={`Open full view of ${item.title}`}
                >
                  <ResilientImage
                    image={item.image}
                    borderless={true}
                    showCaption={false}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 340px"
                    className={`w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] ${
                      item.id === 'nalasopara-office-signboard'
                        ? 'aspect-[16/9]'
                        : isHeroTile
                          ? 'aspect-[4/3] lg:h-full lg:min-h-[380px]'
                          : 'aspect-[4/3]'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-slate-900/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                    <Expand className="h-3 w-3" />
                    Zoom
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-4 space-y-2.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.locality}</span>
                    </div>
                    <h3 className="mt-1 font-display text-sm font-bold text-slate-900 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {item.image.caption}
                    </p>
                  </div>

                  <div className="pt-1">
                    <a
                      href={item.targetUrl}
                      onClick={(e) => handleNav(e, item.targetUrl)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap shrink-0"
                    >
                      {item.targetLabel}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {variant === 'preview' && showAll && category === 'All' && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setShowAll(false)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap cursor-pointer"
          >
            Show Only 1 Featured Photo
            <ChevronDown className="h-3.5 w-3.5 rotate-180" />
          </button>
        </div>
      )}

      {/* Fullscreen Lightbox Viewer */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-slate-800 bg-slate-900 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs text-slate-400">
                  {activeLightboxItem.category} · {activeLightboxItem.locality} ·{' '}
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {filteredItems.length}
                  </span>
                </p>
                <h3 className="truncate font-display text-base font-bold text-white">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery viewer"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 text-slate-200 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative bg-black">
              {(() => {
                const lbMeta = getResponsiveImageMeta(activeLightboxItem.image.src);
                return (
                  <img
                    src={activeLightboxItem.image.src}
                    srcSet={lbMeta.srcSet}
                    sizes="90vw"
                    alt={activeLightboxItem.image.alt}
                    title={activeLightboxItem.image.caption}
                    width={lbMeta.width}
                    height={lbMeta.height}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="mx-auto max-h-[68vh] w-full object-contain"
                  />
                );
              })()}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg bg-slate-900/80 text-white transition-colors hover:bg-slate-800"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next photo"
                    className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg bg-slate-900/80 text-white transition-colors hover:bg-slate-800"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 px-5 py-4">
              <p className="text-sm text-slate-300">{activeLightboxItem.image.caption}</p>
              <a
                href={activeLightboxItem.targetUrl}
                onClick={(e) => handleNav(e, activeLightboxItem.targetUrl)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-teal-600 whitespace-nowrap shrink-0"
              >
                {activeLightboxItem.targetLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
