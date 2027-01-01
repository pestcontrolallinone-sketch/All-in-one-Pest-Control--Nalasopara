import { MAIN_PAGES } from './mainPages';
import { BRANCH_PAGES } from './branchPages';
import { SERVICE_PAGES } from './servicePages';
import { LOCATION_PAGES, CONSOLIDATED_CITY_ALIASES, getRealCityAreaNames } from './locationPages';
import { LOCALITY_PAGES } from './localityPages';
import { MICRO_LOCALITY_GEO, RETIRED_LOCALITY_REDIRECTS } from './cityMicroLocalities';
import { BLOG_POSTS } from './blogPosts';
import { BRANCHES, BRANCH_GEO, BUSINESS, SOCIAL_PROFILES } from './business';
import { buildHomeSeoPayload, normalizeRoutePath, type ResolvedSeoPayload } from './homeSeo';
import { NALASOPARA_TOP_20_REVIEWS } from './nalasoparaReviews';
import {
  BLOG_TABLE_FALLBACKS,
  SERVICE_HOWTO_FALLBACKS,
  SERVICE_TABLE_FALLBACKS,
  buildBranchComparisonTable,
  buildBranchHowToSteps,
} from './aioEnrichment';
import { getPageDates } from './pageDates';
import { BlogPostRecord, ImageSeoSpec, PageRecord } from '../types/seo';

export { normalizeRoutePath, type ResolvedSeoPayload };

function enrichPageAio(page: PageRecord): PageRecord {
  const isBranch = page.phase === 'Phase 2 – Branch Pages';
  const branch = BRANCHES[page.primaryBranchId];
  const nextTable =
    page.comparisonTable ||
    SERVICE_TABLE_FALLBACKS[page.url] ||
    (isBranch ? buildBranchComparisonTable(branch.shortName, branch.phone) : undefined);
  const nextSteps =
    page.howToSteps && page.howToSteps.length > 0
      ? page.howToSteps
      : SERVICE_HOWTO_FALLBACKS[page.url] ||
        (isBranch ? buildBranchHowToSteps(branch.name, branch.phone) : undefined);
  if (nextTable === page.comparisonTable && nextSteps === page.howToSteps) return page;
  return {
    ...page,
    ...(nextTable ? { comparisonTable: nextTable } : {}),
    ...(nextSteps ? { howToSteps: nextSteps } : {}),
  };
}

export const ALL_66_PAGES: PageRecord[] = [
  ...MAIN_PAGES,
  ...BRANCH_PAGES,
  ...SERVICE_PAGES,
  ...LOCATION_PAGES,
  ...LOCALITY_PAGES,
]
  .map(enrichPageAio)
  .sort((a, b) => a.pageNumber - b.pageNumber);

const ROUTE_ALIASES: Record<string, string> = {
  '/amc-plans/': '/annual-maintenance-contract/',
  '/annual-pest-control-amc/': '/annual-maintenance-contract/',
  '/services/': '/pest-control-services/',
  '/bed-bug-treatment/': '/bed-bug-pest-control/',
  '/termite-treatment/': '/termite-control/',
  '/mosquito-pest-control/': '/mosquito-control/',
  '/ant-pest-control/': '/ant-control/',
  '/lizard-pest-control/': '/lizard-control/',
  '/fly-pest-control/': '/fly-control/',
  '/bird-netting-control/': '/bird-control-service/',
  '/bird-control/': '/bird-control-service/',
  '/pigeon-netting/': '/bird-control-service/',
  '/sanitation-services/': '/sanitation-service/',
  '/disinfection-sanitation/': '/sanitation-service/',
  '/sanitization-service/': '/sanitation-service/',
  ...CONSOLIDATED_CITY_ALIASES,
  ...RETIRED_LOCALITY_REDIRECTS,
};

export function findPageByPath(rawPath: string): PageRecord | undefined {
  const normalized = normalizeRoutePath(rawPath);
  const direct = ALL_66_PAGES.find((p) => normalizeRoutePath(p.url) === normalized);
  if (direct) return direct;
  const resolved = ROUTE_ALIASES[normalized];
  if (!resolved) return undefined;
  return ALL_66_PAGES.find((p) => normalizeRoutePath(p.url) === resolved);
}

export function findBlogByPath(rawPath: string): BlogPostRecord | undefined {
  const normalized = normalizeRoutePath(rawPath);
  const found = BLOG_POSTS.find((b) => normalizeRoutePath(b.url) === normalized);
  if (!found) return undefined;
  const fallbackTable = BLOG_TABLE_FALLBACKS[found.url];
  if (!found.comparisonTable && fallbackTable) {
    return { ...found, comparisonTable: fallbackTable };
  }
  return found;
}

