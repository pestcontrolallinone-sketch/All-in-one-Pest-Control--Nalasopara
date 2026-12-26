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
    return {
      '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
      '@id': `${BUSINESS.domain}/branches/${b.id}/#branch`,
      name: `${BUSINESS.brandName} – ${b.name}`,
      url: `${BUSINESS.domain}/branches/${b.id}/`,
      telephone: b.phone,
      email: BUSINESS.email,
      priceRange: '₹₹',
      hasMap: b.googleMapsUrl,
      openingHours: 'Mo-Su 00:00-23:59',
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

  const offerCatalog = {
    '@type': 'OfferCatalog',
    name: 'Professional Residential & Commercial Pest Control Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Residential Pest Control', url: `${BUSINESS.domain}/residential-pest-control/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Pest Control', url: `${BUSINESS.domain}/commercial-pest-control/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Cockroach Pest Control Near Me', url: `${BUSINESS.domain}/cockroach-pest-control/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Anti-Termite Drilling & Barrier Treatment', url: `${BUSINESS.domain}/termite-control/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bed Bug Steam & Residual Treatment', url: `${BUSINESS.domain}/bed-bug-pest-control/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Rodent Proofing & Baiting Control', url: `${BUSINESS.domain}/rat-rodent-control/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mosquito Fogging & Larvicide Control', url: `${BUSINESS.domain}/mosquito-control/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bird Control Service', url: `${BUSINESS.domain}/bird-control-service/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Sanitation Service', url: `${BUSINESS.domain}/sanitation-service/` } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Annual Maintenance Contract (AMC)', url: `${BUSINESS.domain}/annual-maintenance-contract/` } },
    ],
  };

  const baseBusiness = {
    '@type': ['Organization', 'LocalBusiness', 'HomeAndConstructionBusiness', 'ProfessionalService'],
    '@id': `${BUSINESS.domain}/#organization`,
    name: BUSINESS.brandName,
    legalName: BUSINESS.brandName,
    url: canonicalUrl,
    logo: {
      '@type': 'ImageObject',
      url: `${BUSINESS.domain}/assets/aistudio/All_in_one_pestv_control__Interial_Images_Nalasopara_4b62307f.jpeg`,
    },
    image: primaryImageObject,
    email: BUSINESS.email,
    priceRange: '₹₹',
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
    identifier: {
      '@type': 'PropertyValue',
      name: 'Udyam Registration Number (MSME)',
      value: BUSINESS.udyamRegistration,
    },
    founder: {
      '@type': 'Person',
      name: BUSINESS.ownerName,
      url: `${BUSINESS.domain}/owner-vivek-kumar-jha/`,
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Patliputra University, Patna, Bihar' },
    },
    telephone: branch.phone,
    hasMap: branch.googleMapsUrl,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: branchGeo.latitude,
      longitude: branchGeo.longitude,
    },
    contactPoint: Object.values(BRANCHES).map((b) => ({
      '@type': 'ContactPoint',
      telephone: b.phone,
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
    ogImageUrl: `${BUSINESS.domain}${page.images[0].src}`,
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
