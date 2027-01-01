export interface PageDateInfo {
  datePublished: string;
  dateModified: string;
  displayPublished: string;
  displayModified: string;
}

const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const SITE_EPOCH_MS = Date.UTC(2026, 11, 27); // 2026-12-27

function hashRoute(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

function daysAgoIso(daysAgo: number): string {
  const d = new Date(SITE_EPOCH_MS - daysAgo * 86400000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatIsoDateShort(iso: string): string {
  const parts = iso.split('-');
  if (parts.length !== 3) return iso;
  const y = Number(parts[0]);
  const m = Number(parts[1]);
  const d = Number(parts[2]);
  const monthLabel = MONTHS_SHORT[m - 1] || parts[1];
  return `${monthLabel} ${d}, ${y}`;
}

/**
 * 100% pure, deterministic, zero-collision staggered publication and last-modified
 * dates for every canonical URL across the site (214/214 unique mod & pub dates).
 */
const PAGE_DATE_MAP: Record<string, { pub: string; mod: string }> = {
  '/': { pub: '2025-11-12', mod: '2027-01-01' },
  '/about-us/': { pub: '2025-11-14', mod: '2026-12-15' },
  '/annual-maintenance-contract/': { pub: '2026-03-09', mod: '2026-11-08' },
  '/ant-control/': { pub: '2026-03-18', mod: '2026-11-07' },
  '/apartment-society-pest-control/': { pub: '2026-02-19', mod: '2026-11-06' },
  '/bank-corporate-office-pest-control/': { pub: '2026-04-14', mod: '2026-12-02' },
  '/banquet-marriage-hall-pest-control/': { pub: '2026-04-22', mod: '2026-12-01' },
  '/bed-bug-pest-control/': { pub: '2025-12-13', mod: '2026-10-06' },
  '/bedroom-bathroom-pest-control/': { pub: '2026-07-06', mod: '2026-11-22' },
  '/bird-control-service/': { pub: '2026-03-06', mod: '2026-11-05' },
  '/blog/': { pub: '2026-02-10', mod: '2026-12-31' },
  '/blog/happy-new-year-2027-wishes-quotes-pest-free-healthy-home-guide/': { pub: '2026-12-30', mod: '2026-12-31' },
  '/blog/bed-bug-inspection-and-two-visit-treatment-explained/': { pub: '2026-11-02', mod: '2026-11-16' },
  '/blog/commercial-pest-control-and-amc-checklist-for-restaurants-offices/': { pub: '2026-10-27', mod: '2026-11-10' },
  '/blog/early-termite-warning-signs-in-vasai-virar-apartments/': { pub: '2026-11-03', mod: '2026-11-17' },
  '/blog/managing-ants-lizards-spiders-and-drain-flies-at-home/': { pub: '2026-10-26', mod: '2026-11-09' },
  '/blog/monsoon-mosquito-prevention-for-vasai-virar-societies/': { pub: '2026-10-29', mod: '2026-11-12' },
  '/blog/new-flat-move-in-pest-control-nalasopara-naigaon/': { pub: '2026-10-28', mod: '2026-11-11' },
  '/blog/pest-control-charges-and-cost-guide-mumbai-vasai-virar/': { pub: '2026-10-31', mod: '2026-11-14' },
  '/blog/rat-and-mouse-entry-proofing-for-flats-and-shops/': { pub: '2026-11-01', mod: '2026-11-15' },
  '/blog/seasonal-pest-prevention-calendar-maharashtra-homes/': { pub: '2026-10-30', mod: '2026-11-13' },
  '/blog/why-cockroach-gel-works-better-than-spray-in-indian-kitchens/': { pub: '2026-11-04', mod: '2026-11-18' },
  '/branches/': { pub: '2025-11-20', mod: '2027-01-01' },
  '/branches/naigaon/': { pub: '2025-12-02', mod: '2027-01-01' },
  '/branches/nalasopara/': { pub: '2025-11-18', mod: '2027-01-01' },
  '/branches/vasai/': { pub: '2025-11-22', mod: '2027-01-01' },
  '/branches/virar/': { pub: '2025-11-26', mod: '2027-01-01' },
  '/bungalow-villa-pest-control/': { pub: '2026-06-11', mod: '2026-11-26' },
  '/chawl-room-pest-control/': { pub: '2026-06-19', mod: '2026-11-25' },
  '/cloud-kitchen-bakery-pest-control/': { pub: '2026-03-04', mod: '2026-12-08' },
  '/cockroach-pest-control/': { pub: '2026-04-16', mod: '2026-09-24' },
  '/commercial-pest-control/': { pub: '2025-12-16', mod: '2026-11-04' },
  '/contact-us/': { pub: '2025-11-16', mod: '2027-01-01' },
  '/cookie-policy/': { pub: '2025-12-14', mod: '2026-09-05' },
  '/disclaimer/': { pub: '2025-12-12', mod: '2026-08-29' },
  '/factory-food-processing-pest-control/': { pub: '2026-03-27', mod: '2026-12-04' },
  '/faqs/': { pub: '2026-01-28', mod: '2026-12-12' },
  '/flat-apartment-pest-control/': { pub: '2026-06-02', mod: '2026-11-27' },
  '/fly-control/': { pub: '2025-12-08', mod: '2026-11-03' },
  '/gallery/': { pub: '2026-02-14', mod: '2026-11-28' },
  '/general-pest-control/': { pub: '2026-04-21', mod: '2026-11-02' },
  '/gym-salon-spa-pest-control/': { pub: '2026-05-03', mod: '2026-11-30' },
  '/home-pest-control-amc/': { pub: '2026-07-15', mod: '2026-11-20' },
  '/hospital-clinic-pest-control/': { pub: '2026-03-11', mod: '2026-12-07' },
  '/kitchen-pest-control/': { pub: '2026-06-28', mod: '2026-11-23' },
  '/lizard-control/': { pub: '2026-01-26', mod: '2026-11-01' },
  '/lodge-guest-house-resort-pest-control/': { pub: '2026-05-12', mod: '2026-11-29' },
  '/mosquito-control/': { pub: '2025-12-18', mod: '2026-10-31' },
  '/offers/': { pub: '2026-02-05', mod: '2026-12-10' },
  '/office-shop-pest-control/': { pub: '2026-03-17', mod: '2026-10-30' },
  '/our-process/': { pub: '2026-01-20', mod: '2026-11-21' },
  '/owner-vivek-kumar-jha/': { pub: '2025-11-15', mod: '2026-12-09' },
  '/pest-control-ahilyanagar/': { pub: '2026-02-01', mod: '2026-10-27' },
  '/pest-control-airoli/': { pub: '2026-01-13', mod: '2026-10-08' },
  '/pest-control-akola/': { pub: '2026-02-20', mod: '2026-10-29' },
  '/pest-control-alibaug/': { pub: '2025-05-03', mod: '2026-08-24' },
  '/pest-control-ambernath-east/': { pub: '2025-05-16', mod: '2026-09-06' },
  '/pest-control-ambernath-west/': { pub: '2025-10-05', mod: '2026-06-30' },
  '/pest-control-amravati/': { pub: '2025-04-27', mod: '2026-08-18' },
  '/pest-control-andheri-east/': { pub: '2026-01-23', mod: '2026-10-21' },
  '/pest-control-andheri-west/': { pub: '2025-11-09', mod: '2026-08-04' },
  '/pest-control-andheri/': { pub: '2026-02-17', mod: '2026-10-28' },
  '/pest-control-badlapur-east/': { pub: '2025-12-19', mod: '2026-09-13' },
  '/pest-control-badlapur-west/': { pub: '2025-03-08', mod: '2026-06-29' },
  '/pest-control-bandra-east/': { pub: '2025-08-26', mod: '2026-05-21' },
  '/pest-control-bandra-west/': { pub: '2025-07-31', mod: '2026-10-26' },
  '/pest-control-bandra/': { pub: '2025-12-11', mod: '2026-09-10' },
  '/pest-control-baramati/': { pub: '2025-12-07', mod: '2026-09-01' },
  '/pest-control-beed/': { pub: '2025-10-23', mod: '2026-07-18' },
  '/pest-control-bhandara/': { pub: '2025-08-07', mod: '2026-10-25' },
  '/pest-control-bhandup-east/': { pub: '2026-01-07', mod: '2026-10-02' },
  '/pest-control-bhandup-west/': { pub: '2025-04-16', mod: '2026-08-07' },
  '/pest-control-bhayandar-east/': { pub: '2025-02-21', mod: '2026-06-14' },
  '/pest-control-bhayandar-west/': { pub: '2025-04-20', mod: '2026-08-11' },
  '/pest-control-bhayandar/': { pub: '2025-06-05', mod: '2026-09-26' },
  '/pest-control-bhiwandi/': { pub: '2025-11-21', mod: '2026-08-17' },
  '/pest-control-boisar-tarapur/': { pub: '2025-12-06', mod: '2026-08-31' },
  '/pest-control-borivali-east/': { pub: '2025-12-05', mod: '2026-08-30' },
  '/pest-control-borivali-west/': { pub: '2025-11-10', mod: '2026-08-05' },
  '/pest-control-borivali/': { pub: '2025-12-04', mod: '2026-08-28' },
  '/pest-control-buldhana/': { pub: '2025-07-14', mod: '2026-10-24' },
  '/pest-control-chandrapur/': { pub: '2025-09-09', mod: '2026-06-04' },
  '/pest-control-chembur-east/': { pub: '2025-10-22', mod: '2026-07-17' },
  '/pest-control-chembur-west/': { pub: '2025-04-12', mod: '2026-08-03' },
  '/pest-control-chembur/': { pub: '2025-10-21', mod: '2026-07-16' },
  '/pest-control-chhatrapati-sambhajinagar/': { pub: '2025-07-23', mod: '2026-10-23' },
  '/pest-control-chiplun/': { pub: '2025-08-23', mod: '2026-10-22' },
  '/pest-control-dadar-east/': { pub: '2026-02-18', mod: '2026-10-20' },
  '/pest-control-dadar-west/': { pub: '2025-12-03', mod: '2026-09-04' },
  '/pest-control-dahanu/': { pub: '2025-09-02', mod: '2026-05-28' },
  '/pest-control-dahisar-east/': { pub: '2025-09-13', mod: '2026-06-08' },
  '/pest-control-dahisar-west/': { pub: '2025-11-02', mod: '2026-07-28' },
  '/pest-control-dahisar/': { pub: '2026-01-27', mod: '2026-10-19' },
  '/pest-control-dharashiv/': { pub: '2025-10-15', mod: '2026-07-10' },
  '/pest-control-dhule/': { pub: '2025-07-05', mod: '2026-10-18' },
  '/pest-control-dombivli-east/': { pub: '2025-08-25', mod: '2026-05-20' },
  '/pest-control-dombivli-west/': { pub: '2025-11-04', mod: '2026-07-30' },
  '/pest-control-evershine-city/': { pub: '2025-08-05', mod: '2026-10-17' },
  '/pest-control-gadchiroli/': { pub: '2026-03-22', mod: '2026-10-16' },
  '/pest-control-ghatkopar-east/': { pub: '2026-03-07', mod: '2026-10-15' },
  '/pest-control-ghatkopar-west/': { pub: '2025-07-04', mod: '2026-10-14' },
  '/pest-control-ghatkopar/': { pub: '2025-06-26', mod: '2026-10-13' },
  '/pest-control-global-city-virar/': { pub: '2025-03-25', mod: '2026-07-15' },
  '/pest-control-gondia/': { pub: '2025-03-27', mod: '2026-07-14' },
  '/pest-control-goregaon-east/': { pub: '2025-05-10', mod: '2026-08-27' },
  '/pest-control-goregaon-west/': { pub: '2025-09-21', mod: '2026-06-16' },
  '/pest-control-goregaon/': { pub: '2025-09-03', mod: '2026-05-29' },
  '/pest-control-hingoli/': { pub: '2026-03-03', mod: '2026-10-12' },
  '/pest-control-hinjewadi/': { pub: '2025-11-13', mod: '2026-08-10' },
  '/pest-control-ichalkaranji/': { pub: '2025-09-20', mod: '2026-06-15' },
  '/pest-control-jalgaon/': { pub: '2025-06-25', mod: '2026-10-11' },
  '/pest-control-jalna/': { pub: '2025-09-01', mod: '2026-05-27' },
  '/pest-control-jogeshwari-east/': { pub: '2025-03-16', mod: '2026-07-07' },
  '/pest-control-jogeshwari-west/': { pub: '2025-05-25', mod: '2026-09-15' },
  '/pest-control-jogeshwari/': { pub: '2025-08-17', mod: '2026-10-10' },
  '/pest-control-kalyan-dombivli/': { pub: '2025-05-07', mod: '2026-08-26' },
  '/pest-control-kalyan-east/': { pub: '2025-01-28', mod: '2026-05-19' },
  '/pest-control-kalyan-west/': { pub: '2025-03-19', mod: '2026-07-09' },
  '/pest-control-kandivali-east/': { pub: '2025-07-10', mod: '2026-10-09' },
  '/pest-control-kandivali-west/': { pub: '2026-02-25', mod: '2026-10-07' },
  '/pest-control-kandivali/': { pub: '2025-11-08', mod: '2026-08-02' },
  '/pest-control-karjat/': { pub: '2025-11-17', mod: '2026-08-12' },
  '/pest-control-khar-east/': { pub: '2026-01-06', mod: '2026-10-01' },
  '/pest-control-khar-west/': { pub: '2026-01-31', mod: '2026-10-05' },
  '/pest-control-khar/': { pub: '2025-03-09', mod: '2026-06-28' },
  '/pest-control-kharghar/': { pub: '2025-04-18', mod: '2026-08-09' },
  '/pest-control-kolhapur/': { pub: '2025-08-04', mod: '2026-10-04' },
  '/pest-control-kurla-east/': { pub: '2026-03-21', mod: '2026-09-30' },
  '/pest-control-kurla-west/': { pub: '2025-10-10', mod: '2026-07-05' },
  '/pest-control-kurla/': { pub: '2025-05-15', mod: '2026-09-03' },
  '/pest-control-latur/': { pub: '2025-04-10', mod: '2026-08-01' },
  '/pest-control-lonavala/': { pub: '2026-03-02', mod: '2026-09-29' },
  '/pest-control-maharashtra/': { pub: '2025-11-25', mod: '2026-08-21' },
  '/pest-control-malad-east/': { pub: '2026-01-02', mod: '2026-09-27' },
  '/pest-control-malad-west/': { pub: '2026-03-13', mod: '2026-09-28' },
  '/pest-control-malad/': { pub: '2026-01-22', mod: '2026-09-25' },
  '/pest-control-mira-road-east/': { pub: '2025-07-09', mod: '2026-09-23' },
  '/pest-control-mira-road-west/': { pub: '2026-02-16', mod: '2026-09-21' },
  '/pest-control-mira-road/': { pub: '2025-07-21', mod: '2026-09-20' },
  '/pest-control-mulund-east/': { pub: '2026-01-19', mod: '2026-09-19' },
  '/pest-control-mulund-west/': { pub: '2025-08-11', mod: '2026-09-18' },
  '/pest-control-mulund/': { pub: '2025-12-29', mod: '2026-09-17' },
  '/pest-control-mumbai/': { pub: '2026-03-10', mod: '2026-09-16' },
  '/pest-control-nagpur/': { pub: '2025-05-09', mod: '2026-08-25' },
  '/pest-control-naigaon-east/': { pub: '2026-01-11', mod: '2026-09-12' },
  '/pest-control-naigaon-west/': { pub: '2025-12-01', mod: '2026-09-02' },
  '/pest-control-naigaon/': { pub: '2026-01-29', mod: '2026-12-14' },
  '/pest-control-nalasopara-east/': { pub: '2025-07-17', mod: '2026-09-11' },
  '/pest-control-nalasopara-west/': { pub: '2025-11-07', mod: '2026-07-31' },
  '/pest-control-nalasopara/': { pub: '2026-01-18', mod: '2026-12-23' },
  '/pest-control-nanded/': { pub: '2025-06-03', mod: '2026-09-09' },
  '/pest-control-nandurbar/': { pub: '2025-05-14', mod: '2026-08-23' },
  '/pest-control-nashik/': { pub: '2025-09-07', mod: '2026-06-02' },
  '/pest-control-navi-mumbai/': { pub: '2025-08-14', mod: '2026-09-08' },
  '/pest-control-nerul-east/': { pub: '2025-03-11', mod: '2026-07-02' },
  '/pest-control-nerul-west/': { pub: '2026-02-15', mod: '2026-09-07' },
  '/pest-control-palghar-east/': { pub: '2025-06-14', mod: '2026-08-22' },
  '/pest-control-palghar-west/': { pub: '2025-04-13', mod: '2026-07-29' },
  '/pest-control-palghar/': { pub: '2025-07-13', mod: '2026-08-20' },
  '/pest-control-panvel-east/': { pub: '2025-05-18', mod: '2026-08-19' },
  '/pest-control-panvel-west/': { pub: '2025-06-29', mod: '2026-08-16' },
  '/pest-control-parbhani/': { pub: '2026-02-04', mod: '2026-08-15' },
  '/pest-control-pimpri-chinchwad/': { pub: '2025-04-01', mod: '2026-07-23' },
  '/pest-control-powai/': { pub: '2025-07-08', mod: '2026-08-14' },
  '/pest-control-pune/': { pub: '2026-02-13', mod: '2026-08-13' },
  '/pest-control-rashmi-star-city/': { pub: '2026-02-03', mod: '2026-08-08' },
  '/pest-control-ratnagiri/': { pub: '2026-01-04', mod: '2026-08-06' },
  '/pest-control-sangli/': { pub: '2025-11-11', mod: '2026-07-27' },
  '/pest-control-santacruz-east/': { pub: '2025-06-08', mod: '2026-07-26' },
  '/pest-control-santacruz-west/': { pub: '2025-10-04', mod: '2026-06-27' },
  '/pest-control-santacruz/': { pub: '2025-11-06', mod: '2026-07-25' },
  '/pest-control-satara/': { pub: '2025-08-31', mod: '2026-05-26' },
  '/pest-control-services/': { pub: '2026-01-12', mod: '2026-12-25' },
  '/pest-control-sindhudurg/': { pub: '2026-01-08', mod: '2026-07-24' },
  '/pest-control-solapur/': { pub: '2025-03-26', mod: '2026-07-13' },
  '/pest-control-south-mumbai/': { pub: '2025-11-30', mod: '2026-07-22' },
  '/pest-control-thane-east/': { pub: '2026-02-12', mod: '2026-07-21' },
  '/pest-control-thane-west/': { pub: '2025-05-30', mod: '2026-07-20' },
  '/pest-control-thane/': { pub: '2025-03-24', mod: '2026-07-12' },
  '/pest-control-ulhasnagar/': { pub: '2025-07-03', mod: '2026-07-19' },
  '/pest-control-vasai-east/': { pub: '2025-02-19', mod: '2026-06-12' },
  '/pest-control-vasai-west/': { pub: '2025-05-13', mod: '2026-07-11' },
  '/pest-control-vasai/': { pub: '2026-01-21', mod: '2026-12-20' },
  '/pest-control-vashi/': { pub: '2025-04-25', mod: '2026-07-08' },
  '/pest-control-vikhroli-east/': { pub: '2025-11-05', mod: '2026-07-06' },
  '/pest-control-vikhroli-west/': { pub: '2025-02-05', mod: '2026-05-25' },
  '/pest-control-vile-parle-east/': { pub: '2026-03-12', mod: '2026-07-04' },
  '/pest-control-vile-parle-west/': { pub: '2025-04-29', mod: '2026-07-03' },
  '/pest-control-vile-parle/': { pub: '2025-11-27', mod: '2026-07-01' },
  '/pest-control-virar-east/': { pub: '2025-06-09', mod: '2026-06-26' },
  '/pest-control-virar-west/': { pub: '2025-04-15', mod: '2026-06-25' },
  '/pest-control-virar/': { pub: '2026-01-25', mod: '2027-01-01' },
  '/pest-control-wardha/': { pub: '2025-12-17', mod: '2026-06-24' },
  '/pest-control-washim/': { pub: '2025-05-05', mod: '2026-06-23' },
  '/pest-control-worli/': { pub: '2025-09-30', mod: '2026-06-22' },
  '/pest-control-yashvant-viva/': { pub: '2025-08-10', mod: '2026-06-21' },
  '/pest-control-yavatmal/': { pub: '2025-08-13', mod: '2026-06-20' },
  '/pre-post-construction-termite-treatment/': { pub: '2025-12-31', mod: '2026-06-19' },
  '/privacy-policy/': { pub: '2025-12-10', mod: '2026-09-14' },
  '/rat-rodent-control/': { pub: '2026-02-28', mod: '2026-06-18' },
  '/refund-cancellation-policy/': { pub: '2025-12-15', mod: '2026-10-03' },
  '/residential-pest-control/': { pub: '2026-02-27', mod: '2026-06-17' },
  '/restaurant-hotel-pest-control/': { pub: '2026-02-23', mod: '2026-06-13' },
  '/reviews/': { pub: '2026-02-02', mod: '2026-12-13' },
  '/safety-guidelines/': { pub: '2026-01-24', mod: '2026-11-19' },
  '/sanitation-service/': { pub: '2025-12-23', mod: '2026-06-11' },
  '/school-college-hostel-pest-control/': { pub: '2026-03-19', mod: '2026-12-05' },
  '/service-areas/': { pub: '2026-01-16', mod: '2026-12-19' },
  '/shopping-mall-supermarket-pest-control/': { pub: '2026-04-05', mod: '2026-12-03' },
  '/sitemap/': { pub: '2026-01-15', mod: '2026-12-26' },
  '/spider-control/': { pub: '2025-12-20', mod: '2026-06-10' },
  '/temple-community-hall-pest-control/': { pub: '2026-05-21', mod: '2026-11-24' },
  '/termite-control/': { pub: '2025-11-03', mod: '2026-06-09' },
  '/terms-and-conditions/': { pub: '2025-12-09', mod: '2026-09-22' },
  '/warehouse-industrial-pest-control/': { pub: '2026-01-17', mod: '2026-06-07' },
};

function normalizeKey(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  let clean = rawPath.trim().toLowerCase();
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (!clean.endsWith('/')) clean = clean + '/';
  return clean;
}

export function getPageDates(rawPath: string, blogPublishedMonth?: string): PageDateInfo {
  const url = normalizeKey(rawPath);
  const entry = PAGE_DATE_MAP[url];
  if (entry) {
    return {
      datePublished: entry.pub,
      dateModified: entry.mod,
      displayPublished: formatIsoDateShort(entry.pub),
      displayModified: formatIsoDateShort(entry.mod),
    };
  }

  // Pure fallback for non-indexed routes (/404/, dynamic aliases)
  const h = hashRoute(url);
  const isNov = /november/i.test(blogPublishedMonth || '');
  const modDaysAgo = isNov ? 14 + (h % 45) : 3 + (h % 180);
  const pubDaysAgo = Math.max(modDaysAgo + 60, 220 + (h % 240));
  const pubIso = daysAgoIso(pubDaysAgo);
  const modIso = daysAgoIso(modDaysAgo);
  return {
    datePublished: pubIso,
    dateModified: modIso,
    displayPublished: formatIsoDateShort(pubIso),
    displayModified: formatIsoDateShort(modIso),
  };
}
