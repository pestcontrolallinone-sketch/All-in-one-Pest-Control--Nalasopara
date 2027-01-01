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
    id: 'happy-new-year-2027',
    url: '/blog/happy-new-year-2027-wishes-quotes-pest-free-healthy-home-guide/',
    category: 'Local Hygiene Guide',
    readTime: '7 min read',
    h1: 'Happy New Year 2027 Wishes, Quotes & Healthy Pest-Free Home Guide',
    aeoSummary:
      'All In One Pest Control wishes every family, society, and business a joyful, healthy, and pest-free Happy New Year 2027—with copy-ready English, Hinglish, and Hindi wishes plus a 12-month home hygiene checklist.',
  },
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
];
