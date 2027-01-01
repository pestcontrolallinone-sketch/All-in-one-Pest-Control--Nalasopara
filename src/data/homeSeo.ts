import { BRANCHES, BRANCH_GEO, BUSINESS, SOCIAL_PROFILES } from './business';
import { HOME_PAGE_RECORD } from './homePage';
import { getPageDates } from './pageDates';
import { ImageSeoSpec } from '../types/seo';

export function normalizeRoutePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  let clean = rawPath.trim();
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (!clean.endsWith('/')) clean = clean + '/';
  return clean.toLowerCase();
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
  robots: string;
  jsonLd: Record<string, unknown>;
}

const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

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

export function buildHomeSeoPayload(): ResolvedSeoPayload {
  const page = HOME_PAGE_RECORD;
  const branch = BRANCHES[page.primaryBranchId];
  const branchGeo = BRANCH_GEO[page.primaryBranchId];
  const canonicalUrl = `${BUSINESS.domain}/`;
  const pageImages = page.images.slice(0, 2);
  const imageObjects = pageImages.map((img, idx) => buildImageObject(img, idx === 0));
  const primaryImageObject = imageObjects[0];

  const allBranchSchemas = Object.values(BRANCHES).map((b) => {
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
  });

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${BUSINESS.domain}/#website`,
    url: canonicalUrl,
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

  const ALL_HOME_CATALOG_SERVICES: [string, string][] = [
    ['Cockroach Pest Control', '/cockroach-pest-control/'],
    ['Bed Bug Pest Control', '/bed-bug-pest-control/'],
    ['Termite Control', '/termite-control/'],
    ['Rat & Rodent Control', '/rat-rodent-control/'],
    ['Mosquito Control', '/mosquito-control/'],
    ['Ant Control', '/ant-control/'],
    ['Lizard Control', '/lizard-control/'],
    ['Spider Control', '/spider-control/'],
    ['Fly Control', '/fly-control/'],
    ['General Pest Control', '/general-pest-control/'],
    ['Commercial Pest Control', '/commercial-pest-control/'],
    ['Annual Maintenance Contract', '/annual-maintenance-contract/'],
    ['Residential Pest Control', '/residential-pest-control/'],
    ['Restaurant & Hotel Pest Control', '/restaurant-hotel-pest-control/'],
    ['Office & Shop Pest Control', '/office-shop-pest-control/'],
    ['Apartment & Society Pest Control', '/apartment-society-pest-control/'],
    ['Warehouse & Industrial Pest Control', '/warehouse-industrial-pest-control/'],
    ['Pre & Post Construction Termite', '/pre-post-construction-termite-treatment/'],
    ['Bird Control Service', '/bird-control-service/'],
    ['Sanitation Service', '/sanitation-service/'],
    ['Cloud Kitchen & Bakery Pest Control', '/cloud-kitchen-bakery-pest-control/'],
    ['Hospital & Clinic Pest Control', '/hospital-clinic-pest-control/'],
    ['School, College & Hostel Pest Control', '/school-college-hostel-pest-control/'],
    ['Factory & Food Processing Pest Control', '/factory-food-processing-pest-control/'],
    ['Mall, Supermarket & Showroom Pest Control', '/shopping-mall-supermarket-pest-control/'],
    ['Bank & Corporate Office Pest Control', '/bank-corporate-office-pest-control/'],
    ['Banquet, Marriage & Cinema Hall Pest Control', '/banquet-marriage-hall-pest-control/'],
    ['Gym, Salon & Spa Pest Control', '/gym-salon-spa-pest-control/'],
    ['Lodge, Guest House & Resort Pest Control', '/lodge-guest-house-resort-pest-control/'],
    ['Temple & Community Hall Pest Control', '/temple-community-hall-pest-control/'],
    ['1RK to 4BHK Flat Pest Control', '/flat-apartment-pest-control/'],
    ['Bungalow, Villa & Row House Pest Control', '/bungalow-villa-pest-control/'],
    ['Chawl, PG & Shared Room Pest Control', '/chawl-room-pest-control/'],
    ['Modular Kitchen & Pantry Pest Control', '/kitchen-pest-control/'],
    ['Bedroom & Bathroom Pest Control', '/bedroom-bathroom-pest-control/'],
    ['Home & Flat Annual Pest Control AMC', '/home-pest-control-amc/'],
  ];

  const offerCatalog = {
    '@type': 'OfferCatalog',
    name: 'Professional Residential & Commercial Pest Control Services',
    itemListElement: ALL_HOME_CATALOG_SERVICES.map(([name, url]) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name,
        url: `${BUSINESS.domain}${url}`,
      },
    })),
  };

  const baseBusiness = {
    '@type': ['Organization', 'LocalBusiness', 'HomeAndConstructionBusiness', 'ProfessionalService'],
    '@id': `${BUSINESS.domain}/#organization`,
    name: BUSINESS.brandName,
    alternateName: 'All In One Pest Controls',
    legalName: BUSINESS.brandName,
    disambiguatingDescription:
      'Inspection-led residential and commercial pest control, bird control, and sanitation provider established in 2019 in Nalasopara East with 4 physical branches across Nalasopara, Vasai, Virar, and Naigaon serving Mumbai and Maharashtra.',
    url: canonicalUrl,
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
      'Pest Control Services',
      'Cockroach Gel Baiting',
      'Anti-Termite Drilling and Deemak Treatment',
      'Bed Bug Heat, Steam and Khatmal Control',
      'Rodent Proofing, Rat and Chuha Control',
      'Mosquito Larvicide and Perimeter Fogging',
      'Humane Bird Control Netting, Pigeon Net and Ledge Spikes',
      'ULV Surface Disinfection and Sanitation Service',
      'Integrated Pest Management (IPM)',
      'Commercial FSSAI Pest Audit Documentation',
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
    telephone: `+${branch.phoneDigits}`,
    hasMap: branch.googleMapsUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: branchGeo.latitude,
      longitude: branchGeo.longitude,
    },
    contactPoint: Object.values(BRANCHES).map((b) => ({
      '@type': 'ContactPoint',
      telephone: `+${b.phoneDigits}`,
      email: BUSINESS.email,
      contactType: 'customer service',
      areaServed: b.shortName,
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    })),
    hasOfferCatalog: offerCatalog,
    areaServed: [
      { '@type': 'AdministrativeArea', name: 'Mumbai Metropolitan Region, Maharashtra' },
      { '@type': 'City', name: 'Nalasopara' },
      { '@type': 'Place', name: 'Nalasopara East' },
      { '@type': 'Place', name: 'Nalasopara West' },
      { '@type': 'City', name: 'Vasai' },
      { '@type': 'Place', name: 'Vasai East' },
      { '@type': 'Place', name: 'Vasai West' },
      { '@type': 'City', name: 'Virar' },
      { '@type': 'Place', name: 'Virar East' },
      { '@type': 'Place', name: 'Virar West' },
      { '@type': 'City', name: 'Naigaon' },
      { '@type': 'Place', name: 'Naigaon East' },
      { '@type': 'Place', name: 'Naigaon West' },
      { '@type': 'City', name: 'Mira Road East & West' },
      { '@type': 'City', name: 'Bhayandar East & West' },
      { '@type': 'City', name: 'Dahisar East & West' },
      { '@type': 'City', name: 'Borivali East & West' },
      { '@type': 'City', name: 'Kandivali East & West' },
      { '@type': 'City', name: 'Malad East & West' },
      { '@type': 'City', name: 'Goregaon East & West' },
      { '@type': 'City', name: 'Jogeshwari East & West' },
      { '@type': 'City', name: 'Andheri East & West' },
      { '@type': 'City', name: 'Bandra East & West' },
      { '@type': 'City', name: 'Palghar & Boisar' },
      { '@type': 'City', name: 'Thane West & East' },
      { '@type': 'City', name: 'Kalyan-Dombivli' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'Place', name: 'Dadar East & West' },
      { '@type': 'City', name: 'Kurla' },
      { '@type': 'City', name: 'Chembur' },
      { '@type': 'City', name: 'Ghatkopar' },
      { '@type': 'City', name: 'Powai' },
      { '@type': 'City', name: 'Mulund' },
      { '@type': 'City', name: 'Navi Mumbai' },
      { '@type': 'City', name: 'Pune' },
      { '@type': 'City', name: 'Nashik' },
      { '@type': 'City', name: 'Nagpur' },
      { '@type': 'City', name: 'Chhatrapati Sambhajinagar' },
      { '@type': 'City', name: 'Kolhapur' },
      { '@type': 'City', name: 'Solapur' },
      { '@type': 'City', name: 'Sangli' },
      { '@type': 'City', name: 'Satara' },
      { '@type': 'City', name: 'Ahilyanagar' },
      { '@type': 'City', name: 'Jalgaon' },
      { '@type': 'City', name: 'Amravati' },
      { '@type': 'City', name: 'Akola' },
      { '@type': 'City', name: 'Latur' },
      { '@type': 'City', name: 'Nanded' },
      { '@type': 'City', name: 'Ratnagiri' },
      { '@type': 'State', name: 'Maharashtra' },
    ],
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
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    department: allBranchSchemas,
    subOrganization: allBranchSchemas,
    sameAs: SOCIAL_PROFILES.filter((s) => s.id !== 'whatsapp' && s.id !== 'google_reviews').map(
      (s) => s.url
    ),
  };

  const speakable = {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', '[data-aio-summary="true"]', '[data-aio-table="true"]', '[data-aio-faq="true"]'],
  };

  const processSteps = page.sections[2]?.h3Sections || [];
  const howToSchema =
    processSteps.length > 0
      ? {
          '@type': 'HowTo',
          name: page.sections[2]?.h2 || 'How Our 4-Step Pest Control Visit Works',
          description: page.sections[2]?.paragraphs[0] || page.aeoDirectAnswer,
          step: processSteps.map((step, idx) => ({
            '@type': 'HowToStep',
            position: idx + 1,
            name: step.h3,
            text: step.body,
          })),
        }
      : null;

  return {
    title: page.seoTitle,
    description: page.metaDescription,
    canonical: page.url,
    ogType: 'website',
    ogImageUrl: `${BUSINESS.domain}/og-share.jpg`,
    ogImageAlt: page.images[0].alt,
    geoPlacename: branchGeo.placename,
    geoPosition: `${branchGeo.latitude};${branchGeo.longitude}`,
    robots: INDEX_ROBOTS,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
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
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalUrl },
          ],
        },
        {
          '@type': 'WebPage',
          name: page.seoTitle,
          description: page.metaDescription,
          url: canonicalUrl,
          inLanguage: 'en-IN',
          datePublished: getPageDates('/').datePublished,
          dateModified: getPageDates('/').dateModified,
          keywords: [page.primaryKeyword, ...page.secondaryKeywords.slice(0, 20)].join(', '),
          isPartOf: { '@id': `${BUSINESS.domain}/#website` },
          mainEntity: { '@id': `${BUSINESS.domain}/#organization` },
          about: [
            { '@type': 'Thing', name: 'Residential Pest Control' },
            { '@type': 'Thing', name: 'Commercial Pest Control & AMC' },
            { '@type': 'Thing', name: 'Integrated Pest Management (IPM)' },
          ],
          significantLink: [
            `${BUSINESS.domain}/pest-control-services/`,
            `${BUSINESS.domain}/service-areas/`,
            `${BUSINESS.domain}/branches/`,
            `${BUSINESS.domain}/faqs/`,
          ],
          primaryImageOfPage: primaryImageObject,
          speakable,
        },
        ...(howToSchema ? [howToSchema] : []),
        {
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
      ],
    },
  };
}
