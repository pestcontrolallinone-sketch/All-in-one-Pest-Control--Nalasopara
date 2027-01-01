export type BranchId = 'nalasopara' | 'vasai' | 'virar' | 'naigaon';

export type PagePhase =
  | 'Phase 1 – Main Pages'
  | 'Phase 2 – Branch Pages'
  | 'Phase 3 – Service Pages'
  | 'Phase 4 – City SEO Pages'
  | 'Phase 5 – Locality SEO Pages';

export interface BranchContact {
  id: BranchId;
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

export interface SocialProfile {
  id: string;
  category: 'directory' | 'social';
  name: string;
  handle: string;
  url: string;
}

export interface ExternalRef {
  label: string;
  url: string;
  note: string;
}

export interface ImageSeoSpec {
  filename: string;
  src: string;
  alt: string;
  caption: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageH3Section {
  h3: string;
  body: string;
  bullets?: string[];
}

export interface PageSection {
  h2: string;
  paragraphs: string[];
  h3Sections?: PageH3Section[];
}

export interface ComparisonTableData {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface HowToStepItem {
  name: string;
  text: string;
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
  sections: PageSection[];
  eeatNotes: string[];
  technicalSeoNotes: string[];
  images: ImageSeoSpec[];
  internalLinks: { label: string; url: string }[];
  externalReferences: ExternalRef[];
  faqs: FaqItem[];
  primaryBranchId: BranchId;
  availabilityNote: string;
  schemaType:
    | 'LocalBusiness'
    | 'Service'
    | 'WebPage'
    | 'AboutPage'
    | 'ContactPage'
    | 'FAQPage'
    | 'Blog'
    | 'ProfilePage'
    | 'Person'
    | 'CollectionPage';
  comparisonTable?: ComparisonTableData;
  howToSteps?: HowToStepItem[];
  locationMeta?: {
    cityOrArea: string;
    regionZone:
      | 'Vasai-Virar Core'
      | 'Palghar Belt'
      | 'Mira-Bhayandar Belt'
      | 'Mumbai Western Suburbs'
      | 'Mumbai Central & Eastern Suburbs'
      | 'Thane & Metro'
      | 'Maharashtra Regional';
    dispatchType: 'Same-Day Local Branch Dispatch' | 'Priority Scheduled Dispatch';
    nearestBranchLabel: string;
    localFactors: string[];
    commonPests: string[];
    parentCityName?: string;
    parentCityUrl?: string;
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
  sections: PageSection[];
  comparisonTable?: ComparisonTableData;
  image: ImageSeoSpec;
  galleryImages?: ImageSeoSpec[];
  shareableWishes?: { title: string; audience: string; language: string; message: string }[];
  faqs: FaqItem[];
  internalLinks: { label: string; url: string }[];
  primaryBranchId: BranchId;
}
