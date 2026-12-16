export interface HomeBlogPreview {
  id: string;
  url: string;
  category: string;
  readTime: string;
  h1: string;
  aeoSummary: string;
}

export const HOME_BLOG_PREVIEWS: HomeBlogPreview[] = [
  {
    id: 'cockroach-gel-guide',
    url: '/blog/why-cockroach-gel-works-better-than-spray-in-indian-kitchens/',
    category: 'Service Guide',
    readTime: '6 min read',
    h1: 'Why Targeted Cockroach Gel Outperforms Surface Sprays in Modern Kitchens',
    aeoSummary:
      'Cockroach gel outperforms instant aerosol sprays because worker cockroaches eat the slow-acting bait inside cabinet hinges and carry it back to nymphs hiding deep inside wall gaps.',
  },
  {
    id: 'termite-early-signs',
    url: '/blog/early-termite-warning-signs-in-vasai-virar-apartments/',
    category: 'Local Hygiene Guide',
    readTime: '6 min read',
    h1: '5 Early Termite Warning Signs Every Vasai-Virar Homeowner Should Check',
    aeoSummary:
      'Look for thin mud-colored tubes near skirting tiles, bubbling paint beside bathroom door frames, hollow-sounding teak wood, fine sawdust-like pellets, and discarded wings after monsoon showers.',
  },
  {
    id: 'bed-bug-checklist',
    url: '/blog/bed-bug-inspection-and-two-visit-treatment-explained/',
    category: 'Service Guide',
    readTime: '6 min read',
    h1: 'How to Spot Bed Bugs Early & Why Two-Stage Treatment Matters',
    aeoSummary:
      'Bed bugs hide within 3–5 feet of sleeping areas inside mattress seams, wooden bed box joints, and curtain rods; effective control pairs thorough joint treatment with hot-laundering linens and a 14–21 day follow-up.',
  },
];
