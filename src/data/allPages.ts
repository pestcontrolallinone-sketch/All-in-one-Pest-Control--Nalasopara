import { MAIN_PAGES } from './mainPages';
import { BRANCH_PAGES } from './branchPages';
import { SERVICE_PAGES } from './servicePages';
import { LOCATION_PAGES } from './locationPages';
import { BLOG_POSTS } from './blogPosts';
import { BRANCHES, BUSINESS, SOCIAL_PROFILES } from './business';
import { MICRO_LOCALITY_GEO } from './cityMicroLocalities';
import { BlogPostRecord, ImageSeoSpec, PageRecord } from '../types/seo';

export const ALL_66_PAGES: PageRecord[] = [
  ...MAIN_PAGES,
  ...BRANCH_PAGES,
  ...SERVICE_PAGES,
  ...LOCATION_PAGES,
].sort((a, b) => a.pageNumber - b.pageNumber);

export function normalizeRoutePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  let clean = rawPath.trim();
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (!clean.endsWith('/')) clean = clean + '/';
  return clean.toLowerCase();
}

const ROUTE_ALIASES: Record<string, string> = {
  '/amc-plans/': '/annual-maintenance-contract/',
  '/annual-pest-control-amc/': '/annual-maintenance-contract/',
  '/services/': '/pest-control-services/',
  '/bed-bug-treatment/': '/bed-bug-pest-control/',
  '/termite-treatment/': '/termite-control/',
  '/mosquito-control/': '/mosquito-pest-control/',
  '/ant-control/': '/ant-pest-control/',
  '/lizard-control/': '/lizard-pest-control/',
  '/fly-control/': '/fly-pest-control/',
};

export function findPageByPath(rawPath: string): PageRecord | undefined {
  const normalized = normalizeRoutePath(rawPath);
  const resolved = ROUTE_ALIASES[normalized] || normalized;
  return ALL_66_PAGES.find((p) => normalizeRoutePath(p.url) === resolved);
}

export function findBlogByPath(rawPath: string): BlogPostRecord | undefined {
  const normalized = normalizeRoutePath(rawPath);
  return BLOG_POSTS.find((b) => normalizeRoutePath(b.url) === normalized);
}

const BRANCH_GEO: Record<
  'nalasopara' | 'vasai' | 'virar' | 'naigaon',
  { latitude: number; longitude: number; placename: string }
> = {
  nalasopara: {
    latitude: 19.4182,
    longitude: 72.8256,
    placename: 'Nalasopara East, Vasai-Virar, Maharashtra',
  },
  vasai: {
    latitude: 19.3839,
    longitude: 72.8254,
    placename: 'Vasai West, Vasai-Virar, Maharashtra',
  },
  virar: {
    latitude: 19.4559,
    longitude: 72.8114,
    placename: 'Virar East, Vasai-Virar, Maharashtra',
  },
  naigaon: {
    latitude: 19.3516,
    longitude: 72.8464,
    placename: 'Naigaon East, Palghar, Maharashtra',
  },
};

