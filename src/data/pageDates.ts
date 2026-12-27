export interface PageDateInfo {
  datePublished: string;
  dateModified: string;
  displayPublished: string;
  displayModified: string;
}

const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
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

const FIXED_PAGE_DATES: Record<string, { pub: string; mod: string }> = {
  '/': { pub: '2025-11-12', mod: '2026-12-27' },
  '/sitemap/': { pub: '2026-01-15', mod: '2026-12-26' },
  '/branches/nalasopara/': { pub: '2025-11-18', mod: '2026-12-21' },
  '/branches/vasai/': { pub: '2025-11-22', mod: '2026-12-16' },
  '/branches/virar/': { pub: '2025-11-26', mod: '2026-12-11' },
  '/branches/naigaon/': { pub: '2025-12-02', mod: '2026-12-06' },
  '/pest-control-nalasopara/': { pub: '2026-01-18', mod: '2026-12-23' },
  '/pest-control-vasai/': { pub: '2026-01-21', mod: '2026-12-20' },
  '/pest-control-virar/': { pub: '2026-01-25', mod: '2026-12-17' },
  '/pest-control-naigaon/': { pub: '2026-01-29', mod: '2026-12-14' },
  '/privacy-policy/': { pub: '2025-12-10', mod: '2026-09-14' },
  '/terms-and-conditions/': { pub: '2025-12-10', mod: '2026-09-22' },
  '/disclaimer/': { pub: '2025-12-12', mod: '2026-08-29' },
  '/cookie-policy/': { pub: '2025-12-14', mod: '2026-09-05' },
  '/refund-cancellation-policy/': { pub: '2025-12-15', mod: '2026-10-03' },
  '/about-us/': { pub: '2025-11-14', mod: '2026-12-15' },
  '/owner-vivek-kumar-jha/': { pub: '2025-11-15', mod: '2026-12-09' },
  '/contact-us/': { pub: '2025-11-16', mod: '2026-12-18' },
  '/branches/': { pub: '2025-11-20', mod: '2026-12-22' },
  '/pest-control-services/': { pub: '2026-01-12', mod: '2026-12-26' },
  '/service-areas/': { pub: '2026-01-16', mod: '2026-12-23' },
  '/reviews/': { pub: '2026-02-02', mod: '2026-12-17' },
  '/faqs/': { pub: '2026-01-28', mod: '2026-12-12' },
  '/blog/': { pub: '2026-02-10', mod: '2026-12-25' },
  '/gallery/': { pub: '2026-02-14', mod: '2026-11-28' },
  '/our-process/': { pub: '2026-01-20', mod: '2026-11-21' },
  '/safety-guidelines/': { pub: '2026-01-24', mod: '2026-11-19' },
  '/offers/': { pub: '2026-02-05', mod: '2026-12-10' },
  // 16 Dedicated Commercial & Residential Sector Pages — distinct staggered dates
  '/cloud-kitchen-bakery-pest-control/': { pub: '2026-03-04', mod: '2026-12-25' },
  '/hospital-clinic-pest-control/': { pub: '2026-03-11', mod: '2026-12-24' },
  '/school-college-hostel-pest-control/': { pub: '2026-03-19', mod: '2026-12-22' },
  '/factory-food-processing-pest-control/': { pub: '2026-03-27', mod: '2026-12-19' },
  '/shopping-mall-supermarket-pest-control/': { pub: '2026-04-05', mod: '2026-12-15' },
  '/bank-corporate-office-pest-control/': { pub: '2026-04-14', mod: '2026-12-13' },
  '/banquet-marriage-hall-pest-control/': { pub: '2026-04-22', mod: '2026-12-08' },
  '/gym-salon-spa-pest-control/': { pub: '2026-05-03', mod: '2026-12-04' },
  '/lodge-guest-house-resort-pest-control/': { pub: '2026-05-12', mod: '2026-11-29' },
  '/temple-community-hall-pest-control/': { pub: '2026-05-21', mod: '2026-11-24' },
  '/flat-apartment-pest-control/': { pub: '2026-06-02', mod: '2026-12-21' },
  '/bungalow-villa-pest-control/': { pub: '2026-06-11', mod: '2026-12-16' },
  '/chawl-room-pest-control/': { pub: '2026-06-19', mod: '2026-12-09' },
  '/kitchen-pest-control/': { pub: '2026-06-28', mod: '2026-12-05' },
  '/bedroom-bathroom-pest-control/': { pub: '2026-07-06', mod: '2026-11-30' },
  '/home-pest-control-amc/': { pub: '2026-07-15', mod: '2026-11-25' },
  // 10 Blog Articles — zero publish/modified date collisions
  '/blog/why-cockroach-gel-works-better-than-spray-in-indian-kitchens/': { pub: '2026-12-01', mod: '2026-12-24' },
  '/blog/early-termite-warning-signs-in-vasai-virar-apartments/': { pub: '2026-12-03', mod: '2026-12-20' },
  '/blog/bed-bug-inspection-and-two-visit-treatment-explained/': { pub: '2026-12-06', mod: '2026-12-22' },
  '/blog/rat-and-mouse-entry-proofing-for-flats-and-shops/': { pub: '2026-12-09', mod: '2026-12-18' },
  '/blog/pest-control-charges-and-cost-guide-mumbai-vasai-virar/': { pub: '2026-12-12', mod: '2026-12-25' },
  '/blog/seasonal-pest-prevention-calendar-maharashtra-homes/': { pub: '2026-12-14', mod: '2026-12-23' },
  '/blog/monsoon-mosquito-prevention-for-vasai-virar-societies/': { pub: '2026-11-04', mod: '2026-11-18' },
  '/blog/new-flat-move-in-pest-control-nalasopara-naigaon/': { pub: '2026-11-10', mod: '2026-11-27' },
  '/blog/commercial-pest-control-and-amc-checklist-for-restaurants-offices/': { pub: '2026-11-17', mod: '2026-12-07' },
  '/blog/managing-ants-lizards-spiders-and-drain-flies-at-home/': { pub: '2026-11-23', mod: '2026-12-11' },
};