const LOCALITY_GEO: Record<string, { latitude: number; longitude: number; placename: string }> = {
  '/pest-control-nalasopara/': { latitude: 19.4182, longitude: 72.8256, placename: 'Nalasopara, Vasai-Virar, Maharashtra' },
  '/pest-control-vasai/': { latitude: 19.3839, longitude: 72.8254, placename: 'Vasai, Vasai-Virar, Maharashtra' },
  '/pest-control-virar/': { latitude: 19.4559, longitude: 72.8114, placename: 'Virar, Vasai-Virar, Maharashtra' },
  '/pest-control-naigaon/': { latitude: 19.3516, longitude: 72.8464, placename: 'Naigaon, Palghar, Maharashtra' },
  '/pest-control-mira-road/': { latitude: 19.2813, longitude: 72.8685, placename: 'Mira Road, Mira-Bhayandar, Maharashtra' },
  '/pest-control-bhayandar/': { latitude: 19.3012, longitude: 72.8511, placename: 'Bhayandar, Mira-Bhayandar, Maharashtra' },
  '/pest-control-dahisar/': { latitude: 19.2575, longitude: 72.8595, placename: 'Dahisar, Mumbai, Maharashtra' },
  '/pest-control-borivali/': { latitude: 19.2307, longitude: 72.8567, placename: 'Borivali, Mumbai, Maharashtra' },
  '/pest-control-kandivali/': { latitude: 19.2094, longitude: 72.8526, placename: 'Kandivali, Mumbai, Maharashtra' },
  '/pest-control-malad/': { latitude: 19.1874, longitude: 72.8484, placename: 'Malad, Mumbai, Maharashtra' },
  '/pest-control-goregaon/': { latitude: 19.1663, longitude: 72.8526, placename: 'Goregaon, Mumbai, Maharashtra' },
  '/pest-control-jogeshwari/': { latitude: 19.1369, longitude: 72.8496, placename: 'Jogeshwari, Mumbai, Maharashtra' },
  '/pest-control-andheri/': { latitude: 19.1136, longitude: 72.8697, placename: 'Andheri, Mumbai, Maharashtra' },
  '/pest-control-vile-parle/': { latitude: 19.0988, longitude: 72.8465, placename: 'Vile Parle, Mumbai, Maharashtra' },
  '/pest-control-santacruz/': { latitude: 19.0843, longitude: 72.8414, placename: 'Santacruz, Mumbai, Maharashtra' },
  '/pest-control-khar/': { latitude: 19.0708, longitude: 72.8339, placename: 'Khar, Mumbai, Maharashtra' },
  '/pest-control-bandra/': { latitude: 19.0596, longitude: 72.8295, placename: 'Bandra, Mumbai, Maharashtra' },
  '/pest-control-powai/': { latitude: 19.1176, longitude: 72.9060, placename: 'Powai, Mumbai, Maharashtra' },
  '/pest-control-ghatkopar/': { latitude: 19.0860, longitude: 72.9090, placename: 'Ghatkopar, Mumbai, Maharashtra' },
  '/pest-control-kurla/': { latitude: 19.0726, longitude: 72.8845, placename: 'Kurla, Mumbai, Maharashtra' },
  '/pest-control-chembur/': { latitude: 19.0522, longitude: 72.9005, placename: 'Chembur, Mumbai, Maharashtra' },
  '/pest-control-mulund/': { latitude: 19.1726, longitude: 72.9425, placename: 'Mulund, Mumbai, Maharashtra' },
  '/pest-control-thane/': { latitude: 19.2183, longitude: 72.9781, placename: 'Thane, Maharashtra' },
  '/pest-control-palghar/': { latitude: 19.6967, longitude: 72.7699, placename: 'Palghar, Maharashtra' },
  '/pest-control-mumbai/': { latitude: 19.0760, longitude: 72.8777, placename: 'Mumbai, Maharashtra' },
  '/pest-control-south-mumbai/': { latitude: 18.9690, longitude: 72.8205, placename: 'South & Central Mumbai, Maharashtra' },
  '/pest-control-kalyan-dombivli/': { latitude: 19.2403, longitude: 73.1305, placename: 'Kalyan-Dombivli, Thane District, Maharashtra' },
  '/pest-control-navi-mumbai/': { latitude: 19.0330, longitude: 73.0297, placename: 'Navi Mumbai, Maharashtra' },
  '/pest-control-pune/': { latitude: 18.5204, longitude: 73.8567, placename: 'Pune & Pimpri-Chinchwad, Maharashtra' },
  '/pest-control-nashik/': { latitude: 19.9975, longitude: 73.7898, placename: 'Nashik, Maharashtra' },
  '/pest-control-nagpur/': { latitude: 21.1458, longitude: 79.0882, placename: 'Nagpur, Maharashtra' },
  '/pest-control-maharashtra/': { latitude: 19.7515, longitude: 75.7139, placename: 'Maharashtra, India' },
  ...MICRO_LOCALITY_GEO,
};

