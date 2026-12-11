export type PagePhase =
  | 'Phase 1 – Main Pages'
  | 'Phase 2 – Branch Pages'
  | 'Phase 3 – Service Pages'
  | 'Phase 4 – City SEO Pages'
  | 'Phase 5 – Locality SEO Pages';

export interface HeadingBlock {
  h2: string;
  paragraphs: string[];
  h3Sections?: {
    h3: string;
    body: string;
    bullets?: string[];
  }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ImageSeoSpec {
  filename: string;
  src: string;
  alt: string;
  caption: string;
}

export interface InternalLinkRef {
  label: string;
  url: string;
}

export interface ExternalRef {
  label: string;
  url: string;
  note: string;
}

export interface BranchContact {
  id: 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
  name: string;
  shortName: string;
  phone: string;
  phoneDigits: string;
  whatsappUrl: string;
  address: string;
  pincode: string;
  hours: string;
  coverageSummary: string;
  googleMapsUrl?: string;
  googleReviewUrl?: string;
}

export interface PageRecord {
  pageNumber: number;
  phase: PagePhase;
  title: string;
  url: string;
  seoTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  longTailKeywords: string[];
  h1: string;
  leadSummary: string;
  aeoDirectAnswer: string;
  sections: HeadingBlock[];
  eeatNotes: string[];
  technicalSeoNotes: string[];
  images: ImageSeoSpec[];
  internalLinks: InternalLinkRef[];
  externalReferences: ExternalRef[];
  faqs: FaqItem[];
  primaryBranchId: 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
  availabilityNote: string;
  schemaType: 'LocalBusiness' | 'Service' | 'AboutPage' | 'Person' | 'FAQPage' | 'ContactPage' | 'Blog' | 'WebPage';
  locationMeta?: {
    cityOrArea: string;
    regionZone: 'Vasai-Virar Core' | 'Palghar Belt' | 'Mira-Bhayandar Belt' | 'Mumbai Western Suburbs' | 'Mumbai Central & Eastern Suburbs' | 'Thane & Metro';
    subLocalityGroup?: 'Nalasopara East' | 'Nalasopara West' | 'Vasai-Nalasopara Industrial Belt';
    parentCityName?: string;
    parentCityUrl?: string;
    dispatchType: 'Same-Day Local Branch Dispatch' | 'Priority Scheduled Dispatch';
    nearestBranchLabel: string;
    localFactors: string[];
    commonPests: string[];
  };
  serviceMeta?: {
    serviceName: string;
    inspectionFocus: string;
    treatmentApproach: string;
    preparationSteps: string[];
    aftercareSteps: string[];
    recommendedFor: string[];
  };
}

export interface BlogPostRecord {
  id: string;
  slug: string;
  url: string;
  category: 'Service Guide' | 'Local Hygiene Guide';
  relatedPageUrl: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  publishedDate: string;
  readTime: string;
  authorName: string;
  authorRole: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  aeoSummary: string;
  sections: HeadingBlock[];
  image: ImageSeoSpec;
  faqs: FaqItem[];
  internalLinks: InternalLinkRef[];
  primaryBranchId: 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
}

export interface SocialProfile {
  id:
    | 'facebook'
    | 'instagram'
    | 'threads'
    | 'youtube'
    | 'linkedin'
    | 'x'
    | 'whatsapp'
    | 'google_maps'
    | 'google_maps_virar'
    | 'google_maps_naigaon'
    | 'google_reviews'
    | 'justdial'
    | 'indiamart'
    | 'tradeindia'
    | 'indianyellowpages'
    | 'localo';
  category: 'social' | 'directory';
  name: string;
  handle: string;
  url: string;
}