const LOCALITY_GEO: Record<string, { latitude: number; longitude: number; placename: string }> = {
  '/pest-control-nalasopara/': { latitude: 19.4182, longitude: 72.8256, placename: 'Nalasopara, Vasai-Virar, Maharashtra' },
  '/pest-control-nalasopara-east/': { latitude: 19.4191, longitude: 72.8295, placename: 'Nalasopara East, Vasai-Virar, Maharashtra' },
  '/pest-control-nalasopara-west/': { latitude: 19.4176, longitude: 72.8112, placename: 'Nalasopara West, Vasai-Virar, Maharashtra' },
  '/pest-control-vasai/': { latitude: 19.3839, longitude: 72.8254, placename: 'Vasai, Vasai-Virar, Maharashtra' },
  '/pest-control-vasai-east/': { latitude: 19.4024, longitude: 72.8594, placename: 'Vasai East, Vasai-Virar, Maharashtra' },
  '/pest-control-vasai-west/': { latitude: 19.3839, longitude: 72.8254, placename: 'Vasai West, Vasai-Virar, Maharashtra' },
  '/pest-control-virar/': { latitude: 19.4559, longitude: 72.8114, placename: 'Virar, Vasai-Virar, Maharashtra' },
  '/pest-control-virar-east/': { latitude: 19.4559, longitude: 72.8165, placename: 'Virar East, Vasai-Virar, Maharashtra' },
  '/pest-control-virar-west/': { latitude: 19.4578, longitude: 72.8012, placename: 'Virar West, Vasai-Virar, Maharashtra' },
  '/pest-control-naigaon/': { latitude: 19.3516, longitude: 72.8464, placename: 'Naigaon, Palghar, Maharashtra' },
  '/pest-control-naigaon-east/': { latitude: 19.3516, longitude: 72.8482, placename: 'Naigaon East, Palghar, Maharashtra' },
  '/pest-control-naigaon-west/': { latitude: 19.3502, longitude: 72.8385, placename: 'Naigaon West, Palghar, Maharashtra' },
  '/pest-control-mira-road/': { latitude: 19.2813, longitude: 72.8685, placename: 'Mira Road, Mira-Bhayandar, Maharashtra' },
  '/pest-control-bhayandar/': { latitude: 19.3012, longitude: 72.8511, placename: 'Bhayandar, Mira-Bhayandar, Maharashtra' },
  '/pest-control-mira-bhayandar/': { latitude: 19.2952, longitude: 72.8544, placename: 'Mira Bhayandar, Thane, Maharashtra' },
  '/pest-control-dahisar/': { latitude: 19.2575, longitude: 72.8595, placename: 'Dahisar, Mumbai, Maharashtra' },
  '/pest-control-borivali/': { latitude: 19.2307, longitude: 72.8567, placename: 'Borivali, Mumbai, Maharashtra' },
  '/pest-control-kandivali/': { latitude: 19.2094, longitude: 72.8526, placename: 'Kandivali, Mumbai, Maharashtra' },
  '/pest-control-malad/': { latitude: 19.1874, longitude: 72.8484, placename: 'Malad, Mumbai, Maharashtra' },
  '/pest-control-goregaon/': { latitude: 19.1663, longitude: 72.8526, placename: 'Goregaon, Mumbai, Maharashtra' },
  '/pest-control-jogeshwari/': { latitude: 19.1369, longitude: 72.8496, placename: 'Jogeshwari, Mumbai, Maharashtra' },
  '/pest-control-andheri/': { latitude: 19.1136, longitude: 72.8697, placename: 'Andheri, Mumbai, Maharashtra' },
  '/pest-control-andheri-east/': { latitude: 19.1155, longitude: 72.8726, placename: 'Andheri East, Mumbai, Maharashtra' },
  '/pest-control-andheri-west/': { latitude: 19.1364, longitude: 72.8296, placename: 'Andheri West, Mumbai, Maharashtra' },
  '/pest-control-vile-parle/': { latitude: 19.0988, longitude: 72.8465, placename: 'Vile Parle, Mumbai, Maharashtra' },
  '/pest-control-santacruz/': { latitude: 19.0843, longitude: 72.8414, placename: 'Santacruz, Mumbai, Maharashtra' },
  '/pest-control-khar/': { latitude: 19.0708, longitude: 72.8339, placename: 'Khar, Mumbai, Maharashtra' },
  '/pest-control-bandra/': { latitude: 19.0596, longitude: 72.8295, placename: 'Bandra, Mumbai, Maharashtra' },
  '/pest-control-powai/': { latitude: 19.1176, longitude: 72.9060, placename: 'Powai, Mumbai, Maharashtra' },
  '/pest-control-ghatkopar/': { latitude: 19.0860, longitude: 72.9090, placename: 'Ghatkopar, Mumbai, Maharashtra' },
  '/pest-control-kurla/': { latitude: 19.0726, longitude: 72.8845, placename: 'Kurla, Mumbai, Maharashtra' },
  '/pest-control-chembur/': { latitude: 19.0522, longitude: 72.9005, placename: 'Chembur, Mumbai, Maharashtra' },
  '/pest-control-mulund/': { latitude: 19.1726, longitude: 72.9425, placename: 'Mulund, Mumbai, Maharashtra' },
  '/pest-control-mumbai/': { latitude: 19.0760, longitude: 72.8777, placename: 'Mumbai, Maharashtra' },
  '/pest-control-thane/': { latitude: 19.2183, longitude: 72.9781, placename: 'Thane, Maharashtra' },
  '/pest-control-palghar/': { latitude: 19.6967, longitude: 72.7699, placename: 'Palghar, Maharashtra' },
  '/pest-control-achole-road/': { latitude: 19.4176, longitude: 72.8251, placename: 'Achole Road, Nalasopara East, Maharashtra' },
  '/pest-control-tulinj-road/': { latitude: 19.4148, longitude: 72.8232, placename: 'Tulinj Road, Nalasopara East, Maharashtra' },
  '/pest-control-central-park-nalasopara/': { latitude: 19.4235, longitude: 72.8286, placename: 'Central Park, Nalasopara East, Maharashtra' },
  '/pest-control-moregaon/': { latitude: 19.4262, longitude: 72.8248, placename: 'Moregaon, Nalasopara East, Maharashtra' },
  '/pest-control-yashvant-viva/': { latitude: 19.4182, longitude: 72.8256, placename: 'Yashvant Viva Township, Nalasopara East, Maharashtra' },
  '/pest-control-oswal-nagari/': { latitude: 19.4241, longitude: 72.8312, placename: 'Oswal Nagari, Nalasopara East, Maharashtra' },
  '/pest-control-santosh-bhuvan/': { latitude: 19.4112, longitude: 72.8384, placename: 'Santosh Bhuvan, Nalasopara East, Maharashtra' },
  '/pest-control-pelhar/': { latitude: 19.4265, longitude: 72.8624, placename: 'Pelhar, Nalasopara East, Maharashtra' },
  '/pest-control-bilalpada/': { latitude: 19.4224, longitude: 72.8476, placename: 'Bilalpada, Nalasopara East, Maharashtra' },
  '/pest-control-dhaniv/': { latitude: 19.4171, longitude: 72.8521, placename: 'Dhaniv, Nalasopara East, Maharashtra' },
  '/pest-control-waliv/': { latitude: 19.4114, longitude: 72.8568, placename: 'Waliv, Vasai-Virar, Maharashtra' },
  '/pest-control-nilemore/': { latitude: 19.4231, longitude: 72.8054, placename: 'Nilemore, Nalasopara West, Maharashtra' },
  '/pest-control-sopara-gaon/': { latitude: 19.4186, longitude: 72.7962, placename: 'Sopara Gaon, Nalasopara West, Maharashtra' },
  '/pest-control-samel-pada/': { latitude: 19.4165, longitude: 72.8072, placename: 'Samel Pada, Nalasopara West, Maharashtra' },
  '/pest-control-patankar-park/': { latitude: 19.4192, longitude: 72.8136, placename: 'Patankar Park, Nalasopara West, Maharashtra' },
  '/pest-control-panchal-nagar/': { latitude: 19.4214, longitude: 72.8118, placename: 'Panchal Nagar, Nalasopara West, Maharashtra' },
  '/pest-control-sri-prastha/': { latitude: 19.4252, longitude: 72.8112, placename: 'Sri Prastha, Nalasopara West, Maharashtra' },
  '/pest-control-evershine-city/': { latitude: 19.3948, longitude: 72.8421, placename: 'Evershine City, Vasai East, Maharashtra' },
  '/pest-control-vasant-nagari/': { latitude: 19.3982, longitude: 72.8388, placename: 'Vasant Nagari, Vasai East, Maharashtra' },
  '/pest-control-navghar-manikpur/': { latitude: 19.3839, longitude: 72.8254, placename: 'Navghar-Manikpur, Vasai West, Maharashtra' },
  '/pest-control-sativali/': { latitude: 19.3915, longitude: 72.8638, placename: 'Sativali, Vasai East, Maharashtra' },
  '/pest-control-global-city-virar/': { latitude: 19.4622, longitude: 72.8004, placename: 'Global City, Virar West, Maharashtra' },
  '/pest-control-bolinj-virar/': { latitude: 19.4591, longitude: 72.7962, placename: 'Bolinj & Agashi, Virar West, Maharashtra' },
  '/pest-control-sahakar-nagar-virar/': { latitude: 19.4559, longitude: 72.8165, placename: 'Sahakar Nagar, Virar East, Maharashtra' },
  '/pest-control-arnala-virar/': { latitude: 19.4638, longitude: 72.7392, placename: 'Arnala, Virar West, Maharashtra' },
  '/pest-control-rashmi-star-city/': { latitude: 19.3516, longitude: 72.8482, placename: 'Rashmi Star City, Naigaon East, Maharashtra' },
  '/pest-control-sunteck-westworld/': { latitude: 19.3508, longitude: 72.8371, placename: 'Sunteck WestWorld, Naigaon West, Maharashtra' },
  '/pest-control-ghodbunder-road/': { latitude: 19.2571, longitude: 72.9762, placename: 'Ghodbunder Road, Thane, Maharashtra' },
  '/pest-control-boisar/': { latitude: 19.7968, longitude: 72.7565, placename: 'Boisar, Palghar, Maharashtra' },
  ...MICRO_LOCALITY_GEO,
};