const SITE_NAV_ITEMS = [
  { name: 'Home', url: '/' },
  { name: 'About Us', url: '/about-us/' },
  { name: 'Pest Control Services', url: '/pest-control-services/' },
  { name: 'Service Areas', url: '/service-areas/' },
  { name: 'Our 4 Branches', url: '/branches/' },
  { name: 'Gallery', url: '/gallery/' },
  { name: 'Blog', url: '/blog/' },
  { name: 'FAQs', url: '/faqs/' },
  { name: 'Contact Us', url: '/contact-us/' },
];

function buildImageObject(img: ImageSeoSpec, representativeOfPage: boolean): Record<string, unknown> {
  const imageUrl = `${BUSINESS.domain}${img.src}`;
  return {
    '@type': 'ImageObject',
    url: imageUrl,
    contentUrl: imageUrl,
    name: img.caption,
    caption: img.caption,
    representativeOfPage,
    creditText: BUSINESS.brandName,
    copyrightHolder: { '@id': `${BUSINESS.domain}/#organization` },
  };
}

function buildCollectionListForUrl(url: string): Record<string, unknown> | null {
  if (url === '/pest-control-services/') {
    return {
      '@type': 'ItemList',
      name: 'Residential & Commercial Pest Control Services',
      numberOfItems: SERVICE_PAGES.length,
      itemListElement: SERVICE_PAGES.map((s, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: s.title,
        url: `${BUSINESS.domain}${s.url}`,
      })),
    };
  }
  if (url === '/service-areas/') {
    return {
      '@type': 'ItemList',
      name: 'Mumbai Metropolitan Region & Maharashtra City Landing Pages',
      numberOfItems: LOCATION_PAGES.length,
      itemListElement: LOCATION_PAGES.map((l, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: l.title,
        url: `${BUSINESS.domain}${l.url}`,
      })),
    };
  }
  if (url === '/branches/') {
    return {
      '@type': 'ItemList',
      name: 'Verified Physical Branch Offices (Vasai-Virar)',
      numberOfItems: BRANCH_PAGES.length,
      itemListElement: BRANCH_PAGES.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.title,
        url: `${BUSINESS.domain}${b.url}`,
      })),
    };
  }
  if (url === '/blog/') {
    return {
      '@type': 'ItemList',
      name: 'Pest Control Prevention & Cost Guides',
      numberOfItems: BLOG_POSTS.length,
      itemListElement: BLOG_POSTS.map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: post.h1,
        url: `${BUSINESS.domain}${post.url}`,
      })),
    };
  }
  return null;
}

