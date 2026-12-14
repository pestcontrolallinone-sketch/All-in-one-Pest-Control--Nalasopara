import { PageRecord } from '../types/seo';
import { AUTHORITATIVE_EXTERNAL_REFS, BRANCHES, BUSINESS, makeImageSpec } from './business';

export const MAIN_PAGES: PageRecord[] = [
  {
    pageNumber: 1,
    phase: 'Phase 1 – Main Pages',
    title: 'Home',
    url: '/',
    seoTitle: 'All In One Pest Control | Mumbai & Vasai-Virar',
    metaDescription:
      'Looking for the best pest control near me? Professional residential & commercial pest control services in Nalasopara, Vasai, Virar, Naigaon, Thane & Mumbai.',
    primaryKeyword: 'Pest Control Near Me',
    secondaryKeywords: [
      'Pest Control Services Near Me',
      'Professional Pest Control Services',
      'Best Pest Control Near Me',
      'Pest Control Mumbai',
      'Residential Pest Control',
      'Commercial Pest Control',
      'Cockroach Pest Control Near Me',
    ],
    longTailKeywords: [
      'pest control services near me in Nalasopara Vasai Virar Naigaon Mumbai Thane',
      'best residential and commercial pest control near me',
      'odorless cockroach pest control near me for flats and offices',
    ],
    h1: 'All In One Pest Control',
    leadSummary:
      'Looking for reliable pest control near you? Since 2019, Mr. Vivek Kumar Jha and our local team have helped families, housing societies, shops, and offices across Nalasopara, Vasai, Virar, Naigaon, Mira Road, Borivali, Andheri, Vile Parle, Bandra, Kurla, Thane & Mumbai stay pest-free—24/7.',
    aeoDirectAnswer:
      'Started in 2019 by sole owner Mr. Vivek Kumar Jha (Udyam: UDYAM-MH-17-0196761), All In One Pest Control offers home and commercial pest control near you—open 24/7 (Monday to Sunday)—from four local offices: Nalasopara (+91 7250384494), Vasai (+91 85418 12412), Virar (+91 9031384494), and Naigaon (+91 9650816145), plus scheduled visits across Mira Road, Thane, and Mumbai.',
    sections: [
      {
        h2: 'Why Local Families & Housing Societies Prefer Checking Before Treating',
        paragraphs: [
          'Effective pest control starts before any gel, bait, or barrier spray is applied. Coastal humidity along the Vasai-Virar creek belt, dense apartment plumbing shafts, and warm monsoon months create distinct nesting patterns for cockroaches, subterranean termites, rodents, and bed bugs.',
          'Instead of using one generic spray for every room, our technicians inspect kitchen sink traps, wooden door frames, electrical conduit gaps, and mattress seams first. We explain what is active, apply targeted low-odor formulations suited to occupied flats, and share practical sealing and sanitation steps so pests do not return easily.',
        ],
        h3Sections: [
          {
            h3: 'Four Local Dispatch Branches Across Vasai-Virar & Palghar',
            body: 'Operating four physical service offices in Nalasopara, Vasai, Virar, and Naigaon lets our team reach residential societies, shops, and clinics promptly without inflated transit delays.',
            bullets: [
              'Nalasopara Branch: +91 7250384494 (Yashvant Viva Township, 401209)',
              'Vasai Branch: +91 85418 12412 (Shree Sai Plaza, Near Vartak College Road, 401202)',
              'Virar Branch: +91 9031384494 (Sahakar Nagar, 401305)',
              'Naigaon Branch: +91 9650816145 (Near Naigaon Railway Station, 401208)',
            ],
          },
          {
            h3: 'Honest Work Without Unrealistic Promises',
            body: 'No genuine pest control technician will promise that a single spray makes a building permanently insect-proof when shared drains or grocery boxes keep bringing pests inside. Instead, we find where they hide, clear the active nesting spots, protect wooden frames, and show you simple everyday steps to keep them out.',
          },
        ],
      },
      {
        h2: 'Core Residential & Commercial Pest Control Services',
        paragraphs: [
          'Whether you need a quick kitchen cockroach gel application in a 1 BHK flat or an Annual Maintenance Contract (AMC) with service logs for a restaurant or warehouse, every service follows our documented Integrated Pest Management (IPM) workflow.',
        ],
        h3Sections: [
          {
            h3: 'Targeted Household Treatments',
            body: 'Designed for occupied apartments with children, senior citizens, and pets, prioritizing enclosed gel baits, crack-and-crevice treatments, and clear ventilation guidance.',
          },
          {
            h3: 'Structural Termite & Rodent Defense',
            body: 'Drilling-and-injection soil/wood barrier treatments for termites and tamper-resistant baiting and entry-proofing advice for rats and mice.',
          },
        ],
      },
      {
        h2: 'How Our 4-Step Visit Works',
        paragraphs: [
          'From your first WhatsApp message or phone call to post-treatment care, the visit is structured to keep disruption minimal.',
        ],
        h3Sections: [
          {
            h3: '1. Locality & Pest Triage',
            body: 'Call the branch nearest you or submit an inspection request with your wing, flat size, and pest sightings.',
          },
          {
            h3: '2. On-Site Inspection',
            body: 'A uniformed technician checks moisture points, wood frames, drains, and harborage cracks.',
          },
          {
            h3: '3. Precision Treatment',
            body: 'Targeted gel, spot spray, herbal/low-odor barrier, or mechanical trapping matched to the species.',
          },
          {
            h3: '4. Prevention Checklist & Follow-Up',
            body: 'You receive clear post-service instructions and an optional follow-up or AMC schedule.',
          },
        ],
      },
    ],
    eeatNotes: [
      'Founded and directly supervised by Vivek Kumar Jha with hands-on field experience across Vasai-Virar and Mumbai suburbs.',
      'Registered MSME Enterprise — Udyam Registration Number: UDYAM-MH-17-0196761.',
      'Four verifiable local branch addresses with dedicated regional phone lines.',
      'Honest IPM expectations: focuses on control, exclusion, and ongoing prevention rather than unrealistic lifetime claims.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/',
      'Primary Schema: LocalBusiness + Organization + WebSite + OfferCatalog + SpeakableSpecification + FAQPage',
      'Core Web Vitals: Preconnected Google Fonts, optimized aspect-ratio hero image with descriptive alt text.',
    ],
    images: [
      makeImageSpec(
        'heroScrollMosquito',
        'all-in-one-pest-control-mosquito-villa-protection.webp',
        'All In One Pest Control uniformed technician applying outdoor mosquito barrier misting around a modern residential villa garden at twilight',
        'Outdoor mosquito barrier & perimeter protection for bungalows and housing societies by All In One Pest Control.'
      ),
      makeImageSpec(
        'heroScrollTermite',
        'all-in-one-pest-control-termite-skirting-damage-prevention.webp',
        'All In One Pest Control technician in branded uniform performing precision anti-termite skirting barrier drilling inside a modern teak living room',
        'Precision subterranean termite control protecting modern wooden interiors.'
      ),
      makeImageSpec(
        'heroSliderCockroach',
        'all-in-one-pest-control-odorless-kitchen-cockroach-gel-service.webp',
        'All In One Pest Control technician with branded kit applying precision odorless cockroach gel dots inside a modular apartment kitchen cabinet',
        'Odorless kitchen cockroach gel baiting without emptying cabinets.'
      ),
      makeImageSpec(
        'heroScrollProtected',
        'all-in-one-pest-control-pest-free-protected-residence.webp',
        'All In One Pest Control inspection specialist beside branded service vehicle outside a spotless twilight residence in Mumbai',
        'Complete pest-free peace of mind for homes, villas, and societies across Mumbai & Vasai-Virar.'
      ),
    ],
    internalLinks: [
      { label: 'Pest Control Services', url: '/pest-control-services/' },
      { label: 'Residential Pest Control', url: '/residential-pest-control/' },
      { label: 'Commercial Pest Control', url: '/commercial-pest-control/' },
      { label: 'Cockroach Pest Control Near Me', url: '/cockroach-pest-control/' },
      { label: 'Pest Control Mumbai', url: '/pest-control-mumbai/' },
      { label: 'Pest Control Thane', url: '/pest-control-thane/' },
    ],
    externalReferences: [
      AUTHORITATIVE_EXTERNAL_REFS.whoIpm,
      AUTHORITATIVE_EXTERNAL_REFS.vvcmc,
    ],
    faqs: [
      {
        question: 'Who provides reliable pest control services near me in Vasai-Virar, Thane, and Mumbai?',
        answer:
          'All In One Pest Control (started in 2019, Udyam UDYAM-MH-17-0196761) provides careful home and business pest control—open 24/7—from four real local offices in Nalasopara (+91 7250384494), Vasai (+91 85418 12412), Virar (+91 9031384494), and Naigaon (+91 9650816145), along with scheduled slots for Mira Road, Borivali, Andheri, Vile Parle, Bandra, Kurla, Thane, and Mumbai.',
      },
      {
        question: 'Do we need to empty the entire kitchen before cockroach pest control near me?',
        answer:
          'For standard odorless cockroach gel baiting, you usually do not need to empty every shelf—just clear open food items and cover utensils. If a heavy infestation requires a residual crack-and-crevice spray, our technician informs you in advance.',
      },
      {
        question: 'Do you offer both residential pest control and commercial pest control services?',
        answer:
          'Yes. We look after 1 RK, 1 BHK, 2 BHK, 3 BHK flats and bungalows, as well as commercial pest control and Annual Maintenance Contracts (AMC) for restaurants, offices, shops, clinics, and godowns with proper visit records.',
      },
      {
        question: 'How soon can a technician visit in Nalasopara, Vasai, Virar, Naigaon, or Mumbai?',
        answer:
          'Same-day or next-slot visits are normally available across Nalasopara, Vasai, Virar, and Naigaon depending on booking time. For Mira Road, Borivali, Andheri, Vile Parle, Bandra, Kurla, Thane, and Mumbai suburbs, scheduled appointments are confirmed with an arrival window.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Same-day local dispatch across Vasai-Virar & Naigaon; scheduled appointments for Mumbai & Thane.',
    schemaType: 'LocalBusiness',
  },
  {
    pageNumber: 2,
    phase: 'Phase 1 – Main Pages',
    title: 'About Us',
    url: '/about-us/',
    seoTitle: 'About Us | All In One Pest Control – Vasai-Virar & Mumbai',
    metaDescription:
      'About All In One Pest Control & Founder Vivek Kumar Jha. Branches in Nalasopara, Vasai, Virar & Naigaon offering safe, practical pest management.',
    primaryKeyword: 'about All In One Pest Control',
    secondaryKeywords: [
      'Vivek Kumar Jha pest control',
      'Vasai Virar pest management company',
      'ethical pest control practices',
    ],
    longTailKeywords: [
      'local pest control company with branches in Nalasopara Vasai Virar Naigaon',
      'safe family friendly pest control Vasai Virar',
    ],
    h1: 'About All In One Pest Control',
    leadSummary:
      'Built on punctual local dispatch, transparent pricing before work starts, and Integrated Pest Management suited to coastal Maharashtra homes and workplaces—led by Founder Vivek Kumar Jha across all branches.',
    aeoDirectAnswer:
      'Established in 2019, All In One Pest Control is founded and solely led by Vivek Kumar Jha (Patliputra University alumnus from Madhepur, Madhubani, Bihar – 847408, based in Nalasopara, Mumbai, Maharashtra), operating four verified branches in Nalasopara, Vasai, Virar, and Naigaon.',
    sections: [
      {
        h2: 'Our Practical Approach to Everyday Pest Challenges',
        paragraphs: [
          'Homes and commercial shops in the Vasai-Virar and Mumbai suburban corridor deal with year-round warmth and intense monsoon moisture. Cockroaches travel through shared drainage lines, subterranean termites follow damp wall foundations, and bed bugs hitchhike in luggage and second-hand furniture.',
          'Established in 2019, All In One Pest Control gives local families and business owners a direct, accountable team they can reach by phone without confusing call centers or hidden add-on charges.',
        ],
        h3Sections: [
          {
            h3: 'Inspection Before Application',
            body: 'We identify entry points, moisture leaks, and nesting zones before choosing gel baits, targeted sprays, or barrier treatments.',
          },
          {
            h3: 'Clear Communication & Safety First',
            body: 'Before starting, our technician explains preparation steps, where products will be applied, and when cleaned areas can be used normally—especially around children, elders, and pets.',
          },
        ],
      },
      {
        h2: 'About the Founder – Vivek Kumar Jha',
        paragraphs: [
          'Vivek Kumar Jha is the Founder of All In One Pest Control and leads the vision and development of all its branches. Based in Nalasopara, Mumbai, Maharashtra, he is focused on building a trusted pest control company through customer-oriented solutions, professional service and honest communication.',
          'He completed his education at Patliputra University, Patna, Bihar. Originally from Madhepur, Madhubani, Bihar – 847408, Vivek aims to make reliable pest management services accessible to households and businesses across the areas served by All In One Pest Control.',
          'As the founder of all branches, he works towards maintaining consistent service standards, customer satisfaction and the continued growth of the company.',
        ],
        h3Sections: [
          {
            h3: 'Founder Details',
            body: 'Direct leadership and branch oversight profile:',
            bullets: [
              'Name: Vivek Kumar Jha',
              'Designation: Founder – All In One Pest Control (All Branches)',
              'Current Residence: Nalasopara, Mumbai, Maharashtra',
              'Hometown: Madhepur, Madhubani, Bihar – 847408',
              'Education: Patliputra University, Patna, Bihar',
              'Company: All In One Pest Control',
            ],
          },
        ],
      },
      {
        h2: 'Where We Operate & How Dispatch Works',
        paragraphs: [
          'Our four verified local branches in Nalasopara, Vasai, Virar, and Naigaon—all under Founder Vivek Kumar Jha—coordinate daily residential and society visits. Extended visits to Mira-Bhayandar, Thane, Palghar, and Mumbai suburbs are scheduled in advance.',
        ],
      },
    ],
    eeatNotes: [
      'Founder: Vivek Kumar Jha (Founder – All In One Pest Control, All Branches; Established 2019).',
      'Education: Patliputra University, Patna, Bihar · Hometown: Madhepur, Madhubani, Bihar – 847408 · Based in Nalasopara, Mumbai, Maharashtra.',
      'MSME Udyam Registration Number: UDYAM-MH-17-0196761.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/about-us/',
      'Schema: AboutPage + Organization + Person',
    ],
    images: [
      makeImageSpec(
        'kitchenHygiene',
        'about-all-in-one-pest-control-clean-indian-kitchen.jpg',
        'Clean modern residential kitchen maintained with preventive pest hygiene in Vasai-Virar',
        'Preventive kitchen hygiene protects stored groceries and modular cabinetry.'
      ),
      makeImageSpec(
        'ownerVivek',
        'vivek-kumar-jha-founder-all-in-one-pest-control.jpg',
        'Vivek Kumar Jha, Founder of All In One Pest Control (All Branches)',
        'Vivek Kumar Jha – Founder of All In One Pest Control.'
      ),
    ],
    internalLinks: [
      { label: 'Founder Profile: Vivek Kumar Jha', url: '/owner-vivek-kumar-jha/' },
      { label: 'Our 4 Branch Offices', url: '/branches/' },
      { label: 'Book a Home Inspection', url: '/contact-us/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.cibrc],
    faqs: [
      {
        question: 'Who runs All In One Pest Control?',
        answer:
          'All In One Pest Control is founded and solely led by Vivek Kumar Jha, who oversees operations and service standards across all four branches: Nalasopara, Vasai, Virar, and Naigaon.',
      },
      {
        question: 'Do you serve both single apartments and full housing societies?',
        answer:
          'Yes. We handle individual 1 RK / 1 BHK / 2 BHK / 3 BHK flats as well as common-area rodent, mosquito, and drain treatments for co-operative housing societies.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Open 24/7 (Monday – Sunday, 24 Hours) across all 4 active branches.',
    schemaType: 'AboutPage',
  },
  {
    pageNumber: 3,
    phase: 'Phase 1 – Main Pages',
    title: 'Owner Profile – Vivek Kumar Jha',
    url: '/owner-vivek-kumar-jha/',
    seoTitle: 'Vivek Kumar Jha – Founder | All In One Pest Control',
    metaDescription:
      'Meet Vivek Kumar Jha, Founder of All In One Pest Control across all 4 branches (Nalasopara, Vasai, Virar & Naigaon). Educated at Patliputra University.',
    primaryKeyword: 'Vivek Kumar Jha All In One Pest Control',
    secondaryKeywords: [
      'founder All In One Pest Control',
      'Vivek Kumar Jha Patliputra University Madhubani',
      'pest control specialist Vasai Virar',
    ],
    longTailKeywords: [
      'Vivek Kumar Jha pest control Nalasopara Virar Naigaon',
    ],
    h1: 'About the Founder – Vivek Kumar Jha',
    leadSummary:
      'Founder of All In One Pest Control (All Branches), based in Nalasopara, Mumbai, Maharashtra—committed to customer-oriented pest management, honest communication, and consistent service quality.',
    aeoDirectAnswer:
      'Vivek Kumar Jha is the Founder of All In One Pest Control and leads all four branches (Nalasopara, Vasai, Virar, and Naigaon). Educated at Patliputra University, Patna, Bihar and originally from Madhepur, Madhubani, Bihar – 847408, he is based in Nalasopara, Mumbai, Maharashtra.',
    sections: [
      {
        h2: 'Vision, Background & Leadership Across All Branches',
        paragraphs: [
          'Vivek Kumar Jha is the Founder of All In One Pest Control and leads the vision and development of all its branches. Based in Nalasopara, Mumbai, Maharashtra, he is focused on building a trusted pest control company through customer-oriented solutions, professional service and honest communication.',
          'He completed his education at Patliputra University, Patna, Bihar. Originally from Madhepur, Madhubani, Bihar – 847408, Vivek aims to make reliable pest management services accessible to households and businesses across the areas served by All In One Pest Control.',
          'As the founder of all branches, he works towards maintaining consistent service standards, customer satisfaction and the continued growth of the company.',
        ],
        h3Sections: [
          {
            h3: 'Founder Details',
            body: 'Verified personal and leadership profile for All In One Pest Control:',
            bullets: [
              'Name: Vivek Kumar Jha',
              'Designation: Founder – All In One Pest Control (All Branches)',
              'Current Residence: Nalasopara, Mumbai, Maharashtra',
              'Hometown: Madhepur, Madhubani, Bihar – 847408',
              'Education: Patliputra University, Patna, Bihar',
              'Company: All In One Pest Control',
            ],
          },
          {
            h3: 'Three Core Commitments to Every Customer',
            body: 'Every technician team across all branches follows three practical ground rules set by Vivek Kumar Jha:',
            bullets: [
              'Explain the inspection findings and exact quote before beginning any treatment.',
              'Share realistic prevention steps—such as sealing drain gaps or checking damp woodwork—alongside chemical or bait application.',
              'Remain reachable by direct branch phone, WhatsApp, and email (Pestcontrolallinone@gmail.com) for post-visit questions.',
            ],
          },
        ],
      },
    ],
    eeatNotes: [
      'Founder: Vivek Kumar Jha (All Branches — Established 2019, Udyam MSME: UDYAM-MH-17-0196761, Email: Pestcontrolallinone@gmail.com).',
      'Education: Patliputra University, Patna, Bihar · Hometown: Madhepur, Madhubani, Bihar – 847408 · Current Residence: Nalasopara, Mumbai, Maharashtra.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/owner-vivek-kumar-jha/',
      'Schema: Person + worksFor Organization',
    ],
    images: [
      makeImageSpec(
        'ownerVivek',
        'vivek-kumar-jha-founder-all-in-one-pest-control.jpg',
        'Vivek Kumar Jha – Founder of All In One Pest Control (All Branches)',
        'Vivek Kumar Jha, Founder of All In One Pest Control (All Branches).'
      ),
    ],
    internalLinks: [
      { label: 'About All In One Pest Control', url: '/about-us/' },
      { label: 'Contact Our Branches', url: '/contact-us/' },
      { label: 'Customer Reviews & Feedback Policy', url: '/reviews/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.whoIpm],
    faqs: [
      {
        question: 'How can I escalate a service question directly to management?',
        answer:
          'You can email Pestcontrolallinone@gmail.com or call your nearest branch number (+91 7250384494, +91 85418 12412, +91 9031384494, or +91 9650816145) and request a callback from Founder Vivek Kumar Jha.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Direct customer support available via branch phone lines and email.',
    schemaType: 'ProfilePage',
  },
  {
    pageNumber: 4,
    phase: 'Phase 1 – Main Pages',
    title: 'Our Branches',
    url: '/branches/',
    seoTitle: 'Our 4 Branches | Nalasopara, Vasai, Virar & Naigaon',
    metaDescription:
      'Verified branch addresses for All In One Pest Control: Nalasopara (+91 7250384494), Vasai (+91 85418 12412), Virar (+91 9031384494) & Naigaon (+91 9650816145).',
    primaryKeyword: 'All In One Pest Control branches',
    secondaryKeywords: [
      'pest control Nalasopara branch address',
      'pest control Shree Sai Plaza Vasai',
      'pest control Virar phone number',
      'pest control Naigaon branch address',
    ],
    longTailKeywords: [
      'nearest All In One Pest Control branch Vasai Virar',
    ],
    h1: 'Our 4 Verified Local Branches & Regional Dispatch Hubs',
    leadSummary:
      'Established in 2019 under sole owner Mr. Vivek Kumar Jha—reach the nearest physical branch office directly for faster inspection scheduling.',
    aeoDirectAnswer:
      'All In One Pest Control operates four verified offices under sole owner Mr. Vivek Kumar Jha: Nalasopara (+91 7250384494), Vasai (+91 85418 12412), Virar (+91 9031384494), and Naigaon (+91 9650816145).',
    sections: [
      {
        h2: 'Verified Branch Directory (All 4 Branches Under Sole Owner Mr. Vivek Kumar Jha)',
        paragraphs: [
          'Every branch below has its own physical office, local phone line, and field dispatch schedule.',
        ],
        h3Sections: [
          {
            h3: 'Nalasopara Branch – +91 7250384494',
            body: 'Flat No. 404, B Wing, Laxmi Niwas, Alkapuri Road, Opp. Kailash Darshan, Shiv Chaya Chawl, Yashvant Viva Township, Nalasopara East, Vasai-Virar, Maharashtra 401209, India.',
          },
          {
            h3: 'Vasai Branch – +91 85418 12412',
            body: 'Office No. 12, Shree Sai Plaza, Near Vartak College Road, Navghar-Manikpur, Vasai West, Vasai-Virar, Palghar, Maharashtra 401202, India.',
          },
          {
            h3: 'Virar Branch – +91 9031384494',
            body: 'Flat No. 110, Vrindavan Complex, Jivdani Cross Road, Sahakar Nagar, Virar East, Vasai-Virar, Maharashtra 401305, India.',
          },
          {
            h3: 'Naigaon Branch – +91 9650816145',
            body: 'Shop No. 12, Rashmi Star City Commercial Wing, Near Naigaon Railway Station East, Naigaon East, Palghar, Maharashtra 401208, India.',
          },
        ],
      },
    ],
    eeatNotes: [
      '100% consistent NAP (Name, Address, Phone) across all four verified branches under sole owner Mr. Vivek Kumar Jha (Established 2019).',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/branches/',
      'Schema: Multi-location LocalBusiness subOrganization nodes',
    ],
    images: [
      makeImageSpec(
        'vasaiVirarArea',
        'all-in-one-pest-control-nalasopara-vasai-virar-naigaon-branches.jpg',
        'Residential townships in Vasai-Virar covered by All In One Pest Control branches',
        'Four local branches enable rapid coverage across Nalasopara, Vasai, Virar, and Naigaon.'
      ),
    ],
    internalLinks: [
      { label: 'Nalasopara Branch Details', url: '/branches/nalasopara/' },
      { label: 'Vasai Branch Details', url: '/branches/vasai/' },
      { label: 'Virar Branch Details', url: '/branches/virar/' },
      { label: 'Naigaon Branch Details', url: '/branches/naigaon/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.vvcmc],
    faqs: [
      {
        question: 'Which number should I call if I live in Vasai East or Vasai West?',
        answer:
          'Call our Vasai Branch directly at +91 85418 12412 (Office No. 12, Shree Sai Plaza, Near Vartak College Road, Navghar-Manikpur).',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'All four branches operate Open 24/7 (Monday – Sunday).',
    schemaType: 'LocalBusiness',
    comparisonTable: {
      caption: 'All 4 Verified Physical Branch Offices Under Sole Owner Mr. Vivek Kumar Jha',
      headers: ['Branch Office', 'Street Address', 'Direct Phone (24/7)', 'Primary Coverage Belt'],
      rows: [
        ['Nalasopara Branch (HQ)', 'Flat No. 404, B Wing, Laxmi Niwas, Alkapuri Rd, Yashvant Viva Township, 401209', '+91 7250384494', 'Nalasopara East/West, Vasai, Mira-Bhayandar, Thane & Mumbai'],
        ['Vasai Branch', 'Office No. 12, Shree Sai Plaza, Near Vartak College Rd, Vasai West, 401202', '+91 85418 12412', 'Vasai West/East, Navghar-Manikpur, Evershine City & Sativali MIDC'],
        ['Virar Branch', 'Flat No. 110, Vrindavan Complex, Jivdani Cross Rd, Sahakar Nagar, Virar East, 401305', '+91 9031384494', 'Virar East/West, Global City, Arnala, Bolinj & Palghar Belt'],
        ['Naigaon Branch', 'Shop No. 12, Rashmi Star City Commercial Wing, Near Station East, 401208', '+91 9650816145', 'Naigaon East/West, Rashmi Star City, Sunteck WestWorld & Juchandra'],
      ],
    },
  },
  {
    pageNumber: 5,
    phase: 'Phase 1 – Main Pages',
    title: 'Pest Control Services',
    url: '/pest-control-services/',
    seoTitle: 'Pest Control Services | Professional Residential & Commercial',
    metaDescription:
      'Professional pest control services near you for residential homes & commercial spaces—cockroach, termite, bed bug, rodent & AMC in Mumbai, Thane & Vasai-Virar.',
    primaryKeyword: 'Pest Control Services',
    secondaryKeywords: [
      'Professional Pest Control Services',
      'Pest Control Services Near Me',
      'Residential Pest Control',
      'Commercial Pest Control',
      'Cockroach Pest Control Near Me',
    ],
    longTailKeywords: [
      'best professional residential and commercial pest control services near me',
      'complete list of home and office pest control services in Mumbai and Vasai-Virar',
    ],
    h1: 'Professional Pest Control Services — Residential & Commercial',
    leadSummary:
      'Eighteen practical pest control treatments for occupied flats, bungalows, housing societies, restaurants, clinics, offices, retail shops, and godowns across Vasai-Virar, Thane, and Mumbai.',
    aeoDirectAnswer:
      'All In One Pest Control (Est. 2019, Udyam UDYAM-MH-17-0196761) operates 24/7 with 18 dedicated treatments: Residential Pest Control, Commercial Pest Control, Cockroach Gel Control, Bed Bug Treatment, Termite Control, Rodent Control, Mosquito Control, Ant Control, Lizard Control, Spider Control, Fly Control, General Pest Control, Restaurant & Hotel Care, Office & Shop Care, Society Care, Warehouse Care, Pre/Post Construction Termite Barrier, and AMC Plans.',
    sections: [
      {
        h2: 'Choosing the Right Pest Control Treatment for Your Space',
        paragraphs: [
          'Every pest behaves differently, so one standard spray never works for everything. Small kitchen cockroaches respond best to tiny odorless gel drops near cabinet hinges and fridge motors, while termites hidden inside wooden door frames need careful drilling and barrier filling.',
          'Whether you need home pest control for your family flat or scheduled commercial pest control for a shop, clinic, or restaurant, pick any treatment below to see what we check, how to prepare your rooms, and what to do afterward.',
        ],
      },
    ],
    eeatNotes: [
      'Each service maps to an independent, detailed service guide explaining realistic treatment timelines.',
      'Supervised directly by sole owner Mr. Vivek Kumar Jha with 4 verified branches open 24/7.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/pest-control-services/',
      'Schema: ItemList + Service + OfferCatalog + SpeakableSpecification + FAQPage',
    ],
    images: [
      makeImageSpec(
        'commercialFacility',
        'commercial-and-residential-pest-control-services-directory.jpg',
        'Professional pest control technician inspecting commercial and residential property in Vasai-Virar and Mumbai',
        'Structured pest management across both residential kitchens and commercial facilities.'
      ),
    ],
    internalLinks: [
      { label: 'Residential Pest Control', url: '/residential-pest-control/' },
      { label: 'Commercial Pest Control', url: '/commercial-pest-control/' },
      { label: 'Cockroach Pest Control Near Me', url: '/cockroach-pest-control/' },
      { label: 'Bed Bug Pest Control', url: '/bed-bug-pest-control/' },
      { label: 'Pre & Post Construction Termite', url: '/pre-post-construction-termite-treatment/' },
      { label: 'Pest Control Mumbai', url: '/pest-control-mumbai/' },
      { label: 'Annual Maintenance Contract (AMC)', url: '/annual-maintenance-contract/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.fssai],
    faqs: [
      {
        question: 'Can I combine residential cockroach, ant, and spider control in one visit?',
        answer:
          'Yes. Our General Residential Pest Control package covers common crawling insects together, while subterranean termites, bed bugs, and heavy rodent activity use separate specialized protocols.',
      },
      {
        question: 'Do you provide commercial pest control services with AMC documentation?',
        answer:
          'Yes. Restaurants, offices, shops, clinics, and warehouses receive FSSAI-aligned service logs, scheduled quarterly or monthly visits, and tamper-resistant monitoring stations.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'All 18 residential & commercial services available 24/7 for inspection and booking.',
    schemaType: 'CollectionPage',
  },
  {
    pageNumber: 6,
    phase: 'Phase 1 – Main Pages',
    title: 'Service Areas',
    url: '/service-areas/',
    seoTitle: 'Service Areas | Mumbai, Vasai-Virar, Thane & Maharashtra',
    metaDescription:
      'Check live pest control service coverage across Nalasopara, Vasai, Virar, Naigaon, Palghar, Mira-Bhayandar, Thane & Mumbai suburbs with honest dispatch times.',
    primaryKeyword: 'pest control service areas Vasai Virar Mumbai',
    secondaryKeywords: [
      'pest control coverage Palghar Thane',
      'local pest control dispatch zones',
    ],
    longTailKeywords: [
      'does All In One Pest Control serve Mumbai suburbs and Thane',
    ],
    h1: 'Service Coverage Across Vasai-Virar, Palghar, Thane & Mumbai',
    leadSummary:
      'Transparent locality directory showing same-day local branch dispatch zones and scheduled appointment coverage across Mumbai and Thane.',
    aeoDirectAnswer:
      'All In One Pest Control offers same-day local dispatch in Nalasopara, Vasai, Virar, and Naigaon, plus scheduled regional appointments in Palghar, Mira-Bhayandar, Thane, and Mumbai Western, Central, and Harbour suburbs.',
    sections: [
      {
        h2: 'How We Organize Local vs. Extended Dispatch',
        paragraphs: [
          'To avoid missed time windows or rushed visits, we separate our coverage into two clear tiers: Same-Day Local Branch Dispatch around our Nalasopara, Vasai, Virar, and Naigaon hubs, and Priority Scheduled Dispatch for Mumbai suburbs, Thane, and Palghar.',
          'Before confirming any distant booking, our coordinator verifies technician availability and confirms an exact arrival slot so your time is respected.',
        ],
      },
    ],
    eeatNotes: [
      'Honest coverage framing: explicitly marks which areas are immediate local dispatch vs. scheduled appointment zones.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/service-areas/',
      'Hub page linking cleanly to all 32 dedicated City & Maharashtra Regional Landing Pages across Vasai-Virar, Palghar, Mira-Bhayandar, Thane, Mumbai & Maharashtra.',
    ],
    images: [
      makeImageSpec(
        'areaNalasoparaSociety',
        'service-areas-vasai-virar-palghar-mumbai-pest-control.jpg',
        'All In One Pest Control technician arriving at a residential housing society courtyard across Vasai-Virar and MMR',
        'Four local branches open 24/7 in Nalasopara, Vasai, Virar, and Naigaon, plus scheduled Mumbai & Thane coverage.'
      ),
    ],
    internalLinks: [
      { label: 'Pest Control Nalasopara', url: '/pest-control-nalasopara/' },
      { label: 'Pest Control Vasai', url: '/pest-control-vasai/' },
      { label: 'Pest Control Virar', url: '/pest-control-virar/' },
      { label: 'Pest Control Mumbai', url: '/pest-control-mumbai/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.vvcmc],
    faqs: [
      {
        question: 'Is there a minimum job requirement for Mumbai or Thane scheduled visits?',
        answer:
          'We schedule individual flat inspections, termite jobs, bed bug treatments, and commercial AMC surveys in Mumbai, Thane, Mira-Bhayandar, and Palghar based on route slots. Call or WhatsApp +91 7250384494 to check the next available slot for your suburb.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: '32 dedicated City & Regional Landing Pages covering 250+ neighborhoods across MMR & Maharashtra.',
    schemaType: 'WebPage',
  },
  {
    pageNumber: 7,
    phase: 'Phase 1 – Main Pages',
    title: 'Blog',
    url: '/blog/',
    seoTitle: 'Pest Control Blog & Prevention Guides | All In One Pest Control',
    metaDescription:
      'Practical pest prevention guides for Vasai-Virar, Naigaon & Mumbai homeowners: cockroach gel tips, termite warning signs, bed bug inspection & monsoon hygiene.',
    primaryKeyword: 'pest control blog tips India',
    secondaryKeywords: [
      'cockroach prevention tips Vasai Virar',
      'termite warning signs Mumbai flats',
      'bed bug inspection guide',
    ],
    longTailKeywords: [
      'how to prevent monsoon pests in Nalasopara Virar apartments',
    ],
    h1: 'Pest Prevention & Home Hygiene Knowledge Hub',
    leadSummary:
      'Field-tested guides written in plain language covering each major pest treatment and seasonal challenges in Vasai-Virar, Naigaon, Palghar, and Mumbai.',
    aeoDirectAnswer:
      'Our blog publishes practical, inspection-based guides on cockroach gel care, early termite mud-tube detection, bed bug heat/chemical preparation, rodent entry sealing, and monsoon mosquito prevention.',
    sections: [
      {
        h2: 'Why Practical Prevention Education Matters',
        paragraphs: [
          'Good pest control is a partnership between careful treatment and everyday household habits. Below you will find full original articles tailored to every major service and key neighborhoods we serve.',
        ],
      },
    ],
    eeatNotes: [
      'Original articles grounded in coastal Maharashtra apartment realities—no AI fluff or unrealistic miracle cures.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/blog/',
      'Schema: Blog + Article links',
    ],
    images: [
      makeImageSpec(
        'termiteWood',
        'pest-control-blog-termite-wood-inspection-guide.jpg',
        'Clean wooden doorframe and teak wardrobe inspected for early moisture or termite risk',
        'Spotting subtle wood-frame warning signs early saves expensive carpentry repairs.'
      ),
    ],
    internalLinks: [
      { label: 'All Pest Control Services', url: '/pest-control-services/' },
      { label: 'Frequently Asked Questions', url: '/faqs/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.whoIpm],
    faqs: [
      {
        question: 'Can I share your prevention checklists with my housing society?',
        answer:
          'Yes, residents and managing committees across Vasai-Virar, Naigaon, and Mumbai are welcome to share our sanitation and pre-monsoon guides in society notices.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Full library of original service and locality articles included below.',
    schemaType: 'Blog',
  },
  {
    pageNumber: 8,
    phase: 'Phase 1 – Main Pages',
    title: 'Frequently Asked Questions',
    url: '/faqs/',
    seoTitle: 'Pest Control FAQs | Safety, Preparation, Pricing & Visits',
    metaDescription:
      'Honest answers to common pest control questions: child and pet safety, kitchen preparation, treatment duration, follow-ups, and service booking.',
    primaryKeyword: 'pest control FAQs Vasai Virar',
    secondaryKeywords: [
      'is pest control safe for kids and pets',
      'how long does termite treatment take',
    ],
    longTailKeywords: [
      'what to do after cockroach and bed bug pest control at home',
    ],
    h1: 'Frequently Asked Questions About Our Pest Control Visits',
    leadSummary:
      'Clear, practical answers before you book—covering safety precautions, preparation time, realistic outcomes, and follow-up visits.',
    aeoDirectAnswer:
      'Most residential cockroach gel visits take 30–45 minutes without vacating the kitchen, whereas bed bug sprays and termite drilling treatments require temporary room ventilation of 2–4 hours before re-entry.',
    sections: [
      {
        h2: 'Safety, Preparation & Realistic Expectations',
        paragraphs: [
          'Homeowners often hesitate to book pest control because they worry about strong odors, kitchen mess, or unclear expectations. Below are straightforward answers based on how our technicians actually work on site.',
        ],
      },
    ],
    eeatNotes: [
      'Direct, cautious safety guidance—never claims chemical treatments are edible or zero-precaution.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/faqs/',
      'Schema: FAQPage',
    ],
    images: [
      makeImageSpec(
        'kitchenHygiene',
        'pest-control-faq-safe-kitchen-preparation.jpg',
        'Organized clean residential kitchen prepared for targeted gel application',
        'Minimal disruption during routine kitchen gel treatment.'
      ),
    ],
    internalLinks: [
      { label: 'Book an Inspection', url: '/contact-us/' },
      { label: 'Terms & Conditions', url: '/terms-and-conditions/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.cibrc],
    faqs: [
      {
        question: 'Is pest control safe around infants, elderly family members, and pets?',
        answer:
          'We prioritize low-odor gel baits and targeted crack application for routine cockroach and ant visits. For liquid sprays (bed bugs, termites, heavy infestations), we advise keeping children, elders, and pets out of treated rooms until surfaces are completely dry and aired out—typically 2 to 4 hours.',
      },
      {
        question: 'Do you guarantee permanent, lifetime pest elimination?',
        answer:
          'No honest pest control company can promise lifetime immunity in open urban flats where pests can enter via shared shafts, parcels, or neighbouring units. Instead, we provide thorough treatment, follow-up support within the agreed service window, and prevention advice.',
      },
      {
        question: 'How is service pricing calculated?',
        answer:
          'Pricing depends on property size (1 RK, 1 BHK, 2 BHK, 3 BHK, or commercial sq. ft.), pest species, and infestation severity. You receive a clear quote before work begins.',
      },
      {
        question: 'Can we book weekend or evening slots?',
        answer:
          'Yes. All four branches operate Open 24/7 (Monday – Sunday) to accommodate emergency calls, late-evening families, and commercial off-hour schedules.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Call any branch desk for property-specific guidance.',
    schemaType: 'FAQPage',
  },
  {
    pageNumber: 9,
    phase: 'Phase 1 – Main Pages',
    title: 'Contact Us',
    url: '/contact-us/',
    seoTitle: 'Contact Us | Book Inspection – All In One Pest Control',
    metaDescription:
      'Call All In One Pest Control 24/7: Nalasopara (+91 7250384494), Vasai (+91 85418 12412), Virar (+91 9031384494) & Naigaon (+91 9650816145).',
    primaryKeyword: 'contact All In One Pest Control',
    secondaryKeywords: [
      'book pest inspection Vasai Virar',
      'Pestcontrolallinone@gmail.com',
    ],
    longTailKeywords: [
      'book cockroach or termite inspection near me Vasai Virar',
    ],
    h1: 'Contact All In One Pest Control & Book an Inspection',
    leadSummary:
      'Connect directly with our Nalasopara, Vasai, Virar, or Naigaon branch by phone, WhatsApp, email, or the inspection request form below.',
    aeoDirectAnswer:
      'Contact All In One Pest Control by calling +91 7250384494 (Nalasopara), +91 85418 12412 (Vasai), +91 9031384494 (Virar), or +91 9650816145 (Naigaon), or emailing Pestcontrolallinone@gmail.com.',
    sections: [
      {
        h2: 'Direct Branch Contacts & Response Times',
        paragraphs: [
          'Share your locality, property type, and the pest issue you are noticing. Our coordinator will connect you with the right technician team and confirm a convenient inspection or treatment time. All four branches operate Open 24/7 (Monday – Sunday) under sole owner Mr. Vivek Kumar Jha.',
        ],
        h3Sections: [
          {
            h3: '1. Nalasopara Branch',
            body: BRANCHES.nalasopara.address,
            bullets: [
              `Phone / WhatsApp: ${BRANCHES.nalasopara.phone}`,
              `Email ID: ${BUSINESS.email}`,
              `Opening Hours: ${BRANCHES.nalasopara.hours}`,
            ],
          },
          {
            h3: '2. Vasai Branch',
            body: BRANCHES.vasai.address,
            bullets: [
              `Phone / WhatsApp: ${BRANCHES.vasai.phone}`,
              `Email ID: ${BUSINESS.email}`,
              `Opening Hours: ${BRANCHES.vasai.hours}`,
            ],
          },
          {
            h3: '3. Virar Branch',
            body: BRANCHES.virar.address,
            bullets: [
              `Phone / WhatsApp: ${BRANCHES.virar.phone}`,
              `Email ID: ${BUSINESS.email}`,
              `Opening Hours: ${BRANCHES.virar.hours}`,
            ],
          },
          {
            h3: '4. Naigaon Branch',
            body: BRANCHES.naigaon.address,
            bullets: [
              `Phone / WhatsApp: ${BRANCHES.naigaon.phone}`,
              `Email ID: ${BUSINESS.email}`,
              `Opening Hours: ${BRANCHES.naigaon.hours}`,
            ],
          },
        ],
      },
    ],
    eeatNotes: [
      'Verified branch street addresses, phone numbers, and official email address.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/contact-us/',
      'Schema: ContactPage + LocalBusiness ContactPoint',
    ],
    images: [
      makeImageSpec(
        'brandCockroachKitchen',
        'contact-all-in-one-pest-control-inspection-booking.jpg',
        'Pest control technician arriving for a scheduled home inspection',
        'Fast local coordination from Nalasopara, Vasai, Virar, and Naigaon branches.'
      ),
    ],
    internalLinks: [
      { label: 'View All Branch Addresses', url: '/branches/' },
      { label: 'Check Service Areas', url: '/service-areas/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.vvcmc],
    faqs: [
      {
        question: 'What details should I share when calling or messaging on WhatsApp?',
        answer:
          'Mention your suburb/landmark, flat or shop size, the type of pest seen (cockroaches, termites, bed bugs, rodents, etc.), and your preferred day/time.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Phone & WhatsApp desk active Open 24/7 (Monday – Sunday).',
    schemaType: 'ContactPage',
  },
  {
    pageNumber: 10,
    phase: 'Phase 1 – Main Pages',
    title: 'Customer Reviews',
    url: '/reviews/',
    seoTitle: 'Customer Feedback & Review Policy | All In One Pest Control',
    metaDescription:
      'How All In One Pest Control collects genuine, verified customer feedback after residential and commercial visits across Vasai-Virar and Mumbai.',
    primaryKeyword: 'All In One Pest Control reviews',
    secondaryKeywords: [
      'verified pest control feedback Vasai Virar',
      'customer review policy All In One Pest Control',
    ],
    longTailKeywords: [
      'how to share service feedback All In One Pest Control',
    ],
    h1: 'Customer Feedback & Verified Review Standards',
    leadSummary:
      'We publish zero fabricated testimonials. Every customer review is collected organically via our official branch WhatsApp feedback check-in or verified Google Business Profile listings.',
    aeoDirectAnswer:
      'All In One Pest Control maintains a strict anti-fake-review policy: customers receive a post-visit feedback check-in and can submit authentic ratings directly on our branch Google profiles or via email at Pestcontrolallinone@gmail.com.',
    sections: [
      {
        h2: 'Why You Will Not See Invented 5-Star Quotes Here',
        paragraphs: [
          'Many local service websites display anonymous stock-photo testimonials that customers cannot verify. In line with transparent White Hat standards, we keep this page dedicated to genuine customer feedback submission, our 4-point service quality checklist, and how to report any follow-up concern directly to owner Vivek Kumar Jha.',
        ],
        h3Sections: [
          {
            h3: 'Our 4-Point Post-Visit Quality Check',
            body: 'After every visit, customers are invited to rate us on four real criteria:',
            bullets: [
              'Punctuality within the confirmed arrival window',
              'Clear explanation of inspection findings and safety precautions',
              'Neatness of application without staining cabinets or walls',
              'Noticeable reduction in pest activity over the following 7–14 days',
            ],
          },
        ],
      },
    ],
    eeatNotes: [
      '100% compliant with no-fake-reviews policy: transparent quality criteria and interactive real customer feedback submission form.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/reviews/',
      'No misleading AggregateRating schema markup without verified live third-party data.',
    ],
    images: [
      makeImageSpec(
        'kitchenHygiene',
        'customer-feedback-clean-home-inspection-standard.jpg',
        'Clean hygienic home environment following scheduled pest control maintenance',
        'Post-visit quality assurance focuses on cleanliness, safety, and timely follow-up.'
      ),
    ],
    internalLinks: [
      { label: 'Owner Accountability: Vivek Kumar Jha', url: '/owner-vivek-kumar-jha/' },
      { label: 'Contact Support', url: '/contact-us/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.whoIpm],
    faqs: [
      {
        question: 'How can I share feedback after my treatment visit?',
        answer:
          'You can submit your visit feedback directly using the feedback form on this page, reply to your branch WhatsApp message, or email Pestcontrolallinone@gmail.com.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'All customer feedback is reviewed directly by Vivek Kumar Jha.',
    schemaType: 'WebPage',
  },
  {
    pageNumber: 11,
    phase: 'Phase 1 – Main Pages',
    title: 'Gallery',
    url: '/gallery/',
    seoTitle: 'Photo Gallery | Branches, Field Work & Service Areas',
    metaDescription:
      'Explore All In One Pest Control photos: Nalasopara & Vasai branches, kitchen gel care, termite wood checks, commercial AMC & Mumbai service areas.',
    primaryKeyword: 'pest control inspection gallery',
    secondaryKeywords: [
      'All In One Pest Control gallery photos',
      'kitchen cockroach gel application visual',
      'termite wood inspection photos',
    ],
    longTailKeywords: [
      'what does professional home pest inspection look like',
    ],
    h1: 'Field Inspection, Branch & Service Area Gallery',
    leadSummary:
      'Browse real office signage, kitchen cabinet hygiene checks, teak wood termite defense, commercial pantry AMC standards, and local service area highlights across Vasai-Virar and Mumbai.',
    aeoDirectAnswer:
      'Our photo gallery documents our verified Nalasopara (+91 7250384494) and Vasai (+91 85418 12412) Branch storefronts, precision kitchen cabinet gel inspections, teak wood termite barrier checks, commercial pantry AMC hygiene, and local residential coverage.',
    sections: [
      {
        h2: 'Clean Execution Inside Occupied Spaces',
        paragraphs: [
          'Modern pest control should leave your home or workspace clean and orderly. Each photograph highlights the exact areas our team inspects and protects during residential, commercial, and housing society visits.',
        ],
      },
    ],
    eeatNotes: [
      'Includes verified Nalasopara and Vasai Branch office storefronts alongside service execution and local area photographs.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/gallery/',
      'ImageObject structured metadata.',
    ],
    images: [
      makeImageSpec(
        'nalasoparaOffice',
        'all-in-one-pest-control-nalasopara-office-signboard.jpg',
        'All In One Pest Control Nalasopara Branch storefront and signboard displaying +91 7250384494',
        'Verified Nalasopara Branch office storefront and signboard (Mob: 7250384494).'
      ),
      makeImageSpec(
        'vasaiOffice',
        'all-in-one-pest-control-vasai-office-signboard.jpg',
        'All In One Pest Control Vasai Branch storefront and signboard displaying +91 85418 12412',
        'Verified Vasai West Branch office storefront and signboard (Mob: 85418 12412).'
      ),
      makeImageSpec(
        'virarOffice',
        'all-in-one-pest-control-virar-office-signboard.jpg',
        'All In One Pest Control Virar East Branch shopfront and signboard displaying +91 9031384494 and Vrindavan Complex Sahakar Nagar address',
        'Verified Virar East Branch office shopfront and signboard (Mob: 9031384494).'
      ),
      makeImageSpec(
        'naigaonOffice',
        'all-in-one-pest-control-naigaon-office-signboard.jpg',
        'All In One Pest Control Naigaon East Branch shopfront and signboard displaying +91 9650816145 and Rashmi Star City Commercial Wing address',
        'Verified Naigaon East Branch office shopfront and signboard (Mob: 9650816145).'
      ),
      makeImageSpec(
        'locVasai',
        'gallery-vasai-cooperative-society-dispatch.jpg',
        'All In One Pest Control field specialist arriving at a residential co-operative housing society gate in Vasai',
        'Local field dispatch from our Vasai Branch at Shree Sai Plaza near Vartak College Road.'
      ),
      makeImageSpec(
        'termiteWood',
        'gallery-teak-wardrobe-doorframe-termite-check.jpg',
        'Teak wood doors and built-in wardrobes inspected for termite activity',
        'Protecting wooden frames and wardrobes from concealed termite damage.'
      ),
      makeImageSpec(
        'workCockroachKitchen',
        'gallery-odorless-cockroach-gel-baiting.jpg',
        'Clean Indian modular kitchen treated with discreet cockroach gel drops inside corners',
        'Odorless gel baiting keeps family kitchens undisturbed.'
      ),
      makeImageSpec(
        'workBedbugSteaming',
        'gallery-bed-bug-mattress-seam-inspection.jpg',
        'Bedroom mattress piping and wooden cot frame prepared for bed bug inspection',
        'Detailed mattress seam and headboard inspection for bed bug control.'
      ),
      makeImageSpec(
        'kitchenHygiene',
        'gallery-spotless-modular-kitchen-hygiene.jpg',
        'Clean residential kitchen countertops and sealed cabinets after gel care',
        'Low-odor gel placement keeps daily kitchen cooking undisturbed.'
      ),
      makeImageSpec(
        'commercialFacility',
        'gallery-commercial-pantry-storage-hygiene.jpg',
        'Clean commercial pantry and stainless-steel storage shelving',
        'Commercial AMC monitoring for offices, pantries, and food storage.'
      ),
      makeImageSpec(
        'rodentProofing',
        'gallery-rodent-exclusion-utility-proofing.jpg',
        'Clean storage shelf and floor perimeter with sealed rodent entry gaps',
        'Tamper-resistant rodent baiting paired with structural gap exclusion.'
      ),
      makeImageSpec(
        'mosquitoGarden',
        'gallery-society-garden-mosquito-control.jpg',
        'Residential society garden perimeter treated for mosquito prevention',
        'Society perimeter and drain larvicide care ahead of monsoon.'
      ),
      makeImageSpec(
        'vasaiVirarArea',
        'gallery-vasai-virar-housing-societies.jpg',
        'Residential housing societies across Vasai-Virar serviced by local branches',
        'Routine residential society and perimeter hygiene across Vasai-Virar.'
      ),
    ],
    internalLinks: [
      { label: 'Explore Individual Services', url: '/pest-control-services/' },
      { label: 'Book an Inspection', url: '/contact-us/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.fssai],
    faqs: [
      {
        question: 'Does gel or spot treatment leave visible marks on wooden cabinets?',
        answer:
          'Gel droplets are applied discreetly inside cabinet hinges, under sink corners, and behind appliances—never across open visible countertops.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Visual standards maintained across every branch dispatch.',
    schemaType: 'CollectionPage',
  },
  {
    pageNumber: 12,
    phase: 'Phase 1 – Main Pages',
    title: 'Privacy Policy',
    url: '/privacy-policy/',
    seoTitle: 'Privacy Policy | All In One Pest Control',
    metaDescription:
      'Privacy policy explaining how All In One Pest Control collects, uses, and protects customer phone numbers, addresses, and booking details.',
    primaryKeyword: 'All In One Pest Control privacy policy',
    secondaryKeywords: ['customer data privacy pest control'],
    longTailKeywords: ['how All In One Pest Control handles booking information'],
    h1: 'Privacy Policy',
    leadSummary:
      'How All In One Pest Control handles contact details, property addresses, and inspection requests shared via phone, WhatsApp, email, or website forms.',
    aeoDirectAnswer:
      'All In One Pest Control uses customer contact details solely to schedule pest inspections, confirm technician visits, share invoices or aftercare guidance, and respond to follow-up queries.',
    sections: [
      {
        h2: 'Information We Collect',
        paragraphs: [
          'When you request an inspection or call our branches, we collect your name, phone number, locality/service address, property type, and notes about the pest issue so we can dispatch the right technician.',
        ],
        h3Sections: [
          {
            h3: 'How Your Information Is Used',
            body: 'Your contact details are never sold or rented to third-party telemarketers.',
            bullets: [
              'Confirming appointment times and technician arrival',
              'Preparing service estimates, bills, or AMC schedules',
              'Following up on post-treatment satisfaction or warranty service windows',
            ],
          },
          {
            h3: 'Data Updates & Deletion Requests',
            body: 'To update or delete your contact record, email Pestcontrolallinone@gmail.com with your name and phone number.',
          },
        ],
      },
    ],
    eeatNotes: ['Clear, plain-English privacy terms naming the real business email and branches.'],
    technicalSeoNotes: ['Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/privacy-policy/'],
    images: [
      makeImageSpec(
        'commercialFacility',
        'privacy-policy-all-in-one-pest-control.jpg',
        'Professional office environment representing confidential customer service records',
        'Customer contact details are used strictly for service scheduling and support.'
      ),
    ],
    internalLinks: [
      { label: 'Terms & Conditions', url: '/terms-and-conditions/' },
      { label: 'Disclaimer', url: '/disclaimer/' },
    ],
    externalReferences: [],
    faqs: [
      {
        question: 'Do you share my phone number with third-party lead aggregators?',
        answer: 'No. Your inquiry stays strictly within All In One Pest Control branches.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Effective for all bookings across website, phone, and WhatsApp.',
    schemaType: 'WebPage',
  },
  {
    pageNumber: 13,
    phase: 'Phase 1 – Main Pages',
    title: 'Terms & Conditions',
    url: '/terms-and-conditions/',
    seoTitle: 'Terms & Conditions | All In One Pest Control',
    metaDescription:
      'Service terms covering inspection quotes, preparation responsibilities, safety re-entry windows, scheduling, and follow-up support.',
    primaryKeyword: 'All In One Pest Control terms and conditions',
    secondaryKeywords: ['pest control service terms Maharashtra'],
    longTailKeywords: ['pest control appointment and re-treatment terms'],
    h1: 'Terms & Conditions',
    leadSummary:
      'Clear service expectations covering estimates, customer preparation, safe re-entry, and follow-up visits.',
    aeoDirectAnswer:
      'Service estimates are confirmed prior to treatment based on property size and infestation severity; customers agree to follow pre-visit preparation and post-visit ventilation or sanitation instructions.',
    sections: [
      {
        h2: 'Scheduling, Estimates & Service Scope',
        paragraphs: [
          'Final pricing is confirmed on-site or via detailed property assessment before work begins. Any change in scope—such as discovering concealed termite damage beyond a single room—is discussed and approved by the customer before extra work is performed.',
        ],
        h3Sections: [
          {
            h3: 'Safety & Preparation Responsibilities',
            body: 'For safe and effective results, customers are requested to keep pets, infants, and uncovered food away from treated zones according to the technician’s instructions and adhere to drying/ventilation times.',
          },
          {
            h3: 'Follow-Up & AMC Terms',
            body: 'Where a treatment includes a defined service warranty or AMC schedule, follow-up visits apply to the treated premises and specified pest category, subject to basic structural hygiene (such as repairing active water leaks or sealing open holes).',
          },
        ],
      },
    ],
    eeatNotes: ['Realistic legal terms avoiding misleading lifetime guarantees.'],
    technicalSeoNotes: ['Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/terms-and-conditions/'],
    images: [
      makeImageSpec(
        'termiteWood',
        'terms-conditions-service-standards.jpg',
        'Well-maintained interior woodwork under scheduled inspection care',
        'Transparent scope and customer preparation guidelines.'
      ),
    ],
    internalLinks: [
      { label: 'Privacy Policy', url: '/privacy-policy/' },
      { label: 'Disclaimer', url: '/disclaimer/' },
      { label: 'FAQs', url: '/faqs/' },
    ],
    externalReferences: [],
    faqs: [
      {
        question: 'Can I reschedule an appointment?',
        answer:
          'Yes, simply call or WhatsApp your assigned branch at least a few hours before the scheduled slot to pick a new time.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Applies to residential and commercial bookings.',
    schemaType: 'WebPage',
  },
  {
    pageNumber: 14,
    phase: 'Phase 1 – Main Pages',
    title: 'Disclaimer',
    url: '/disclaimer/',
    seoTitle: 'Disclaimer | All In One Pest Control',
    metaDescription:
      'Important service disclaimer regarding realistic pest management outcomes, structural factors, and informational blog content.',
    primaryKeyword: 'All In One Pest Control disclaimer',
    secondaryKeywords: ['pest control outcome disclaimer'],
    longTailKeywords: ['pest management limitations and preventive hygiene notice'],
    h1: 'Service & Website Information Disclaimer',
    leadSummary:
      'Honest clarity about biological pest behavior, environmental re-entry factors, and educational content on our website.',
    aeoDirectAnswer:
      'Pest control reduces and manages pest populations through targeted treatments and Integrated Pest Management; because neighboring drains, open windows, and deliveries can re-introduce insects or rodents, no treatment can guarantee permanent immunity without ongoing hygiene.',
    sections: [
      {
        h2: 'Realistic Pest Control Expectations',
        paragraphs: [
          'Insects and rodents are living organisms influenced by surrounding municipal drains, neighboring apartments, monsoon dampness, and incoming cartons. While professional treatment significantly reduces active infestations and protects structures, ongoing sanitation and exclusion measures are essential.',
          'All articles, FAQs, and checklists on this website are for general homeowner guidance and do not replace an on-site inspection.',
        ],
      },
    ],
    eeatNotes: ['Explicit compliance with honest, non-exaggerated pest control claims.'],
    technicalSeoNotes: ['Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/disclaimer/'],
    images: [
      makeImageSpec(
        'vasaiVirarArea',
        'service-disclaimer-environmental-factors.jpg',
        'Urban residential setting showing shared building exteriors',
        'Building maintenance and neighbor hygiene influence long-term pest prevention.'
      ),
    ],
    internalLinks: [
      { label: 'Terms & Conditions', url: '/terms-and-conditions/' },
      { label: 'Contact Us', url: '/contact-us/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.whoIpm],
    faqs: [
      {
        question: 'Why do cockroaches or ants sometimes appear briefly after gel treatment?',
        answer:
          'Gel baits work by attracting insects to feed and carry the slow-acting bait back to hiding spots, so brief visible movement during the first few days is normal while the colony declines.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Published for transparent customer guidance.',
    schemaType: 'WebPage',
  },
  {
    pageNumber: 67,
    phase: 'Phase 1 – Main Pages',
    title: 'Our Process',
    url: '/our-process/',
    seoTitle: 'Our 4-Step Pest Control Process | All In One Pest Control',
    metaDescription:
      'Step-by-step Integrated Pest Management process: locality triage, moisture & woodwork inspection, targeted low-odor treatment, and prevention follow-up.',
    primaryKeyword: 'pest control working process Vasai Virar',
    secondaryKeywords: [
      'inspection first pest management workflow',
      'how cockroach gel and termite drilling work',
    ],
    longTailKeywords: [
      'what happens during a home pest inspection in Mumbai Vasai Virar',
    ],
    h1: 'Our 4-Step Inspection & Treatment Working Process',
    leadSummary:
      'Every visit starts with pinpointing nesting cracks, moisture traps, and entry gaps before applying targeted, low-odor solutions.',
    aeoDirectAnswer:
      'All In One Pest Control follows a 4-step Integrated Pest Management process: (1) Locality & Pest Triage, (2) On-Site Inspection, (3) Precision Low-Odor Application, and (4) Post-Service Prevention Checklist & Follow-Up.',
    sections: [
      {
        h2: 'How Each Residential & Commercial Visit Works',
        paragraphs: [
          'Generic chemical fogging rarely solves recurring pest infestations in coastal Maharashtra apartments or commercial shops. Instead, our technicians match the exact formulation, placement tool, and follow-up schedule to what the inspection reveals.',
        ],
        h3Sections: [
          {
            h3: 'Step 1: Locality & Pest Triage',
            body: 'Call your nearest branch or WhatsApp +91 7250384494 with your flat size, locality, and pest activity. We confirm your quote expectations and arrival window upfront.',
          },
          {
            h3: 'Step 2: Moisture, Drain & Woodwork Inspection',
            body: 'Using inspection flashlights, technicians check modular sink traps, refrigerator compressor trays, wooden door frames, mattress piping, and exterior utility gaps.',
          },
          {
            h3: 'Step 3: Precision Low-Odor Treatment',
            body: 'Depending on the species, we apply non-repellent gel baits, concealed drill-fill-seal termiticide barriers, steam/residual bed bug cycles, or tamper-resistant rodent stations.',
          },
          {
            h3: 'Step 4: Prevention Checklist & Scheduled Follow-Up',
            body: 'Before leaving, the technician shares practical sealing tips (such as mesh traps or leak repairs) and confirms any Stage-2 follow-up or AMC schedule.',
          },
        ],
      },
    ],
    eeatNotes: [
      'Documents real IPM workflow without exaggerated promises.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/our-process/',
    ],
    images: [
      makeImageSpec(
        'workTermiteDrilling',
        'our-process-4-step-pest-inspection.jpg',
        'Technician carrying out flashlight inspection of kitchen cabinets during Step 2',
        'Thorough inspection ensures accurate placement and minimal disruption.'
      ),
    ],
    internalLinks: [
      { label: 'Before & After Safety Guidelines', url: '/safety-guidelines/' },
      { label: 'Explore All 18 Services', url: '/pest-control-services/' },
      { label: 'Book an Inspection', url: '/contact-us/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.whoIpm],
    faqs: [
      {
        question: 'How long does a typical 1 BHK or 2 BHK inspection and treatment take?',
        answer:
          'Standard cockroach gel or general pest care usually completes within 30 to 50 minutes, while termite drilling or multi-stage bed bug inspection can take 60 to 120 minutes depending on furniture layout.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Standard workflow across all four branches Open 24/7 (Monday – Sunday).',
    schemaType: 'WebPage',
    howToSteps: [
      {
        name: 'Locality & Pest Triage',
        text: 'Share your flat size, locality, and pest sightings by phone or WhatsApp (+91 7250384494) to receive an upfront scope estimate and confirmed arrival window.',
      },
      {
        name: 'Moisture, Drain & Woodwork Inspection',
        text: 'Technicians inspect modular kitchen hinges, sink traps, refrigerator compressors, wooden door frames, and mattress seams with inspection flashlights.',
      },
      {
        name: 'Precision Low-Odor Application',
        text: 'Match the right protocol—odorless cockroach gel dots, drill-fill-seal termite barriers, thermal/residual bed bug treatment, or tamper-resistant rodent stations.',
      },
      {
        name: 'Prevention Checklist & Follow-Up',
        text: 'Receive specific gap-sealing pointers (drain mesh, plumbing leaks, door sweeps) and confirm any scheduled Stage-2 follow-up or AMC visit.',
      },
    ],
  },
  {
    pageNumber: 68,
    phase: 'Phase 1 – Main Pages',
    title: 'Safety Guidelines',
    url: '/safety-guidelines/',
    seoTitle: 'Before & After Pest Control Safety Guidelines',
    metaDescription:
      'Essential before-and-after pest control safety checklist for homes with children, elders, and pets: kitchen prep, ventilation timing, and cleaning rules.',
    primaryKeyword: 'pest control safety guidelines before after treatment',
    secondaryKeywords: [
      'is pest control safe for kids and pets',
      'when to clean after cockroach gel or spray',
    ],
    longTailKeywords: [
      'how to prepare Indian modular kitchen before pest control visit',
    ],
    h1: 'Before & After Treatment Safety Guidelines',
    leadSummary:
      'Simple preparation and post-visit precautions to keep family members, infants, elders, and pets comfortable while maximizing treatment results.',
    aeoDirectAnswer:
      'For gel bait treatments, simply cover open food and leave gel dots undisturbed; for residual spray or bed bug treatments, keep children and pets away for the advised 2–4 hour drying/ventilation window and wait 48–72 hours before wet-mopping treated skirting corners.',
    sections: [
      {
        h2: 'Before the Technician Arrives',
        paragraphs: [
          'Good preparation keeps your utensils and daily essentials protected and lets technicians reach hidden pest harborages cleanly.',
        ],
        h3Sections: [
          {
            h3: 'Kitchen & Dining Preparation',
            body: 'Cover open cooked food, spice jars, and drinking water vessels. For standard cockroach gel baiting, you do not need to empty closed utensil shelves unless heavy residual spraying is scheduled.',
          },
          {
            h3: 'Bedroom & Mattress Prep (For Bed Bug Visits)',
            body: 'Remove bedsheets, pillow covers, and curtains for high-heat hot-water washing (60°C) or direct sunlight drying while the technician treats wooden bed joints and crevices.',
          },
          {
            h3: 'Children, Senior Citizens & Pets',
            body: 'Inform the technician beforehand if infants, expectant mothers, asthma patients, aquariums, or pets reside in the home so low-odor gel or targeted spot-only protocols are prioritized.',
          },
        ],
      },
      {
        h2: 'After Treatment: Ventilation & Cleaning Rules',
        paragraphs: [
          'Following the right post-service drying and cleaning schedule prevents accidental wipe-off of slow-acting baits and keeps air fresh.',
        ],
        h3Sections: [
          {
            h3: 'Ventilation & Drying Window',
            body: 'Open windows and switch on exhaust fans for the exact duration advised on-site (minimal for gel baits; 2–4 hours for liquid residual or bed bug applications).',
          },
          {
            h3: 'Protect Gel Droplets & Treated Corners',
            body: 'Avoid wiping inside cabinet hinges with wet soap or bleach for 2–3 weeks after gel treatment, and hold off wet-mopping floor skirting corners for 48–72 hours after residual sprays.',
          },
        ],
      },
    ],
    eeatNotes: [
      'Clear CIB&RC-aligned household safety and ventilation guidance.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/safety-guidelines/',
    ],
    images: [
      makeImageSpec(
        'kitchenHygiene',
        'safety-guidelines-clean-family-kitchen.jpg',
        'Clean ventilated modern kitchen safe for family cooking after low-odor gel care',
        'Clear preparation and ventilation keep home kitchens safe for daily cooking.'
      ),
    ],
    internalLinks: [
      { label: 'Our 4-Step Working Process', url: '/our-process/' },
      { label: 'Cockroach Gel Control', url: '/cockroach-pest-control/' },
      { label: 'Bed Bug Treatment', url: '/bed-bug-pest-control/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.cibrc],
    faqs: [
      {
        question: 'Can we cook in the kitchen the same evening after cockroach gel treatment?',
        answer:
          'Yes. Targeted gel baiting places small drops inside cabinet hinges and behind appliances away from cooking flames and open food countertops, so normal cooking can resume promptly after covering/clearing food prep areas.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Technicians explain exact re-entry timing before leaving every premises.',
    schemaType: 'WebPage',
    howToSteps: [
      {
        name: 'Store Open Food & Clear Sink Corners',
        text: 'Cover cooked food, spice jars, drinking water, and utensils, and clear clutter beneath kitchen sinks before arrival.',
      },
      {
        name: 'Keep Children, Elders & Pets Safe During Spraying',
        text: 'For odorless kitchen gel baiting families remain indoors, whereas for liquid bed bug or termite sprays step out of treated rooms for 2–4 hours.',
      },
      {
        name: 'Ventilate Treated Rooms Completely',
        text: 'Open windows and run exhaust fans until all sprayed surfaces are 100% dry before resuming normal room use.',
      },
      {
        name: 'Protect Gel Bait Droplets After Visit',
        text: 'Do not wipe inside cabinet hinges with wet soap or spray household aerosols over placed gel dots so bait transfer works over 7–14 days.',
      },
    ],
  },
  {
    pageNumber: 69,
    phase: 'Phase 1 – Main Pages',
    title: 'Offers',
    url: '/offers/',
    seoTitle: 'Home & Society Pest Control Packages & Offers',
    metaDescription:
      'Transparent seasonal pest control packages, complimentary on-site assessment with booked treatments, combo flat care, and housing society AMC quotes.',
    primaryKeyword: 'pest control offers Vasai Virar Nalasopara',
    secondaryKeywords: [
      'pest control AMC package rates',
      'flat cockroach termite combo inspection quote',
    ],
    longTailKeywords: [
      'genuine pest control service offers without hidden charges Vasai Virar',
    ],
    h1: 'Current Genuine Service Packages & Offers',
    leadSummary:
      'Straightforward seasonal service value—complimentary inspection assessment with confirmed treatment, multi-pest home combos, and society AMC scheduling.',
    aeoDirectAnswer:
      'All In One Pest Control offers transparent value packages with no fake countdown timers: complimentary on-site pest assessment upon treatment booking, combined Cockroach + General Pest flat packages, and custom multi-unit Society & Commercial AMC pricing.',
    sections: [
      {
        h2: 'Transparent Seasonal Value Options',
        paragraphs: [
          'Rather than inflating artificial list prices to advertise unrealistic discounts, we keep everyday quotes clear across 1 RK, 1 BHK, 2 BHK, 3 BHK, and commercial premises.',
        ],
        h3Sections: [
          {
            h3: '1. On-Site Inspection Adjusted Against Treatment Booking',
            body: 'Book a visit in Nalasopara, Vasai, Virar, or Naigaon for kitchen, termite, or bed bug diagnosis and receive full scope clarity before any work starts.',
          },
          {
            h3: '2. Combined Kitchen Gel + Drain & Ant Care',
            body: 'Bundling cockroach gel baiting with bathroom drain-fly and sweet-ant perimeter care in a single visit lowers per-service dispatch overhead.',
          },
          {
            h3: '3. Housing Society & Adjacent-Flat Group Scheduling',
            body: 'When two or more flats in the same wing—or a full co-operative housing society—book together on the same route day, we pass coordinated dispatch savings directly onto the quote.',
          },
          {
            h3: '4. Annual Maintenance Contract (AMC) Quarterly Savings',
            body: 'Restaurants, clinics, offices, and residences opting for 3-visit or 4-visit annual contracts receive locked annual rates plus priority seasonal call-ins.',
          },
        ],
      },
    ],
    eeatNotes: [
      'Zero misleading timers or exaggerated percentage claims; clear quote confirmed upfront.',
    ],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/offers/',
    ],
    images: [
      makeImageSpec(
        'commercialFacility',
        'genuine-amc-and-home-pest-control-offers.jpg',
        'Clean commercial and residential workspace maintained on an annual pest maintenance plan',
        'Transparent flat, combo, and annual AMC scheduling across all four branches.'
      ),
    ],
    internalLinks: [
      { label: 'Annual Maintenance Contracts (AMC)', url: '/annual-maintenance-contract/' },
      { label: 'Book & Request Exact Quote', url: '/contact-us/' },
      { label: 'Safety Guidelines', url: '/safety-guidelines/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS.whoIpm],
    faqs: [
      {
        question: 'How do I check the exact price for my 1 BHK, 2 BHK, or commercial shop?',
        answer:
          'Call or WhatsApp +91 7250384494 (or your nearest Vasai, Virar, or Naigaon branch) with your flat configuration and pest issue to get a clear, no-surprise quote upfront.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Ask for current combo or society scheduling quotes via Call or WhatsApp.',
    schemaType: 'WebPage',
    comparisonTable: {
      caption: 'Residential Single-Visit Care vs. Combined Package vs. Annual Maintenance Contract (AMC)',
      headers: ['Service Option', 'Best Suited For', 'Visits Included', 'Key Advantage'],
      rows: [
        ['Single Targeted Visit', 'Minor kitchen cockroaches or ant trails', '1 Visit (Targeted)', 'Zero odor, fast 30–45 min setup'],
        ['2-Visit Deep Control', 'Bed bugs or heavy German cockroach nests', 'Stage 1 + 14-Day Follow-Up', 'Breaks egg-hatching & nymph cycles'],
        ['Combo Flat Care', 'Multi-pest apartment move-in / monsoon prep', 'Full Home + Drains + Wood Check', 'Saves separate dispatch charges'],
        ['Annual Maintenance (AMC)', 'Housing societies, eateries, offices & godowns', '3 to 12 Scheduled Visits/Year', 'Locked pricing & audit hygiene logs'],
      ],
    },
  },
  {
    pageNumber: 70,
    phase: 'Phase 1 – Main Pages',
    title: 'Cookie Policy',
    url: '/cookie-policy/',
    seoTitle: 'Cookie Policy | All In One Pest Control',
    metaDescription:
      'Learn how All In One Pest Control uses essential browser storage cleanly with zero intrusive third-party ad tracking.',
    primaryKeyword: 'All In One Pest Control cookie policy',
    secondaryKeywords: ['website cookie disclosure Maharashtra'],
    longTailKeywords: ['does All In One Pest Control use tracking cookies'],
    h1: 'Cookie & Browser Storage Policy',
    leadSummary:
      'Transparent disclosure of how our website uses minimal local browser storage for form convenience without selling browsing behavior.',
    aeoDirectAnswer:
      'All In One Pest Control does not run intrusive third-party ad-retargeting networks; minimal browser storage may keep inspection form preferences or feedback submissions responsive in your browser session.',
    sections: [
      {
        h2: 'How We Handle Cookies & Local Browser Storage',
        paragraphs: [
          'Our website is designed as a fast, privacy-respecting informational and inspection-booking site. We do not sell behavioral profiles or run pop-up ad trackers.',
        ],
        h3Sections: [
          {
            h3: 'Essential Session & Functional Storage',
            body: 'Standard browser storage helps preserve your chosen city area or preferred branch when jumping between service pages and the inspection request form.',
          },
          {
            h3: 'Managing Browser Settings',
            body: 'You can clear or block cookies/local storage anytime from Chrome, Safari, Firefox, or Edge privacy settings and still call (+91 7250384494) or WhatsApp any branch normally.',
          },
        ],
      },
    ],
    eeatNotes: ['Clear, plain-English disclosure matching minimal storage usage.'],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/cookie-policy/',
    ],
    images: [
      makeImageSpec(
        'commercialFacility',
        'cookie-policy-privacy-transparency.jpg',
        'All In One Pest Control digital privacy and transparent communication desk',
        'Respectful browser privacy without third-party data resale.'
      ),
    ],
    internalLinks: [
      { label: 'Privacy Policy', url: '/privacy-policy/' },
      { label: 'Refund & Cancellation Policy', url: '/refund-cancellation-policy/' },
      { label: 'Terms & Conditions', url: '/terms-and-conditions/' },
    ],
    externalReferences: [],
    faqs: [
      {
        question: 'Can I book pest control by phone without enabling browser cookies?',
        answer: 'Yes. Call +91 7250384494 (or +91 85418 12412, +91 9031384494, +91 9650816145) directly 24/7.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Applies across website browsing and online inquiry forms.',
    schemaType: 'WebPage',
  },
  {
    pageNumber: 71,
    phase: 'Phase 1 – Main Pages',
    title: 'Refund & Cancellation Policy',
    url: '/refund-cancellation-policy/',
    seoTitle: 'Refund & Cancellation Policy | All In One Pest Control',
    metaDescription:
      'Clear rescheduling, appointment cancellation, advance payment refund, and follow-up re-service policy for All In One Pest Control.',
    primaryKeyword: 'All In One Pest Control refund and cancellation policy',
    secondaryKeywords: ['pest control booking reschedule policy'],
    longTailKeywords: ['pest control appointment cancellation and follow-up support terms'],
    h1: 'Refund, Cancellation & Rescheduling Policy',
    leadSummary:
      'Fair, transparent guidelines on rescheduling slots, cancelling bookings prior to technician dispatch, and addressing post-treatment concerns.',
    aeoDirectAnswer:
      'Appointments can be rescheduled or cancelled free of charge before technician dispatch by calling or WhatsApping your assigned branch; any pre-paid advance for an unstarted visit is refunded within 5–7 business days.',
    sections: [
      {
        h2: 'Cancelling or Rescheduling an Appointment',
        paragraphs: [
          'Plans change—simply inform your assigned branch by phone or WhatsApp (+91 7250384494 for Nalasopara HQ, +91 85418 12412 for Vasai, +91 9031384494 for Virar, +91 9650816145 for Naigaon) at least 3 hours prior to your scheduled visit slot to move or cancel without penalty.',
        ],
        h3Sections: [
          {
            h3: 'Refunds on Advance Bookings',
            body: 'Because most residential single-visit jobs are paid transparently after work is completed on-site, no advance payment is held for standard visits. If an advance deposit was made for a commercial/AMC schedule and cancelled before technician dispatch, the full deposit is refunded within 5–7 working days via original payment mode.',
          },
          {
            h3: 'Post-Treatment Follow-Up Support',
            body: 'If pest activity persists beyond the normal bait/barrier settling period covered by a written warranty/AMC invoice, we prioritize an inspection and targeted touch-up visit rather than leaving customers unsupported. Write to Pestcontrolallinone@gmail.com for direct resolution.',
          },
        ],
      },
    ],
    eeatNotes: ['Direct accountability under Founder Vivek Kumar Jha with email escalation.'],
    technicalSeoNotes: [
      'Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/refund-cancellation-policy/',
    ],
    images: [
      makeImageSpec(
        'kitchenHygiene',
        'refund-cancellation-customer-support.jpg',
        'Clean residential apartment supported by clear booking and follow-up policies',
        'Clear rescheduling and follow-up commitments before and after service.'
      ),
    ],
    internalLinks: [
      { label: 'Terms & Conditions', url: '/terms-and-conditions/' },
      { label: 'Privacy Policy', url: '/privacy-policy/' },
      { label: 'Contact Support', url: '/contact-us/' },
    ],
    externalReferences: [],
    faqs: [
      {
        question: 'Is there a cancellation fee if I inform the branch before the technician starts out?',
        answer: 'No. Rescheduling or cancelling prior to technician dispatch carries zero penalty.',
      },
    ],
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Active support 24/7 across all four local branch numbers.',
    schemaType: 'WebPage',
  },
];