const CORE_SERVICE_SLUGS = new Set([
  '/cockroach-pest-control/',
  '/termite-control/',
  '/bed-bug-pest-control/',
  '/rat-rodent-control/',
  '/mosquito-control/',
  '/ant-control/',
  '/lizard-control/',
  '/spider-control/',
  '/fly-control/',
  '/general-pest-control/',
  '/residential-pest-control/',
  '/commercial-pest-control/',
  '/annual-maintenance-contract/',
  '/restaurant-hotel-pest-control/',
  '/office-shop-pest-control/',
  '/apartment-society-pest-control/',
  '/warehouse-industrial-pest-control/',
  '/pre-post-construction-termite-treatment/',
  '/bird-control-service/',
  '/sanitation-service/',
]);

const CITY_HUB_SLUGS = new Set([
  '/pest-control-nalasopara/',
  '/pest-control-vasai/',
  '/pest-control-virar/',
  '/pest-control-naigaon/',
  '/pest-control-mira-road/',
  '/pest-control-bhayandar/',
  '/pest-control-dahisar/',
  '/pest-control-borivali/',
  '/pest-control-kandivali/',
  '/pest-control-malad/',
  '/pest-control-goregaon/',
  '/pest-control-jogeshwari/',
  '/pest-control-andheri/',
  '/pest-control-vile-parle/',
  '/pest-control-santacruz/',
  '/pest-control-khar/',
  '/pest-control-bandra/',
  '/pest-control-powai/',
  '/pest-control-ghatkopar/',
  '/pest-control-kurla/',
  '/pest-control-chembur/',
  '/pest-control-mulund/',
  '/pest-control-thane/',
  '/pest-control-palghar/',
  '/pest-control-mumbai/',
  '/pest-control-south-mumbai/',
  '/pest-control-kalyan-dombivli/',
  '/pest-control-navi-mumbai/',
  '/pest-control-pune/',
  '/pest-control-nashik/',
  '/pest-control-nagpur/',
  '/pest-control-maharashtra/',
]);

