import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { SITE_IMAGES } from '../data/business';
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
    id: 'nalasopara-office-signboard',
    category: 'Branch Offices',
    title: 'Nalasopara Branch Office & Signboard',
    locality: 'Yashvant Viva Township, Nalasopara East',
    targetUrl: '/branches/nalasopara/',
    targetLabel: 'View Nalasopara Branch',
    featured: true,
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
    featured: true,
    image: {
      src: SITE_IMAGES.vasaiOffice,
      filename: 'all-in-one-pest-control-vasai-office-signboard.jpg',
      alt: 'All In One Pest Control Vasai Branch storefront and signboard at Shree Sai Plaza displaying +91 85418 12412',
      caption: 'Verified physical branch office and signboard near Vartak College Road, Vasai West (Mob: 85418 12412).',
    },
  },
  {
    id: 'virar-office-signboard',
    category: 'Branch Offices',
    title: 'Virar Branch Office & Signboard',
    locality: 'Sahakar Nagar, Virar East',
    targetUrl: '/branches/virar/',
    targetLabel: 'View Virar Branch',
    featured: true,
    image: {
      src: SITE_IMAGES.virarOffice,
      filename: 'all-in-one-pest-control-virar-office-signboard.jpg',
      alt: 'All In One Pest Control Virar East Branch shopfront and signboard displaying +91 9031384494 and Vrindavan Complex Sahakar Nagar address',
      caption: 'Verified physical branch office at Flat No. 110, Vrindavan Complex, Sahakar Nagar, Virar East (+91 9031384494).',
    },
  },
  {
    id: 'naigaon-office-signboard',
    category: 'Branch Offices',
    title: 'Naigaon Branch Office & Signboard',
    locality: 'Rashmi Star City, Naigaon East',
    targetUrl: '/branches/naigaon/',
    targetLabel: 'View Naigaon Branch',
    featured: true,
    image: {
      src: SITE_IMAGES.naigaonOffice,
      filename: 'all-in-one-pest-control-naigaon-office-signboard.jpg',
      alt: 'All In One Pest Control Naigaon East Branch shopfront and signboard displaying +91 9650816145 and Rashmi Star City Commercial Wing address',
      caption: 'Verified physical branch office at Shop No. 12, Rashmi Star City, Near Naigaon Railway Station East (+91 9650816145).',
    },
  },
  {
    id: 'kitchen-flashlight-inspection',
    category: 'Treatments & Inspection',
    title: 'Modular Kitchen Cabinet Inspection & Gel Baiting',
    locality: 'Residential Flats',
    targetUrl: '/cockroach-pest-control/',
    targetLabel: 'Cockroach Control',
    featured: true,
    image: {
      src: SITE_IMAGES.workCockroachKitchen,
      filename: 'all-in-one-pest-control-cockroach-kitchen-gel-treatment.jpg',
      alt: 'All In One Pest Control technician in branded uniform applying odourless cockroach gel bait inside kitchen cabinet hinges',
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
    featured: true,
    image: {
      src: SITE_IMAGES.workTermiteDrilling,
      filename: 'all-in-one-pest-control-termite-doorframe-drilling-service.jpg',
      alt: 'All In One Pest Control technician in branded uniform drilling discreet barrier holes beside a wooden apartment door frame',
      caption: 'Careful woodwork sounding and drill-fill-seal perimeter barrier protection.',
    },
  },
  {
    id: 'odorless-cockroach-gel',
    category: 'Treatments & Inspection',
    title: 'Balcony, Window Mesh & Lighting Zone Treatment',
    locality: 'Occupied Apartments',
    targetUrl: '/lizard-control/',
    targetLabel: 'Lizard & Spider Control',
    image: {
      src: SITE_IMAGES.workWallDisinfection,
      filename: 'gallery-balcony-window-wall-treatment.jpg',
      alt: 'Indian pest control technician spraying balcony ceiling corners and sliding window mesh tracks',
      caption: 'Targeted perimeter barrier treatment along window meshes, eaves, and wall lights.',
    },
  },
  {
    id: 'bedbug-mattress-inspection',
    category: 'Treatments & Inspection',
    title: 'Bedroom Cot Seam & Skirting Bed Bug Treatment',
    locality: 'Residential & PG Rooms',
    targetUrl: '/bed-bug-pest-control/',
    targetLabel: 'Bed Bug Treatment',
    image: {
      src: SITE_IMAGES.workBedbugSteaming,
      filename: 'all-in-one-pest-control-bedbug-bedroom-spraying-service.jpg',
      alt: 'All In One Pest Control technician in dark teal uniform treating wooden bed corners and bedroom skirting with a stainless sprayer',
      caption: 'Detailed seam, headboard, and skirting treatment with planned follow-up.',
    },
  },
  {
    id: 'clean-kitchen-aftercare',
    category: 'Treatments & Inspection',
    title: 'Post-Treatment Kitchen Hygiene Standard',
    locality: 'Home & Apartment Care',
    targetUrl: '/general-pest-control/',
    targetLabel: 'General Pest Control',
    image: {
      src: SITE_IMAGES.kitchenHygiene,
      filename: 'gallery-spotless-modular-kitchen-hygiene.jpg',
      alt: 'Spotless modern kitchen countertops and cabinetry protected with routine gel hygiene',
      caption: 'Orderly, stain-free kitchen surfaces maintained after scheduled pest visits.',
    },
  },
  {
    id: 'commercial-pantry-amc',
    category: 'Commercial & Societies',
    title: 'Commercial Pantry & Rodent Station Setup',
    locality: 'Offices, Cafes & Clinics',
    targetUrl: '/commercial-pest-control/',
    targetLabel: 'Commercial IPM',
    featured: true,
    image: {
      src: SITE_IMAGES.workRodentCommercial,
      filename: 'all-in-one-pest-control-commercial-kitchen-hygiene-inspection.jpg',
      alt: 'All In One Pest Control technicians inspecting a commercial restaurant kitchen and fitting a tamper-resistant rodent bait station',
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
    featured: true,
    image: {
      src: SITE_IMAGES.brandCommercialOfficeSpraying,
      filename: 'all-in-one-pest-control-commercial-office-pantry-treatment.jpg',
      alt: 'All In One Pest Control technician in branded dark teal uniform spraying along a corporate office pantry counter with brass-wand sprayer',
      caption: 'Low-odor pantry and skirting care scheduled smoothly around active office teams.',
    },
  },
  {
    id: 'rodent-entry-proofing',
    category: 'Treatments & Inspection',
    title: 'Godown & Utility Shaft Rodent Monitoring',
    locality: 'Shops, Clinics & Flats',
    targetUrl: '/rat-rodent-control/',
    targetLabel: 'Rodent Control',
    image: {
      src: SITE_IMAGES.workRodentCommercial,
      filename: 'gallery-rodent-exclusion-utility-proofing.jpg',
      alt: 'Pest control technician positioning lockable rodent bait station along tiled utility wall',
      caption: 'Tamper-resistant bait placement paired with wire-mesh entry-gap sealing advice.',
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
      alt: 'Indian pest technician spraying residential society garden edges and perimeter drains with backpack sprayer',
      caption: 'Coordinated drain larvicide and perimeter fogging ahead of peak monsoon.',
    },
  },
  {
    id: 'ant-fly-window-seal',
    category: 'Treatments & Inspection',
    title: 'Ant Trail & Kitchen Hinge Gel Care',
    locality: 'Pantry & Balcony Edges',
    targetUrl: '/ant-control/',
    targetLabel: 'Ant & Fly Control',
    image: {
      src: SITE_IMAGES.workCockroachKitchen,
      filename: 'gallery-window-sill-ant-fly-prevention.jpg',
      alt: 'Indian pest control technician applying targeted gel bait along indoor wooden cabinet corners',
      caption: 'Non-repellent ant gel and drain maintenance near kitchen and dining windows.',
    },
  },
  {
    id: 'lizard-spider-perimeter',
    category: 'Treatments & Inspection',
    title: 'Balcony Ceiling & Exterior Wall Care',
    locality: 'Hillside & Garden Towers',
    targetUrl: '/spider-control/',
    targetLabel: 'Lizard & Spider Control',
    image: {
      src: SITE_IMAGES.workWallDisinfection,
      filename: 'gallery-wall-balcony-spider-lizard-care.jpg',
      alt: 'Indian pest technician treating exterior balcony ceiling corners and lights with handheld sprayer',
      caption: 'Cobweb removal and perimeter repellent around balcony lights and ventilators.',
    },
  },
  {
    id: 'vasai-virar-society-coverage',
    category: 'Commercial & Societies',
    title: 'Vasai-Virar Co-operative Housing Coverage',
    locality: 'Vasai, Virar, Nalasopara & Naigaon',
    targetUrl: '/annual-maintenance-contract/',
    targetLabel: 'Society AMC',
    image: {
      src: SITE_IMAGES.workMosquitoSprayer,
      filename: 'gallery-vasai-virar-housing-societies.jpg',
      alt: 'Technician performing outdoor perimeter spraying across a co-operative housing society in Vasai-Virar',
      caption: 'Same-day local branch dispatch across core Vasai-Virar townships.',
    },
  },
  {
    id: 'area-nalasopara',
    category: 'Service Areas',
    title: 'Nalasopara Residential Dispatch',
    locality: 'Nalasopara',
    targetUrl: '/pest-control-nalasopara/',
    targetLabel: 'Nalasopara Page',
    image: {
      src: SITE_IMAGES.locNalasopara,
      filename: 'gallery-area-nalasopara.jpg',
      alt: 'All In One Pest Control technician performing anti-termite doorframe protection in a Nalasopara flat',
      caption: 'On-ground apartment and shop coverage in Nalasopara.',
    },
  },
  {
    id: 'area-vasai',
    category: 'Service Areas',
    title: 'Vasai Homes & Garden Societies',
    locality: 'Vasai West & East',
    targetUrl: '/pest-control-vasai/',
    targetLabel: 'Vasai Page',
    image: {
      src: SITE_IMAGES.locVasai,
      filename: 'gallery-area-vasai.jpg',
      alt: 'Candid daytime scene of residential pest inspection support in Vasai',
      caption: 'Local dispatch from our Vasai Branch near Shree Sai Plaza.',
    },
  },
  {
    id: 'area-virar',
    category: 'Service Areas',
    title: 'Virar Townships & Residential Wings',
    locality: 'Virar East & West',
    targetUrl: '/pest-control-virar/',
    targetLabel: 'Virar Page',
    image: {
      src: SITE_IMAGES.locVirar,
      filename: 'gallery-area-virar.jpg',
      alt: 'Candid field visit photograph in Virar residential township',
      caption: 'Same-day local coverage across Sahakar Nagar and Global City, Virar.',
    },
  },
  {
    id: 'area-naigaon',
    category: 'Service Areas',
    title: 'Naigaon New Township Towers',
    locality: 'Naigaon East & West',
    targetUrl: '/pest-control-naigaon/',
    targetLabel: 'Naigaon Page',
    image: {
      src: SITE_IMAGES.locNaigaon,
      filename: 'gallery-area-naigaon.jpg',
      alt: 'Natural candid community inspection scene in Naigaon',
      caption: 'Serving Rashmi Star City and Sunteck WestWorld in Naigaon.',
    },
  },
  {
    id: 'area-mira-road',
    category: 'Service Areas',
    title: 'Mira Road Housing & High-Streets',
    locality: 'Mira-Bhayandar',
    targetUrl: '/pest-control-mira-road/',
    targetLabel: 'Mira Road Page',
    image: {
      src: SITE_IMAGES.locMiraRoad,
      filename: 'gallery-area-mira-road.jpg',
      alt: 'Candid local residential service visit in Mira Road',
      caption: 'Scheduled residential and restaurant pest care in Mira Road.',
    },
  },
  {
    id: 'area-borivali',
    category: 'Service Areas',
    title: 'Borivali Family Co-operative Flats',
    locality: 'Mumbai Western Suburbs',
    targetUrl: '/pest-control-borivali/',
    targetLabel: 'Borivali Page',
    image: {
      src: SITE_IMAGES.locBorivali,
      filename: 'gallery-area-borivali.jpg',
      alt: 'Natural candid inspection support for Borivali residential apartments',
      caption: 'Pre-booked arrival windows for Borivali and IC Colony flats.',
    },
  },
  {
    id: 'area-andheri',
    category: 'Service Areas',
    title: 'Andheri Offices & Apartments',
    locality: 'Andheri East & West',
    targetUrl: '/pest-control-andheri/',
    targetLabel: 'Andheri Page',
    image: {
      src: SITE_IMAGES.locAndheri,
      filename: 'gallery-area-andheri.jpg',
      alt: 'Natural candid photograph of workplace hygiene support in Andheri',
      caption: 'Discreet after-hours corporate and home visits in Andheri.',
    },
  },
  {
    id: 'area-bandra',
    category: 'Service Areas',
    title: 'Bandra Cafes & Heritage Homes',
    locality: 'Bandra West & BKC Edge',
    targetUrl: '/pest-control-bandra/',
    targetLabel: 'Bandra Page',
    image: {
      src: SITE_IMAGES.locBandra,
      filename: 'gallery-area-bandra.jpg',
      alt: 'Natural candid hospitality and home hygiene scene in Bandra',
      caption: 'Scheduled odorless gel and termite protection across Bandra.',
    },
  },
  {
    id: 'area-powai',
    category: 'Service Areas',
    title: 'Powai Lakeside Townships',
    locality: 'Powai & Chandivali',
    targetUrl: '/pest-control-powai/',
    targetLabel: 'Powai Page',
    image: {
      src: SITE_IMAGES.locPowai,
      filename: 'gallery-area-powai.jpg',
      alt: 'Natural candid residential support scene in Powai',
      caption: 'Scheduled residential and campus care in Powai.',
    },
  },
  {
    id: 'area-thane',
    category: 'Service Areas',
    title: 'Thane & Ghodbunder Road Societies',
    locality: 'Thane',
    targetUrl: '/pest-control-thane/',
    targetLabel: 'Thane Page',
    image: {
      src: SITE_IMAGES.locThane,
      filename: 'gallery-area-thane.jpg',
      alt: 'Natural candid society inspection scene in Thane',
      caption: 'Scheduled home and AMC appointments across Thane.',
    },
  },
  {
    id: 'area-palghar',
    category: 'Service Areas',
    title: 'Palghar Independent Homes & Plots',
    locality: 'Palghar Corridor',
    targetUrl: '/pest-control-palghar/',
    targetLabel: 'Palghar Page',
    image: {
      src: SITE_IMAGES.locPalghar,
      filename: 'gallery-area-palghar.jpg',
      alt: 'Natural candid outdoor residential termite care scene in Palghar',
      caption: 'Pre-scheduled soil barrier and rodent care in Palghar.',
    },
  },
];

interface GallerySectionProps {
  onNavigate: (url: string) => void;
  variant?: 'preview' | 'full';
}

export default function GallerySection({ onNavigate, variant = 'full' }: GallerySectionProps) {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePool =
    variant === 'preview'
      ? GALLERY_ITEMS.filter((item) => item.category !== 'Branch Offices').slice(0, 8)
      : GALLERY_ITEMS;
  const filteredItems =
    category === 'All'
      ? visiblePool
      : visiblePool.filter((item) => item.category === category);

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

  const categories: GalleryCategory[] =
    variant === 'preview'
      ? ['All', 'Treatments & Inspection', 'Commercial & Societies']
      : ['All', 'Treatments & Inspection', 'Commercial & Societies', 'Branch Offices', 'Service Areas'];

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

      {/* Bento Media Grid */}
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
                className="relative block w-full overflow-hidden border-b border-slate-200 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                aria-label={`Open full view of ${item.title}`}
              >
                <ResilientImage
                  image={item.image}
                  borderless={true}
                  showCaption={false}
                  className={`w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02] ${
                    isHeroTile ? 'aspect-[4/3] lg:h-full lg:min-h-[380px]' : 'aspect-[4/3]'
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
              <img
                src={activeLightboxItem.image.src}
                alt={activeLightboxItem.image.alt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[68vh] w-full object-contain"
              />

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