function buildImageObject(img: ImageSeoSpec, representativeOfPage: boolean): Record<string, unknown> {
  const imageUrl = `${BUSINESS.domain}${img.src}`;
  return {
    '@type': 'ImageObject',
    url: imageUrl,
    contentUrl: imageUrl,
    name: img.caption,
    caption: img.caption,
    description: img.alt,
    width: 1200,
    height: 900,
    encodingFormat: 'image/jpeg',
    representativeOfPage,
    creditText: BUSINESS.brandName,
    copyrightHolder: { '@id': `${BUSINESS.domain}/#organization` },
  };
}

export function buildPageJsonLd(page: PageRecord): Record<string, unknown> {
  const branch = BRANCHES[page.primaryBranchId];
  const branchGeo = BRANCH_GEO[page.primaryBranchId];
  const canonicalUrl = `${BUSINESS.domain}${page.url}`;
  const fallbackImage: ImageSeoSpec = {
    filename: 'all-in-one-pest-control-nalasopara-office-interior-and-storefront.jpg',
    src: '/assets/aistudio/All_in_one_pestv_control__Interial_Images_Nalasopara_4b62307f.jpeg',
    alt: 'All In One Pest Control Nalasopara office storefront and consultation desk',
    caption: 'Verified All In One Pest Control Nalasopara office storefront and customer consultation desk.',
  };
  const pageImages = page.images.length > 0 ? page.images : [fallbackImage];
  const imageObjects = pageImages.map((img, idx) => buildImageObject(img, idx === 0));
  const primaryImageObject = imageObjects[0];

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

  const allBranchSchemas = Object.values(BRANCHES).map((b) => {
    const coords = BRANCH_GEO[b.id];
    return {
      '@type': 'PestControlService',
      '@id': `${BUSINESS.domain}/branches/${b.id}/#branch`,
      name: `${BUSINESS.brandName} – ${b.name}`,
      url: `${BUSINESS.domain}/branches/${b.id}/`,
      telephone: b.phone,
      email: BUSINESS.email,
      priceRange: '₹₹',
      hasMap: b.googleMapsUrl,
      sameAs: b.googleMapsUrl ? [b.googleMapsUrl] : undefined,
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
      areaServed: b.coverageSummary,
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
  });

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${BUSINESS.domain}/#website`,
    url: `${BUSINESS.domain}/`,
    name: BUSINESS.brandName,
    inLanguage: 'en-IN',
    publisher: { '@id': `${BUSINESS.domain}/#organization` },
  };

  const offerCatalog = {
    '@type': 'OfferCatalog',
    name: 'Professional Residential & Commercial Pest Control Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Residential Pest Control', url: `${BUSINESS.domain}/residential-pest-control/` },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Commercial Pest Control', url: `${BUSINESS.domain}/commercial-pest-control/` },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Cockroach Pest Control Near Me', url: `${BUSINESS.domain}/cockroach-pest-control/` },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Anti-Termite Drilling & Barrier Treatment', url: `${BUSINESS.domain}/termite-control/` },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Bed Bug Steam & Residual Treatment', url: `${BUSINESS.domain}/bed-bug-pest-control/` },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Rodent Proofing & Baiting Control', url: `${BUSINESS.domain}/rat-rodent-control/` },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Mosquito Fogging & Larvicide Control', url: `${BUSINESS.domain}/mosquito-pest-control/` },
      },
      {
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: 'Annual Maintenance Contract (AMC)', url: `${BUSINESS.domain}/annual-maintenance-contract/` },
      },
    ],
  };

  const baseBusiness = {
    '@type': 'PestControlService',
    '@id': `${BUSINESS.domain}/#organization`,
    name: BUSINESS.brandName,
    url: `${BUSINESS.domain}/`,
    image: imageObjects.length === 1 ? primaryImageObject : imageObjects,
    email: BUSINESS.email,
    priceRange: '₹₹',
    foundingDate: String(BUSINESS.establishedYear),
    identifier: {
      '@type': 'PropertyValue',
      name: 'Udyam Registration Number (MSME)',
      value: BUSINESS.udyamRegistration,
    },
    founder: {
      '@type': 'Person',
      name: BUSINESS.ownerName,
      url: `${BUSINESS.domain}/owner-vivek-kumar-jha/`,
      homeLocation: { '@type': 'Place', name: 'Nalasopara, Mumbai, Maharashtra' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Patliputra University, Patna, Bihar' },
    },
    telephone: branch.phone,
    hasMap: branch.googleMapsUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: branchGeo.latitude,
      longitude: branchGeo.longitude,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: branch.phone,
      email: BUSINESS.email,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
    knowsAbout: [
      'Integrated Pest Management (IPM)',
      'Termite Soil & Wood Barrier Protection',
      'Odourless Cockroach Gel Baiting',
      'Bed Bug Thermal & Crack Treatment',
      'Rodent Exclusion & Monitoring',
      'FSSAI Pest Hygiene Compliance',
    ],
    hasOfferCatalog: offerCatalog,
    areaServed: BUSINESS.regionSummary,
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address,
      addressLocality: branch.shortName,
      addressRegion: 'Maharashtra',
      postalCode: branch.pincode,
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
    subOrganization: allBranchSchemas,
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
      if (page.locationMeta.subLocalityGroup) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: breadcrumbItems.length + 1,
          name: 'Pest Control Nalasopara',
          item: `${BUSINESS.domain}/pest-control-nalasopara/`,
        });
      } else if (page.locationMeta.parentCityUrl && page.locationMeta.parentCityName) {
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: breadcrumbItems.length + 1,
          name: `Pest Control ${page.locationMeta.parentCityName}`,
          item: `${BUSINESS.domain}${page.locationMeta.parentCityUrl}`,
        });
      }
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

  const speakable = {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', '[data-aio-summary="true"]', '[data-aio-faq="true"]'],
  };

  const graph: Record<string, unknown>[] = [websiteSchema, baseBusiness, breadcrumb];

  if (page.schemaType === 'Service') {
    const locGeo = LOCALITY_GEO[normalizeRoutePath(page.url)];
    const serviceArea = locGeo
      ? {
          '@type': 'Place',
          name: page.locationMeta?.cityOrArea || locGeo.placename,
          address: {
            '@type': 'PostalAddress',
            addressLocality: page.locationMeta?.cityOrArea || locGeo.placename,
            addressRegion: 'Maharashtra',
            addressCountry: 'IN',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: locGeo.latitude,
            longitude: locGeo.longitude,
          },
        }
      : page.locationMeta?.cityOrArea || BUSINESS.regionSummary;

    graph.push({
      '@type': 'Service',
      name: page.h1,
      serviceType: page.primaryKeyword,
      description: page.metaDescription,
      provider: { '@id': `${BUSINESS.domain}/#organization` },
      areaServed: serviceArea,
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
      datePublished: '2026-01-15',
      dateModified: '2026-12-11',
      isPartOf: { '@id': `${BUSINESS.domain}/#website` },
      about: { '@id': `${BUSINESS.domain}/#organization` },
      primaryImageOfPage: primaryImageObject,
      speakable,
    });
  } else if (page.schemaType === 'Person') {
    graph.push({
      '@type': 'Person',
      name: BUSINESS.ownerName,
      jobTitle: 'Founder & Operations Lead',
      worksFor: { '@id': `${BUSINESS.domain}/#organization` },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Patliputra University, Patna, Bihar' },
      url: canonicalUrl,
      image: primaryImageObject,
    });
    graph.push({
      '@type': 'ProfilePage',
      name: page.seoTitle,
      url: canonicalUrl,
      datePublished: '2026-01-15',
      dateModified: '2026-12-11',
      inLanguage: 'en-IN',
      primaryImageOfPage: primaryImageObject,
      speakable,
    });
  } else {
    graph.push({
      '@type': page.schemaType === 'WebPage' ? 'WebPage' : page.schemaType,
      name: page.seoTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      inLanguage: 'en-IN',
      datePublished: '2026-01-15',
      dateModified: '2026-12-11',
      isPartOf: { '@id': `${BUSINESS.domain}/#website` },
      mainEntity: { '@id': `${BUSINESS.domain}/#organization` },
      primaryImageOfPage: primaryImageObject,
      speakable,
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
  const articleImageObject = buildImageObject(post.image, true);
  const branch = BRANCHES[post.primaryBranchId];
  const branchGeo = BRANCH_GEO[post.primaryBranchId];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'PestControlService',
        '@id': `${BUSINESS.domain}/#organization`,
        name: BUSINESS.brandName,
        url: `${BUSINESS.domain}/`,
        telephone: branch.phone,
        email: BUSINESS.email,
        priceRange: '₹₹',
        hasMap: branch.googleMapsUrl,
        geo: {
          '@type': 'GeoCoordinates',
          latitude: branchGeo.latitude,
          longitude: branchGeo.longitude,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: branch.address,
          addressLocality: branch.shortName,
          addressRegion: 'Maharashtra',
          postalCode: branch.pincode,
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
        '@type': 'Article',
        headline: post.h1,
        description: post.metaDescription,
        image: articleImageObject,
        datePublished: '2026-12-01',
        dateModified: '2026-12-11',
        inLanguage: 'en-IN',
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '[data-aio-summary="true"]', '[data-aio-faq="true"]'],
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

export interface ResolvedSeoPayload {
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  ogImageUrl: string;
  ogImageAlt: string;
  geoPlacename: string;
  geoPosition: string;
  jsonLd: Record<string, unknown>;
}

export function resolveSeoForPath(rawPath: string): ResolvedSeoPayload {
  const currentPath = normalizeRoutePath(rawPath);
  const defaultImg = `${BUSINESS.domain}/assets/aistudio/All_in_one_pestv_control__Interial_Images_Nalasopara_4b62307f.jpeg`;
  const defaultGeo = BRANCH_GEO.nalasopara;

  if (currentPath === '/seo-master-index/' || currentPath === '/sitemap/') {
    return {
      title: `${ALL_66_PAGES.length}-Page Master SEO & Copy-Paste Index | All In One Pest Control`,
      description: `Browse and copy all ${ALL_66_PAGES.length} website pages, blog guides, keywords, image SEO tags, and JSON-LD schemas for All In One Pest Control.`,
      canonical: '/seo-master-index/',
      ogType: 'website',
      ogImageUrl: defaultImg,
      ogImageAlt: `${BUSINESS.brandName} — Verified Branch & Service Directory`,
      geoPlacename: defaultGeo.placename,
      geoPosition: `${defaultGeo.latitude};${defaultGeo.longitude}`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: `${ALL_66_PAGES.length}-Page Master SEO Index`,
        datePublished: '2026-01-15',
        dateModified: '2026-12-11',
        url: `${BUSINESS.domain}/seo-master-index/`,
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
      ogImageUrl: `${BUSINESS.domain}${matchedBlog.image.src}`,
      ogImageAlt: matchedBlog.image.alt,
      geoPlacename: g.placename,
      geoPosition: `${g.latitude};${g.longitude}`,
      jsonLd: buildBlogJsonLd(matchedBlog),
    };
  }

  const matchedPage = findPageByPath(currentPath) ?? ALL_66_PAGES[0];
  const g = LOCALITY_GEO[normalizeRoutePath(matchedPage.url)] ?? BRANCH_GEO[matchedPage.primaryBranchId];
  return {
    title: matchedPage.seoTitle,
    description: matchedPage.metaDescription,
    canonical: matchedPage.url,
    ogType: 'website',
    ogImageUrl: matchedPage.images[0] ? `${BUSINESS.domain}${matchedPage.images[0].src}` : defaultImg,
    ogImageAlt: matchedPage.images[0]?.alt || `${BUSINESS.brandName} — Pest Control Services`,
    geoPlacename: g.placename,
    geoPosition: `${g.latitude};${g.longitude}`,
    jsonLd: buildPageJsonLd(matchedPage),
  };
}

export function formatPageForCopyPaste(page: PageRecord): string {
  const branch = BRANCHES[page.primaryBranchId];
  const lines: string[] = [];
  lines.push(`================================================================`);
  lines.push(`PAGE ${page.pageNumber} – ${page.title.toUpperCase()}`);
  lines.push(`PHASE: ${page.phase}`);
  lines.push(`URL: ${BUSINESS.domain}${page.url}`);
  lines.push(`SEO TITLE: ${page.seoTitle}`);
  lines.push(`META DESCRIPTION: ${page.metaDescription}`);
  lines.push(`PRIMARY KEYWORD: ${page.primaryKeyword}`);
  lines.push(`SECONDARY KEYWORDS: ${page.secondaryKeywords.join(', ')}`);
  lines.push(`LONG-TAIL KEYWORDS: ${page.longTailKeywords.join(', ')}`);
  lines.push(`DISPATCH & AVAILABILITY: ${page.availabilityNote}`);
  lines.push(`----------------------------------------------------------------`);
  lines.push(`H1: ${page.h1}`);
  lines.push(`LEAD SUMMARY: ${page.leadSummary}`);
  lines.push(`AEO / AI OVERVIEW DIRECT ANSWER: ${page.aeoDirectAnswer}`);
  lines.push('');

  page.sections.forEach((sec) => {
    lines.push(`H2: ${sec.h2}`);
    sec.paragraphs.forEach((p) => lines.push(p));
    sec.h3Sections?.forEach((sub) => {
      lines.push(`H3: ${sub.h3}`);
      lines.push(sub.body);
      sub.bullets?.forEach((b) => lines.push(`- ${b}`));
    });
    lines.push('');
  });

  lines.push(`E-E-A-T TRUST SIGNALS:`);
  page.eeatNotes.forEach((n) => lines.push(`- ${n}`));
  lines.push('');
  lines.push(`TECHNICAL SEO NOTES:`);
  page.technicalSeoNotes.forEach((n) => lines.push(`- ${n}`));
  lines.push('');
  lines.push(`IMAGE SEO SPECS:`);
  page.images.forEach((img) => {
    lines.push(`- Filename: ${img.filename}`);
    lines.push(`  Alt Text: ${img.alt}`);
    lines.push(`  Caption: ${img.caption}`);
  });
  lines.push('');
  lines.push(`INTERNAL LINKS:`);
  page.internalLinks.forEach((l) => lines.push(`- ${l.label} -> ${l.url}`));
  lines.push('');
  if (page.externalReferences.length > 0) {
    lines.push(`EXTERNAL REFERENCES:`);
    page.externalReferences.forEach((r) => lines.push(`- ${r.label}: ${r.url} (${r.note})`));
    lines.push('');
  }
  lines.push(`FAQS:`);
  page.faqs.forEach((f, idx) => {
    lines.push(`Q${idx + 1}: ${f.question}`);
    lines.push(`A${idx + 1}: ${f.answer}`);
  });
  lines.push('');
  lines.push(`CALL & WHATSAPP CTA:`);
  lines.push(`Call ${branch.name}: ${branch.phone} | WhatsApp: ${branch.whatsappUrl}`);
  lines.push(`Email: ${BUSINESS.email}`);
  lines.push('');
  lines.push(`JSON-LD SCHEMA:`);
  lines.push(JSON.stringify(buildPageJsonLd(page), null, 2));
  lines.push('');
  return lines.join('\n');
}

export function formatAll66PagesAndBlogs(): string {
  const header = [
    `ALL IN ONE PEST CONTROL SERVICE – MASTER ${ALL_66_PAGES.length}-PAGE + BLOG WEBSITE CONTENT`,
    `Website: ${BUSINESS.domain}/`,
    `Owner: ${BUSINESS.ownerName} (${BUSINESS.ownershipNote})`,
    `Business Established: ${BUSINESS.establishedYear}`,
    `Udyam Registration (MSME): ${BUSINESS.udyamRegistration}`,
    `Email: ${BUSINESS.email}`,
    `Nalasopara Branch: +91 7250384494 | ${BRANCHES.nalasopara.address}`,
    `Vasai Branch: +91 85418 12412 | ${BRANCHES.vasai.address}`,
    `Virar Branch: +91 9031384494 | ${BRANCHES.virar.address}`,
    `Naigaon Branch: +91 9650816145 | ${BRANCHES.naigaon.address}`,
    '',
  ].join('\n');

  const pagesText = ALL_66_PAGES.map(formatPageForCopyPaste).join('\n');
  const blogsText = BLOG_POSTS.map((post, idx) => {
    const branch = BRANCHES[post.primaryBranchId];
    return [
      `================================================================`,
      `BLOG ARTICLE ${idx + 1} – ${post.h1}`,
      `URL: ${BUSINESS.domain}${post.url}`,
      `SEO TITLE: ${post.seoTitle}`,
      `META DESCRIPTION: ${post.metaDescription}`,
      `KEYWORDS: ${[post.primaryKeyword, ...post.secondaryKeywords].join(', ')}`,
      `AEO SUMMARY: ${post.aeoSummary}`,
      ...post.sections.flatMap((s) => [
        `H2: ${s.h2}`,
        ...s.paragraphs,
        ...(s.h3Sections?.flatMap((sub) => [`H3: ${sub.h3}`, sub.body, ...(sub.bullets || []).map((b) => `- ${b}`)]) || []),
      ]),
      `IMAGE: ${post.image.filename} | ALT: ${post.image.alt} | CAPTION: ${post.image.caption}`,
      `FAQS: ${post.faqs.map((f) => `Q: ${f.question} A: ${f.answer}`).join(' | ')}`,
      `CTA: Call ${branch.phone} | WhatsApp: ${branch.whatsappUrl}`,
      `JSON-LD: ${JSON.stringify(buildBlogJsonLd(post))}`,
      '',
    ].join('\n');
  }).join('\n');

  return `${header}\n${pagesText}\n\n================ BLOG ARTICLES ================\n${blogsText}`;
}