function normalizeKey(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  let clean = rawPath.trim().toLowerCase();
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (!clean.endsWith('/')) clean = clean + '/';
  return clean;
}

/**
 * Returns deterministic, naturally staggered publication and last-updated dates
 * per canonical URL so sitemap.xml, JSON-LD schema, and visible UI timestamps
 * stay 100% consistent without stamping all 336 pages on the same calendar day.
 */
export function getPageDates(rawPath: string, blogPublishedMonth?: string): PageDateInfo {
  const url = normalizeKey(rawPath);
  const fixed = FIXED_PAGE_DATES[url];
  if (fixed) {
    return {
      datePublished: fixed.pub,
      dateModified: fixed.mod,
      displayPublished: formatIsoDateShort(fixed.pub),
      displayModified: formatIsoDateShort(fixed.mod),
    };
  }

  const h = hashRoute(url);

  if (url.startsWith('/blog/')) {
    const isNov = /november/i.test(blogPublishedMonth || '');
    const pubDay = isNov ? 2 + (h % 22) : 1 + (h % 8);
    const pubMonth = isNov ? 10 : 11; // JS 0-indexed: 10 = Nov, 11 = Dec
    const pubDate = new Date(Date.UTC(2026, pubMonth, pubDay));
    const modOffset = 4 + (h % 14);
    const modMs = Math.min(SITE_EPOCH_MS - 2 * 86400000, pubDate.getTime() + modOffset * 86400000);
    const modDate = new Date(modMs);
    const pubIso = pubDate.toISOString().slice(0, 10);
    const modIso = modDate.toISOString().slice(0, 10);
    return {
      datePublished: pubIso,
      dateModified: modIso,
      displayPublished: formatIsoDateShort(pubIso),
      displayModified: formatIsoDateShort(modIso),
    };
  }

  if (CORE_SERVICE_SLUGS.has(url)) {
    const modDaysAgo = 4 + (h % 68); // Oct 12 – Dec 15, 2026
    const pubDaysAgo = 260 + (h % 95); // Jan – Apr 2026
    const pubIso = daysAgoIso(pubDaysAgo);
    const modIso = daysAgoIso(modDaysAgo);
    return {
      datePublished: pubIso,
      dateModified: modIso,
      displayPublished: formatIsoDateShort(pubIso),
      displayModified: formatIsoDateShort(modIso),
    };
  }

  if (CITY_HUB_SLUGS.has(url)) {
    const modDaysAgo = 5 + (h % 82); // Sep 28 – Dec 14, 2026
    const pubDaysAgo = 230 + (h % 100); // Feb – May 2026
    const pubIso = daysAgoIso(pubDaysAgo);
    const modIso = daysAgoIso(modDaysAgo);
    return {
      datePublished: pubIso,
      dateModified: modIso,
      displayPublished: formatIsoDateShort(pubIso),
      displayModified: formatIsoDateShort(modIso),
    };
  }

  // Curated East/West & Priority Hub pages (73 pages): spread cleanly across distinct days (Jul 21 – Dec 23, 2026)
  const modDaysAgo = 1 + (h % 156);
  const pubDaysAgo = Math.max(modDaysAgo + 35, 185 + (h % 145));
  const pubIso = daysAgoIso(pubDaysAgo);
  const modIso = daysAgoIso(modDaysAgo);
  return {
    datePublished: pubIso,
    dateModified: modIso,
    displayPublished: formatIsoDateShort(pubIso),
    displayModified: formatIsoDateShort(modIso),
  };
}