export function buildPageJsonLd(page: PageRecord): Record<string, unknown> {
  const branch = BRANCHES[page.primaryBranchId];
  const hqBranch = BRANCHES.nalasopara;
  const hqGeo = BRANCH_GEO.nalasopara;
  const pageDates = getPageDates(page.url);
  const canonicalUrl = `${BUSINESS.domain}${page.url}`;
  const fallbackImage: ImageSeoSpec = {
    filename: 'all-in-one-pest-control-nalasopara-office-interior-and-storefront.jpg',
    src: '/assets/aistudio/All_in_one_pestv_control__Interial_Images_Nalasopara_4b62307f.jpeg',
    alt: 'All In One Pest Control Nalasopara office storefront and consultation desk',
    caption: 'Verified All In One Pest Control Nalasopara office storefront and customer consultation desk.',
  };
  const pageImages = page.images.length > 0 ? page.images.slice(0, 2) : [fallbackImage];
  const imageObjects = pageImages.map((img, idx) => buildImageObject(img, idx === 0));
  const primaryImageObject = imageObjects[0];
  const isRichDirectoryRoute =
    page.url === '/' ||
    page.url === '/branches/' ||
    page.url === '/contact-us/' ||
    page.url === '/about-us/' ||
    page.url === '/pest-control-services/';

  const faqSchema =
    page.faqs.length > 0
      ? {
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  const buildBranchEntity = (b: (typeof BRANCHES)[keyof typeof BRANCHES]) => {
    const coords = BRANCH_GEO[b.id];
    const e164Phone = `+${b.phoneDigits}`;
    return {
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness', 'ProfessionalService'],
      '@id': `${BUSINESS.domain}/branches/${b.id}/#branch`,
      name: `${BUSINESS.brandName} – ${b.name}`,
      url: `${BUSINESS.domain}/branches/${b.id}/`,
      telephone: e164Phone,
      email: BUSINESS.email,
      priceRange: '₹₹',
      currenciesAccepted: 'INR',
      paymentAccepted: 'Cash, UPI, Bank Transfer, Cheque',
      hasMap: b.googleMapsUrl,
      sameAs: [b.googleMapsUrl],
      parentOrganization: { '@id': `${BUSINESS.domain}/#organization` },
      identifier: [
        {
          '@type': 'PropertyValue',
          name: 'Pest Control License No',
          value: BUSINESS.pestControlLicense,
        },
        {
          '@type': 'PropertyValue',
          name: 'Udyam Registration Number (MSME)',
          value: BUSINESS.udyamRegistration,
        },
      ],
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'Government Pest Control License',
          name: `Pest Control License No ${BUSINESS.pestControlLicense}`,
          identifier: BUSINESS.pestControlLicense,
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'MSME Udyam Registration',
          name: `Udyam MSME Registration ${BUSINESS.udyamRegistration}`,
          identifier: BUSINESS.udyamRegistration,
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: e164Phone,
        email: BUSINESS.email,
        contactType: 'customer service',
        areaServed: b.shortName,
        availableLanguage: ['English', 'Hindi', 'Marathi'],
      },
      openingHours: 'Mo-Su 00:00-23:59',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: b.coverageSummary,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: coords.latitude,
        longitude: coords.longitude,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: b.address,
        addressLocality: b.shortName,
        addressRegion: 'Maharashtra',
        postalCode: b.pincode,
        addressCountry: 'IN',
      },
    };
  };

  const allBranchSchemas = isRichDirectoryRoute
    ? Object.values(BRANCHES).map(buildBranchEntity)
    : undefined;

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${BUSINESS.domain}/#website`,
    url: `${BUSINESS.domain}/`,
    name: BUSINESS.brandName,
    inLanguage: 'en-IN',
    publisher: { '@id': `${BUSINESS.domain}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BUSINESS.domain}/service-areas/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const offerCatalog =
    page.url === '/' || page.url === '/pest-control-services/'
      ? {
          '@type': 'OfferCatalog',
          name: 'Professional Residential & Commercial Pest Control Services',
          itemListElement: SERVICE_PAGES.map((svc) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: svc.title,
              url: `${BUSINESS.domain}${svc.url}`,
            },
          })),
        }
      : undefined;

  const baseBusiness = {
    '@type': ['Organization', 'LocalBusiness', 'HomeAndConstructionBusiness', 'ProfessionalService'],
    '@id': `${BUSINESS.domain}/#organization`,
    name: BUSINESS.brandName,
    alternateName: 'All In One Pest Controls',
    legalName: BUSINESS.brandName,
    url: `${BUSINESS.domain}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${BUSINESS.domain}/assets/aistudio/All_in_one_pestv_control__Interial_Images_Nalasopara_4b62307f.jpeg`,
    },
    image: primaryImageObject,
    email: BUSINESS.email,
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Cash, UPI, Bank Transfer, Cheque',
    foundingDate: String(BUSINESS.establishedYear),
    knowsAbout: [
      'Cockroach Gel Baiting',
      'Anti-Termite Drilling and Wood Barrier Treatment',
      'Bed Bug Heat, Steam and Two-Stage Control',
      'Rodent Proofing and Exclusion',
      'Mosquito Larvicide and Perimeter Fogging',
      'Humane Bird Control Netting and Ledge Spikes',
      'ULV Surface Disinfection and Sanitation Service',
      'Integrated Pest Management (IPM)',
    ],
    identifier: [
      {
        '@type': 'PropertyValue',
        name: 'Udyam Registration Number (MSME)',
        value: BUSINESS.udyamRegistration,
      },
      {
        '@type': 'PropertyValue',
        name: 'Pest Control License No',
        value: BUSINESS.pestControlLicense,
      },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Government Pest Control License',
        name: `Pest Control License No ${BUSINESS.pestControlLicense}`,
        identifier: BUSINESS.pestControlLicense,
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'MSME Udyam Registration',
        name: `Udyam MSME Registration ${BUSINESS.udyamRegistration}`,
        identifier: BUSINESS.udyamRegistration,
      },
    ],
    founder: {
      '@type': 'Person',
      name: BUSINESS.ownerName,
      url: `${BUSINESS.domain}/owner-vivek-kumar-jha/`,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Patliputra University, Patna, Bihar' },
    },
    telephone: `+${hqBranch.phoneDigits}`,
    hasMap: hqBranch.googleMapsUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: hqGeo.latitude,
      longitude: hqGeo.longitude,
    },
    contactPoint: isRichDirectoryRoute
      ? Object.values(BRANCHES).map((b) => ({
          '@type': 'ContactPoint',
          telephone: `+${b.phoneDigits}`,
          email: BUSINESS.email,
          contactType: 'customer service',
          areaServed: b.shortName,
          availableLanguage: ['English', 'Hindi', 'Marathi'],
        }))
      : {
          '@type': 'ContactPoint',
          telephone: `+${branch.phoneDigits}`,
          email: BUSINESS.email,
          contactType: 'customer service',
          areaServed: branch.shortName,
          availableLanguage: ['English', 'Hindi', 'Marathi'],
        },
    ...(offerCatalog ? { hasOfferCatalog: offerCatalog } : {}),
    areaServed: { '@type': 'AdministrativeArea', name: 'Mumbai Metropolitan Region, Maharashtra' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: hqBranch.address,
      addressLocality: hqBranch.shortName,
      addressRegion: 'Maharashtra',
      postalCode: hqBranch.pincode,
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Su 00:00-23:59',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    ...(allBranchSchemas ? { department: allBranchSchemas, subOrganization: allBranchSchemas } : {}),
    sameAs: SOCIAL_PROFILES.filter((s) => s.id !== 'whatsapp' && s.id !== 'google_reviews').map(
      (s) => s.url
    ),
  };

  const breadcrumbItems: { '@type': 'ListItem'; position: number; name: string; item: string }[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${BUSINESS.domain}/`,
    },
  ];

  if (page.url !== '/') {
    if (page.locationMeta) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: breadcrumbItems.length + 1,
        name: 'Service Areas',
        item: `${BUSINESS.domain}/service-areas/`,
      });
      if (page.locationMeta.parentCityUrl && page.locationMeta.parentCityName) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: breadcrumbItems.length + 1,
          name: `Pest Control ${page.locationMeta.parentCityName}`,
          item: `${BUSINESS.domain}${page.locationMeta.parentCityUrl}`,
        });
      }
    } else if (page.serviceMeta) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: breadcrumbItems.length + 1,
        name: 'Pest Control Services',
        item: `${BUSINESS.domain}/pest-control-services/`,
      });
    }
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: breadcrumbItems.length + 1,
      name: page.title,
      item: canonicalUrl,
    });
  }

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const speakableSelectors = ['h1', '[data-aio-summary="true"]'];
  if (page.comparisonTable) speakableSelectors.push('[data-aio-table="true"]');
  if (page.faqs.length > 0) speakableSelectors.push('[data-aio-faq="true"]');

  const speakable = {
    '@type': 'SpeakableSpecification',
    cssSelector: speakableSelectors,
  };

  const graph: Record<string, unknown>[] =
    page.url === '/'
      ? [
          websiteSchema,
          {
            '@type': 'SiteNavigationElement',
            name: 'Primary Navigation',
            hasPart: SITE_NAV_ITEMS.map((item) => ({
              '@type': 'WebPage',
              name: item.name,
              url: `${BUSINESS.domain}${item.url}`,
            })),
          },
          baseBusiness,
          breadcrumb,
        ]
      : [websiteSchema, baseBusiness, breadcrumb];

  const collectionList = buildCollectionListForUrl(page.url);

  if (page.schemaType === 'Service') {
    const locGeo = LOCALITY_GEO[normalizeRoutePath(page.url)];
    const cityAreaNames = page.locationMeta ? getRealCityAreaNames(page.url, 24) : [];
    const primaryServiceArea = locGeo
      ? {
          '@type': 'AdministrativeArea',
          name: page.locationMeta?.cityOrArea || locGeo.placename,
          containedInPlace: { '@type': 'Place', name: 'Maharashtra, India' },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: locGeo.latitude,
            longitude: locGeo.longitude,
          },
        }
      : {
          '@type': 'AdministrativeArea',
          name: page.locationMeta?.cityOrArea || BUSINESS.regionSummary,
          containedInPlace: { '@type': 'Place', name: 'Maharashtra, India' },
        };

    const serviceAreaValue =
      cityAreaNames.length > 0
        ? [
            primaryServiceArea,
            ...cityAreaNames.map((areaName) => ({
              '@type': 'Place',
              name: areaName,
            })),
          ]
        : primaryServiceArea;

    const webPageKeywords = Array.from(
      new Set([
        page.primaryKeyword,
        ...page.secondaryKeywords.slice(0, 24),
        ...page.longTailKeywords.slice(0, 8),
      ])
    ).join(', ');

    if (page.primaryBranchId !== 'nalasopara') {
      graph.push(buildBranchEntity(branch));
    }

    graph.push({
      '@type': 'Service',
      name: page.h1,
      serviceType: page.primaryKeyword,
      description: page.metaDescription,
      provider: {
        '@id':
          page.primaryBranchId !== 'nalasopara'
            ? `${BUSINESS.domain}/branches/${page.primaryBranchId}/#branch`
            : `${BUSINESS.domain}/#organization`,
      },
      areaServed: serviceAreaValue,
      offers: {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        priceCurrency: 'INR',
        description: 'Clear scope inspection and upfront estimate confirmed before starting work.',
        areaServed: primaryServiceArea,
      },
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
      url: canonicalUrl,
      image: primaryImageObject,
    });
    graph.push({
      '@type': 'WebPage',
      name: page.seoTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      datePublished: pageDates.datePublished,
      dateModified: pageDates.dateModified,
      keywords: webPageKeywords,
      isPartOf: { '@id': `${BUSINESS.domain}/#website` },
      about: { '@id': `${BUSINESS.domain}/#organization` },
      primaryImageOfPage: primaryImageObject,
      speakable,
    });
  } else if (page.schemaType === 'ProfilePage' || page.schemaType === 'Person') {
    const founderNode = {
      '@type': 'Person',
      name: BUSINESS.ownerName,
      jobTitle: 'Founder – All In One Pest Control (All Branches)',
      worksFor: { '@id': `${BUSINESS.domain}/#organization` },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Patliputra University, Patna, Bihar' },
      url: canonicalUrl,
      image: primaryImageObject,
    };
    graph.push(founderNode);
    graph.push({
      '@type': 'ProfilePage',
      name: page.seoTitle,
      url: canonicalUrl,
      datePublished: pageDates.datePublished,
      dateModified: pageDates.dateModified,
      inLanguage: 'en-IN',
      mainEntity: founderNode,
      primaryImageOfPage: primaryImageObject,
      speakable,
    });
  } else if (collectionList || page.schemaType === 'CollectionPage') {
    graph.push({
      '@type': 'CollectionPage',
      name: page.seoTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      datePublished: pageDates.datePublished,
      dateModified: pageDates.dateModified,
      isPartOf: { '@id': `${BUSINESS.domain}/#website` },
      ...(collectionList ? { mainEntity: collectionList } : {}),
      ...(page.url === '/pest-control-services/' ? { about: offerCatalog } : {}),
      primaryImageOfPage: primaryImageObject,
      speakable,
    });
  } else if (page.schemaType === 'LocalBusiness') {
    const isSingleBranchPage = page.url.startsWith('/branches/') && page.url !== '/branches/';
    const branchEntityId = isSingleBranchPage
      ? `${BUSINESS.domain}/branches/${page.primaryBranchId}/#branch`
      : `${BUSINESS.domain}/#organization`;
    if (isSingleBranchPage) {
      graph.push({
        ...buildBranchEntity(BRANCHES[page.primaryBranchId]),
        image: primaryImageObject,
      });
    }
    graph.push({
      '@type': 'WebPage',
      name: page.seoTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      datePublished: pageDates.datePublished,
      dateModified: pageDates.dateModified,
      isPartOf: { '@id': `${BUSINESS.domain}/#website` },
      mainEntity: { '@id': branchEntityId },
      primaryImageOfPage: primaryImageObject,
      speakable,
    });
  } else {
    const pageSchemaType =
      page.schemaType === 'AboutPage' || page.schemaType === 'ContactPage' ? page.schemaType : 'WebPage';
    graph.push({
      '@type': pageSchemaType,
      name: page.seoTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      datePublished: pageDates.datePublished,
      dateModified: pageDates.dateModified,
      isPartOf: { '@id': `${BUSINESS.domain}/#website` },
      mainEntity: { '@id': `${BUSINESS.domain}/#organization` },
      primaryImageOfPage: primaryImageObject,
      speakable,
    });
  }

  if (page.howToSteps && page.howToSteps.length > 0) {
    graph.push({
      '@type': 'HowTo',
      name: page.h1,
      description: page.aeoDirectAnswer,
      dateModified: pageDates.dateModified,
      step: page.howToSteps.map((step, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }

  if (page.comparisonTable) {
    graph.push({
      '@type': 'Table',
      about: page.comparisonTable.caption,
      name: page.comparisonTable.caption,
      dateModified: pageDates.dateModified,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${BUSINESS.domain}${page.url}` },
    });
  }

  // Genuine customer Review markup strictly on Nalasopara Branch, Nalasopara City, and Reviews pages
  if (
    page.url === '/reviews/' ||
    page.url === '/branches/nalasopara/' ||
    page.url === '/pest-control-nalasopara/'
  ) {
    NALASOPARA_TOP_20_REVIEWS.slice(0, 5).forEach((rev) => {
      graph.push({
        '@type': 'Review',
        itemReviewed: {
          '@id': `${BUSINESS.domain}/branches/nalasopara/#branch`,
          name: `${BUSINESS.brandName} – Nalasopara Branch`,
        },
        author: {
          '@type': 'Person',
          name: rev.author,
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: rev.rating,
          bestRating: 5,
          worstRating: 1,
        },
        reviewBody: rev.quote,
        publisher: {
          '@type': 'Organization',
          name: 'Google Business Profile',
        },
      });
    });
  }

  if (faqSchema) {
    graph.push(faqSchema);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildBlogJsonLd(post: BlogPostRecord): Record<string, unknown> {
  const canonicalUrl = `${BUSINESS.domain}${post.url}`;
  const articleDates = getPageDates(post.url, post.publishedDate);
  const articleImages = [
    buildImageObject(post.image, true),
    ...(post.galleryImages || []).map((img) => buildImageObject(img, false)),
  ];
  const hqBranch = BRANCHES.nalasopara;
  const hqGeo = BRANCH_GEO.nalasopara;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'LocalBusiness', 'HomeAndConstructionBusiness'],
        '@id': `${BUSINESS.domain}/#organization`,
        name: BUSINESS.brandName,
        url: `${BUSINESS.domain}/`,
        telephone: `+${hqBranch.phoneDigits}`,
        email: BUSINESS.email,
        priceRange: '₹₹',
        identifier: [
          {
            '@type': 'PropertyValue',
            name: 'Pest Control License No',
            value: BUSINESS.pestControlLicense,
          },
          {
            '@type': 'PropertyValue',
            name: 'Udyam Registration Number (MSME)',
            value: BUSINESS.udyamRegistration,
          },
        ],
        hasMap: hqBranch.googleMapsUrl,
        sameAs: [hqBranch.googleMapsUrl],
        geo: {
          '@type': 'GeoCoordinates',
          latitude: hqGeo.latitude,
          longitude: hqGeo.longitude,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: hqBranch.address,
          addressLocality: hqBranch.shortName,
          addressRegion: 'Maharashtra',
          postalCode: hqBranch.pincode,
          addressCountry: 'IN',
        },
        openingHours: 'Mo-Su 00:00-23:59',
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
      },
      {
        '@type': 'BlogPosting',
        headline: post.h1,
        description: post.metaDescription,
        image: articleImages.length === 1 ? articleImages[0] : articleImages,
        datePublished: articleDates.datePublished,
        dateModified: articleDates.dateModified,
        inLanguage: 'en-IN',
        articleSection: post.category,
        keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(', '),
        wordCount: [
          post.aeoSummary,
          ...post.sections.flatMap((s) => s.paragraphs),
          ...(post.shareableWishes || []).map((w) => w.message),
        ]
          .join(' ')
          .split(/\s+/)
          .filter(Boolean).length,
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: [
            'h1',
            '[data-aio-summary="true"]',
            ...(post.comparisonTable ? ['[data-aio-table="true"]'] : []),
            '[data-aio-faq="true"]',
          ],
        },
        author: {
          '@type': 'Person',
          name: post.authorName,
          url: `${BUSINESS.domain}/owner-vivek-kumar-jha/`,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${BUSINESS.domain}/#organization`,
          name: BUSINESS.brandName,
          url: `${BUSINESS.domain}/`,
        },
        mainEntityOfPage: canonicalUrl,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUSINESS.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BUSINESS.domain}/blog/` },
          { '@type': 'ListItem', position: 3, name: post.h1, item: canonicalUrl },
        ],
      },
      ...(post.comparisonTable
        ? [
            {
              '@type': 'Table',
              about: post.comparisonTable.caption,
              name: post.comparisonTable.caption,
              dateModified: articleDates.dateModified,
              inLanguage: 'en-IN',
              isPartOf: { '@id': canonicalUrl },
            },
          ]
        : []),
      {
        '@type': 'FAQPage',
        mainEntity: post.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ],
  };
}

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export function resolveSeoForPath(rawPath: string): ResolvedSeoPayload {
  const currentPath = normalizeRoutePath(rawPath);
  if (currentPath === '/') {
    return buildHomeSeoPayload();
  }
  const defaultImg = `${BUSINESS.domain}/og-share.jpg`;
  const resolveSocialJpeg = (src?: string) =>
    src && /\.(jpe?g|png)$/i.test(src) ? `${BUSINESS.domain}${src}` : defaultImg;
  const defaultGeo = BRANCH_GEO.nalasopara;

  if (currentPath === '/sitemap/') {
    const sitemapFaqs = [
      {
        question: 'How many pages are listed in the All In One Pest Control directory?',
        answer:
          'This HTML sitemap links to all 215 canonical pages across 4 verified physical branches, 36 pest control, bird control and sanitation services, 32 Mumbai and Maharashtra city hubs, neighborhood pages, 11 hygiene guides, and company policies.',
      },
      {
        question: 'Which verified branches serve Nalasopara, Vasai, Virar and Naigaon?',
        answer:
          'All In One Pest Control operates 4 physical branches open 24/7 (Mon–Sun): Nalasopara (+91 7250384494), Vasai (+91 85418 12412), Virar (+91 9031917407), and Naigaon (+91 9650816145).',
      },
      {
        question: 'Is All In One Pest Control licensed and MSME registered?',
        answer: `Yes. All In One Pest Control holds Pest Control License No ${BUSINESS.pestControlLicense} and MSME Udyam Registration ${BUSINESS.udyamRegistration}, founded in ${BUSINESS.establishedYear} by ${BUSINESS.ownerName}.`,
      },
    ];
    return {
      title: 'HTML Sitemap & Directory | All In One Pest Control',
      description:
        'Browse 4 verified branches, 36 pest control, bird net and sanitation services, Mumbai and Maharashtra service areas, hygiene guides and policies.',
      canonical: '/sitemap/',
      ogType: 'website',
      ogImageUrl: defaultImg,
      ogImageAlt: `${BUSINESS.brandName} — HTML Sitemap & Verified Directory`,
      geoPlacename: defaultGeo.placename,
      geoPosition: `${defaultGeo.latitude};${defaultGeo.longitude}`,
      robots: INDEX_ROBOTS,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            name: 'HTML Sitemap – All In One Pest Control',
            description:
              'Complete directory of 4 verified physical branches, 36 pest control, bird control and sanitation treatments, city service areas, hygiene guides and policies.',
            datePublished: getPageDates('/sitemap/').datePublished,
            dateModified: getPageDates('/sitemap/').dateModified,
            inLanguage: 'en-IN',
            isPartOf: { '@id': `${BUSINESS.domain}/#website` },
            url: `${BUSINESS.domain}/sitemap/`,
            speakable: {
              '@type': 'SpeakableSpecification',
              cssSelector: ['h1', '[data-aio-summary="true"]', '[data-aio-table="true"]', '[data-aio-faq="true"]'],
            },
          },
          {
            '@type': 'Table',
            name: 'All In One Pest Control Site Directory Summary',
            about: 'Counts of verified branches, service pages, city hubs, localities and guides.',
            dateModified: getPageDates('/sitemap/').dateModified,
            inLanguage: 'en-IN',
            isPartOf: { '@id': `${BUSINESS.domain}/sitemap/` },
          },
          {
            '@type': 'FAQPage',
            mainEntity: sitemapFaqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${BUSINESS.domain}/` },
              { '@type': 'ListItem', position: 2, name: 'HTML Sitemap', item: `${BUSINESS.domain}/sitemap/` },
            ],
          },
        ],
      },
    };
  }

  const matchedBlog = findBlogByPath(currentPath);
  if (matchedBlog) {
    const g = BRANCH_GEO[matchedBlog.primaryBranchId];
    return {
      title: matchedBlog.seoTitle,
      description: matchedBlog.metaDescription,
      canonical: matchedBlog.url,
      ogType: 'article',
      ogImageUrl: resolveSocialJpeg(matchedBlog.image?.src),
      ogImageAlt: matchedBlog.image.alt,
      geoPlacename: g.placename,
      geoPosition: `${g.latitude};${g.longitude}`,
      robots: INDEX_ROBOTS,
      jsonLd: buildBlogJsonLd(matchedBlog),
    };
  }

  const matchedPage = findPageByPath(currentPath);
  if (matchedPage) {
    const g = LOCALITY_GEO[normalizeRoutePath(matchedPage.url)] ?? BRANCH_GEO[matchedPage.primaryBranchId];
    return {
      title: matchedPage.seoTitle,
      description: matchedPage.metaDescription,
      canonical: matchedPage.url,
      ogType: 'website',
      ogImageUrl: resolveSocialJpeg(matchedPage.images[0]?.src),
      ogImageAlt: matchedPage.images[0]?.alt || `${BUSINESS.brandName} — Pest Control Services`,
      geoPlacename: g.placename,
      geoPosition: `${g.latitude};${g.longitude}`,
      robots: INDEX_ROBOTS,
      jsonLd: buildPageJsonLd(matchedPage),
    };
  }

  // Real 404 Not Found metadata (noindex, follow)
  return {
    title: '404 Page Not Found | All In One Pest Control',
    description:
      'The requested page could not be found. Browse All In One Pest Control services, branches, and Mumbai/Maharashtra service areas.',
    canonical: currentPath,
    ogType: 'website',
    ogImageUrl: defaultImg,
    ogImageAlt: `${BUSINESS.brandName} — 404 Page Not Found`,
    geoPlacename: defaultGeo.placename,
    geoPosition: `${defaultGeo.latitude};${defaultGeo.longitude}`,
    robots: 'noindex, follow',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: '404 Page Not Found',
      url: `${BUSINESS.domain}${currentPath}`,
    },
  };
}
