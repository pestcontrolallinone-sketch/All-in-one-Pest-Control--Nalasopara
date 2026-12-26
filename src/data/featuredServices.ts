import { PageRecord } from '../types/seo';
import { AUTHORITATIVE_EXTERNAL_REFS, makeImageSpec, SITE_IMAGES } from './business';

export interface ServiceTemplateInput {
  pageNumber: number;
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
  whyItHappens: string;
  inspectionFocus: string;
  treatmentApproach: string;
  safetyGuidance: string;
  preparationSteps: string[];
  aftercareSteps: string[];
  recommendedFor: string[];
  imageKey: keyof typeof SITE_IMAGES;
  imageFilename: string;
  imageAlt: string;
  imageCaption: string;
  faqs: { question: string; answer: string }[];
  externalRefKey: keyof typeof AUTHORITATIVE_EXTERNAL_REFS;
  comparisonTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  howToSteps?: {
    name: string;
    text: string;
  }[];
}

export const FEATURED_SERVICE_INPUTS: ServiceTemplateInput[] = [
  {
    pageNumber: 19,
    title: 'Cockroach Pest Control',
    url: '/cockroach-pest-control/',
    seoTitle: 'Cockroach Pest Control Near Me | Odorless Gel Treatment',
    metaDescription:
      'Searching for cockroach pest control near me? Low-odor kitchen gel baiting & drain treatment in Nalasopara, Vasai, Virar, Naigaon, Thane & Mumbai.',
    primaryKeyword: 'Cockroach Pest Control Near Me',
    secondaryKeywords: [
      'odorless cockroach gel treatment Nalasopara',
      'German cockroach kitchen control Mumbai',
      'cockroach pest control services near me',
    ],
    longTailKeywords: ['kitchen cockroach pest control near me without emptying cabinets'],
    h1: 'Cockroach Pest Control Near Me – Kitchen Gel & Drain-Line Care',
    leadSummary:
      'Precision gel baiting and crack-and-crevice treatments for homes and kitchens seeking reliable cockroach pest control near you across Vasai-Virar, Thane, and Mumbai.',
    aeoDirectAnswer:
      'Cockroach pest control near you uses discreet, low-odor gel bait droplets placed near cabinet hinges, appliance motors, and sink corners combined with drain hygiene, allowing kitchens in Nalasopara, Vasai, Virar, Naigaon, Thane, and Mumbai to stay functional with minimal disruption.',
    whyItHappens:
      'Small brown German cockroaches thrive inside warm refrigerator gaskets, microwave vents, and damp modular cabinet hinges, while larger American cockroaches enter through bathroom and kitchen floor drains connected to building shafts.',
    inspectionFocus:
      'Inspecting modular cabinet hinges, refrigerator compressor trays, microwave vents, under-sink plumbing collars, and bathroom floor traps where German and American cockroaches nest.',
    treatmentApproach:
      'Micro-dot gel baiting inside harbourage crevices for occupied kitchens, paired with residual spot treatment in utility drains or heavy commercial infestations where appropriate.',
    safetyGuidance:
      'CIBRC-approved gel droplets are applied strictly inside concealed cabinet hinges and appliance gaps away from food plates, leaving no lingering airborne chemical odor for children, elders, or pets.',
    preparationSteps: [
      'Store open food, spices, and uncovered drinking water in sealed containers.',
      'Wipe away excess cooking grease from stove backsplashes so gel bait remains the primary food attractant.',
      'Clear items immediately beneath the kitchen sink for clear inspection access.',
    ],
    aftercareSteps: [
      'Do not wash away or wipe off gel droplets placed inside cabinet corners and hinges.',
      'Avoid spraying household aerosol cans over treated areas—repellent sprays deter cockroaches from eating the bait.',
      'Fix dripping sink traps and expect gradual colony decline over 7–14 days as baits transfer through harbourages.',
    ],
    recommendedFor: ['1 RK / 1 BHK / 2 BHK / 3 BHK Kitchens', 'Restaurants & Bakeries', 'Office Pantries', 'Clinics'],
    imageKey: 'workCockroachKitchen',
    imageFilename: 'cockroach-gel-pest-control-modular-kitchen.jpg',
    imageAlt: 'Indian pest control technician applying discreet cockroach gel bait along modular kitchen cabinet hinges',
    imageCaption: 'Precision gel placement keeps kitchen cabinets clean without heavy chemical odor.',
    faqs: [
      {
        question: 'Do I have to vacate my home for cockroach gel treatment?',
        answer:
          'No. Standard gel baiting is low-odor and applied in tiny concealed dots, so families normally stay at home during and after the visit.',
      },
      {
        question: 'Why do small brown cockroaches keep returning near my sink?',
        answer:
          'Small German cockroaches thrive in warm damp hinges and travel via corrugated drain pipes or grocery cartons. Combining gel treatment with fixing slow sink drips helps keep them away longer.',
      },
      {
        question: 'How long does one cockroach gel visit take for a 1 BHK or 2 BHK flat?',
        answer:
          'A thorough kitchen, bathroom drain, and utility-area gel inspection and application typically takes 30 to 45 minutes.',
      },
      {
        question: 'What does cockroach gel pest control typically cost in Nalasopara & Mumbai?',
        answer:
          'Typical local market quotes for odorless cockroach gel + drain care start around ₹800–₹1,500 for 1 BHK, ₹900–₹2,200 for 2 BHK, and ₹1,200–₹2,800 for 3 BHK flats depending on infestation level. Final pricing is confirmed upfront after inspection.',
      },
      {
        question: 'Is a follow-up service or written warranty provided for cockroach control?',
        answer:
          'Yes. Eligible service invoices specify the coverage period (commonly 30–60 days for single visits or full-year schedules under quarterly AMC), with targeted follow-up support if active cockroaches persist inside treated kitchen areas.',
      },
      {
        question: 'Can cockroaches return after treatment?',
        answer:
          'They may return if unsealed plumbing entry points, uncovered food scraps, or moisture leaks persist. Preventive housekeeping and drain strainers help reduce recurring activity.',
      },
    ],
    externalRefKey: 'fssai',
    comparisonTable: {
      caption: 'Cockroach Gel Baiting vs. Household Aerosol Spray vs. Commercial Drain Treatment',
      headers: ['Method', 'Best For', 'Kitchen Vacating Needed?', 'Colony Impact'],
      rows: [
        ['Odorless Gel Baiting', 'Modular kitchens, hinges & German cockroaches', 'No — stay inside normally', 'Transfers bait back to hidden nymphs over 7–14 days'],
        ['Residual Drain & Crack Care', 'American cockroaches in bathroom & sink traps', 'Stay clear of wet drains 1–2 hrs', 'Blocks migration from shared building shafts'],
        ['Supermarket Aerosol Spray', 'Instant knockdown of 1–2 visible bugs', 'Strong chemical odor', 'Scatters hidden colonies deeper into wall gaps'],
      ],
    },
    howToSteps: [
      {
        name: 'Inspect Kitchen Harbourages & Drains',
        text: 'Check modular cabinet hinges, microwave vents, refrigerator compressor trays, and under-sink traps to distinguish German vs. American cockroaches.',
      },
      {
        name: 'Place Micro-Dot Gel Baits Concealed Inside Hinges',
        text: 'Apply low-odor gel droplets strictly inside dark hinge plates, drawer sliders, and appliance gaps away from food plates.',
      },
      {
        name: 'Treat Bathroom & Utility Floor Traps',
        text: 'Apply targeted residual spot treatment along floor drains and plumbing collars so drainage migrants cannot enter.',
      },
      {
        name: 'Follow 14-Day Bait Transfer & Moisture Hygiene',
        text: 'Leave gel dots undisturbed, wipe cooking oil residue cleanly, and fix slow sink leaks so colony transfer completes over 7–14 days.',
      },
    ],
  },
  {
    pageNumber: 20,
    title: 'Bed Bug Pest Control',
    url: '/bed-bug-pest-control/',
    seoTitle: 'Bed Bug Pest Control | Thorough Mattress & Frame Treatment',
    metaDescription:
      'Detailed bed bug inspection and multi-stage crack-and-crevice treatment for beds, sofas, and wardrobes in Nalasopara, Vasai, Virar, Naigaon & Mumbai.',
    primaryKeyword: 'bed bug pest control Vasai Virar',
    secondaryKeywords: [
      'bed bug treatment Nalasopara Virar Naigaon',
      'khatmal pest control Mumbai',
      'mattress seam bed bug spray',
    ],
    longTailKeywords: ['two-visit bed bug control treatment for bedrooms and hostels'],
    h1: 'Bed Bug Pest Control – Deep Seam, Frame & Crevice Treatment',
    leadSummary:
      'Methodical inspection and two-stage follow-up treatment targeting adult bed bugs and newly hatched eggs inside bed joints, mattress piping, switchboards, and upholstery.',
    aeoDirectAnswer:
      'Effective bed bug control requires inspecting mattress seams, wooden bed box joints, curtain rods, and wall outlets, applying targeted residual treatment, hot-washing linens, and scheduling a follow-up check 14–21 days later for newly hatched eggs.',
    whyItHappens:
      'Bed bugs (khatmal) travel inside train/bus luggage, hostel bags, visitors’ belongings, or refurbished wooden furniture—hiding within 3–5 feet of beds and sofas where they come out at night.',
    inspectionFocus:
      'Checking mattress stitching, wooden headboard joints, storage-bed corners, sofa cushions, wall cracks, and electrical switchboard plates for live bugs, shed skins, and dark fecal spotting.',
    treatmentApproach:
      'Targeted crack-and-crevice residual application across bed frames, furniture joints, and skirting boards, paired with clear linen heat-laundering guidance and a recommended follow-up inspection window.',
    safetyGuidance:
      'Because bed bug treatment covers mattresses, sofa crevices, and wooden bed joints, keep children, pregnant family members, and pets out of treated bedrooms for 3–4 hours until completely dry and cross-ventilated.',
    preparationSteps: [
      'Strip all bedsheets, pillow covers, and curtains and wash them in hot water (60°C where fabric allows) or sun-dry thoroughly.',
      'Empty under-bed storage boxes and clear clutter around bed legs.',
      'Arrange for family members and pets to stay out of treated bedrooms until surfaces dry completely (3–4 hours).',
    ],
    aftercareSteps: [
      'Ventilate bedrooms thoroughly for at least 3–4 hours before re-entering and sleeping on treated frames.',
      'Wait until mattresses are 100% dry before putting on freshly washed sheets.',
      'Avoid moving infested pillows or luggage to untreated rooms during the 2-week follow-up cycle.',
    ],
    recommendedFor: ['Bedrooms & Guest Rooms', 'PGs & Hostels', 'Hotels & Lodges', 'Upholstered Sofas'],
    imageKey: 'workBedbugSteaming',
    imageFilename: 'bed-bug-inspection-bedroom-mattress-seam.jpg',
    imageAlt: 'Indian pest control technician inspecting bedroom mattress piping seams with flashlight and sprayer',
    imageCaption: 'Detailed seam and headboard joint inspection locates hidden bed bug harbourages.',
    faqs: [
      {
        question: 'Why are two visits often recommended for bed bugs?',
        answer:
          'Bed bug eggs have a protective shell and hatch roughly 7 to 14 days after laying. A scheduled follow-up visit targets nymphs that emerge after the initial treatment.',
      },
      {
        question: 'Can I sleep in the bedroom the same night after bed bug treatment?',
        answer:
          'Yes, once the recommended 3–4 hour drying and cross-ventilation window is complete and fresh laundered sheets are placed on dry mattresses.',
      },
      {
        question: 'How much does 2-visit bed bug treatment cost in Vasai-Virar & Mumbai?',
        answer:
          'Indicative market pricing varies by room count and sofa/storage density—roughly ₹1,200–₹2,500 per bedroom or ₹2,500–₹4,500 for full 1–2 BHK apartments including scheduled follow-up planning. Exact quotes are confirmed before starting.',
      },
      {
        question: 'Do you give a written follow-up window for bed bug treatment?',
        answer:
          'Yes. Where a two-visit bed bug package is booked, the invoice documents the scheduled 14–21 day Stage 2 check and applicable follow-up window (commonly 1–3 months) provided hot-wash prep and drying advice are followed.',
      },
      {
        question: 'Should I throw away my mattress if bed bugs are found?',
        answer:
          'Usually no—unless a mattress is heavily torn inside. Thorough treatment of seams alongside wooden bed box joints and wall switchboards resolves the harbourage without replacing costly furniture.',
      },
    ],
    externalRefKey: 'whoIpm',
    comparisonTable: {
      caption: 'Single Home Spray vs. Professional 2-Visit Bed Bug Treatment',
      headers: ['Factor', 'Single DIY Spray', 'Professional 2-Visit Inspection & Care'],
      rows: [
        ['Target Zones', 'Visible mattress surface only', 'Mattress seams, wooden cot joints, wall cracks & switchboards'],
        ['Egg Hatching Cycle', 'Misses eggs hatching 7–14 days later', 'Scheduled Stage 2 visit covers newly hatched nymphs'],
        ['Linen Protocol', 'Often skipped or uncoordinated', 'Coordinated hot-wash (60°C) & drying sequence'],
      ],
    },
    howToSteps: [
      {
        name: 'Strip Bedding & Hot-Wash Linens',
        text: 'Remove bedsheets, pillow covers, and bedroom curtains for hot-water washing or high-heat drying before the technician arrives.',
      },
      {
        name: 'Inspect Mattress Seams, Wooden Joints & Switchboards',
        text: 'Examine mattress piping, wooden bed box corners, sofa undersides, and wall outlets for live bugs and spotting.',
      },
      {
        name: 'Apply Deep Crack-and-Crevice Treatment',
        text: 'Treat frame joints, skirting boards, and upholstery seams thoroughly while keeping bedrooms clear for 3–4 hours of cross-ventilation.',
      },
      {
        name: 'Complete 14–21 Day Follow-Up Verification',
        text: 'Carry out the scheduled second inspection to intercept any nymphs hatched from dormant eggs.',
      },
    ],
  },
  {
    pageNumber: 21,
    title: 'Termite Control',
    url: '/termite-control/',
    seoTitle: 'Termite Control | Drill-Fill-Seal Wood & Soil Barrier',
    metaDescription:
      'Protect door frames, wardrobes, and floors from termites in Vasai, Virar, Nalasopara, Naigaon & Mumbai. Honest upfront inspection & quote.',
    primaryKeyword: 'termite control Vasai Virar Nalasopara',
    secondaryKeywords: [
      'anti termite treatment Naigaon Mumbai',
      'deemak treatment for wooden wardrobe',
      'drill fill seal termite control',
    ],
    longTailKeywords: ['post-construction termite control for flats in Vasai Virar'],
    h1: 'Termite Control – Structural Wood & Soil Barrier Protection',
    leadSummary:
      'Careful anti-termite treatments that protect wooden door frames, wardrobes, modular kitchens, and ground floors using neat drill-fill-seal barriers.',
    aeoDirectAnswer:
      'Post-construction termite control creates a continuous protective chemical barrier by drilling small discrete holes along floor-wall junctions and wooden frame bases, injecting approved termiticide emulsion, and sealing holes neatly with matching filler.',
    whyItHappens:
      'Coastal monsoon humidity, bathroom wall seepage, and ground soil foundations enable subterranean termites to build hidden mud tubes up masonry walls into teak door frames, false ceilings, and modular wardrobes.',
    inspectionFocus:
      'Moisture and sounding checks on main doors, bathroom door frames, kitchen sink cabinets, built-in wardrobes, false ceilings, and exterior foundation mud tubes.',
    treatmentApproach:
      'Drill-Fill-Seal (DFS) perimeter barrier injection at wall-floor junctions and infested wooden door frames, plus topical wood-preservative application on exposed timber surfaces.',
    safetyGuidance:
      'Fine masonry holes are drilled cleanly at floor skirting grout joints and sealed flush immediately after termiticide injection, keeping living rooms neat and low-odor once ventilated.',
    preparationSteps: [
      'Move furniture 1–2 feet away from skirting walls where drilling is required.',
      'Empty bottom shelves of wardrobes or kitchen cabinets showing mud tubes or hollow wood.',
      'Inform the technician about concealed water pipes or electrical conduits in floors before drilling begins.',
    ],
    aftercareSteps: [
      'Allow injected skirting areas to dry before pushing heavy furniture flush against the wall.',
      'Fix damp bathroom leakage or seepage behind wooden frames, because moisture attracts subterranean termites.',
      'Avoid disturbing newly sealed drill points for 48 hours.',
    ],
    recommendedFor: ['Apartments with Woodwork', 'Ground-Floor Flats & Bungalows', 'New Interior Renovations', 'Offices'],
    imageKey: 'workTermiteDrilling',
    imageFilename: 'termite-control-teak-door-frame-wardrobe-protection.jpg',
    imageAlt: 'Indian pest control technician drilling perimeter barrier along a wooden apartment door frame for termite control',
    imageCaption: 'Protecting expensive door frames and modular woodwork from silent termite damage.',
    faqs: [
      {
        question: 'Will drilling damage my marble or vitrified floor tiles?',
        answer:
          'Technicians use fine masonry bits precisely at tile grout joints along skirting edges and seal each hole neatly with white or matching cement/grout.',
      },
      {
        question: 'What are the earliest signs of termites in a Vasai-Virar flat?',
        answer:
          'Thin mud-colored trails along wall corners, bubbling paint near bathroom doors, hollow-sounding wood when tapped, or discarded translucent wings near lights after rain.',
      },
      {
        question: 'Is localized single-room termite treatment possible or must the whole flat be done?',
        answer:
          'While spot treatment works for isolated frames, full-flat perimeter Drill-Fill-Seal is strongly recommended because termite colonies travel unseen behind shared wall plaster.',
      },
      {
        question: 'What is the typical anti-termite treatment cost per sq. ft. or per flat?',
        answer:
          'Post-construction Drill-Fill-Seal pricing depends on carpet area, woodwork volume, and seepage severity—typically ranging around ₹6–₹15 per sq. ft. (or ₹3,500–₹10,000+ for 1–3 BHK flats). Final quotes are confirmed after a free physical inspection.',
      },
      {
        question: 'Does anti-termite treatment include a written service warranty?',
        answer:
          'Yes. Full-flat post-construction barriers carry a written warranty duration noted on the invoice (typically 1 to 5 years depending on treatment scope), covering remedial spot checks if subterranean mud tubes re-appear without new wall renovations or water leaks.',
      },
    ],
    externalRefKey: 'cibrc',
    comparisonTable: {
      caption: 'Pre-Construction Soil Barrier vs. Post-Construction Drill-Fill-Seal Termite Control',
      headers: ['Feature', 'Pre-Construction Treatment', 'Post-Construction Drill-Fill-Seal'],
      rows: [
        ['Timing', 'During foundation, plinth & floor-bed stages', 'Occupied flats, shops, offices & renovations'],
        ['Barrier Placement', 'Soil perimeter, pits & slab under-bed', 'Discrete tile-grout holes along wall-floor skirting & wood frames'],
        ['Visible Finish', 'Covered completely beneath final flooring', 'Sealed cleanly flush with matching white/colored cement grout'],
        ['Typical Warranty Scope', 'Long-term structural soil barrier (written contract)', '1–5 yr written warranty depending on full-flat scope'],
      ],
    },
    howToSteps: [
      {
        name: 'Conduct Moisture & Timber Sounding Survey',
        text: 'Check bathroom door frames, kitchen sink cabinetry, built-in wardrobes, and floor skirting for mud tubes or hollow-sounding timber.',
      },
      {
        name: 'Drill Discrete Perimeter Grout Holes',
        text: 'Drill fine masonry holes cleanly along wall-floor tile grout lines and wooden frame bases after verifying concealed pipes.',
      },
      {
        name: 'Inject Anti-Termite Barrier & Treat Woodwork',
        text: 'Inject approved termiticide emulsion into skirting holes and apply targeted wood preservation on vulnerable frames.',
      },
      {
        name: 'Seal Holes Flush & Address Dampness',
        text: 'Seal drilled points cleanly with matching filler and fix bathroom wall seepage to deny subterranean termites moisture.',
      },
    ],
  },
];

export function buildServicePageRecord(item: ServiceTemplateInput): PageRecord {
  return {
    pageNumber: item.pageNumber,
    phase: 'Phase 3 – Service Pages',
    title: item.title,
    url: item.url,
    seoTitle: item.seoTitle,
    metaDescription: item.metaDescription,
    primaryKeyword: item.primaryKeyword,
    secondaryKeywords: item.secondaryKeywords,
    longTailKeywords: item.longTailKeywords,
    h1: item.h1,
    leadSummary: item.leadSummary,
    aeoDirectAnswer: item.aeoDirectAnswer,
    sections: [
      {
        h2: `Why Proper Checking Matters Before ${item.title}`,
        paragraphs: [item.whyItHappens, item.safetyGuidance],
      },
      {
        h2: `How Our ${item.title} Process Works`,
        paragraphs: [item.inspectionFocus, item.treatmentApproach],
        h3Sections: [
          {
            h3: 'Before Your Visit (Preparation Checklist)',
            body: 'Simple preparation helps our technician treat thoroughly and keeps your household comfortable:',
            bullets: item.preparationSteps,
          },
          {
            h3: 'After Treatment (Care & Prevention)',
            body: 'Follow these practical post-service guidelines to maximize longevity:',
            bullets: item.aftercareSteps,
          },
        ],
      },
      {
        h2: 'Recommended Property Types',
        paragraphs: [
          `Ideal for: ${item.recommendedFor.join(', ')}. Every service begins with a clear walkthrough and transparent quote before treatment starts.`,
        ],
      },
    ],
    eeatNotes: [
      'Follows Integrated Pest Management (IPM) principles: inspection first, targeted low-odor application, and realistic follow-up guidance.',
      'Zero false lifetime elimination claims or unverified chemical certifications.',
    ],
    technicalSeoNotes: [
      `Canonical URL: https://allinonepestcontrolnallasopara.in${item.url}`,
      'Schema: Service + FAQPage + BreadcrumbList',
    ],
    images: [makeImageSpec(item.imageKey, item.imageFilename, item.imageAlt, item.imageCaption)],
    internalLinks: [
      { label: 'View All 36 Services', url: '/pest-control-services/' },
      { label: 'How Our Process Works', url: '/our-process/' },
      { label: 'Safety Guidelines', url: '/safety-guidelines/' },
      { label: 'Book This Service', url: '/contact-us/' },
    ],
    externalReferences: [AUTHORITATIVE_EXTERNAL_REFS[item.externalRefKey]],
    faqs: item.faqs,
    primaryBranchId: 'nalasopara',
    availabilityNote: 'Available for residential & commercial booking across all 4 branches.',
    schemaType: 'Service',
    serviceMeta: {
      serviceName: item.title,
      inspectionFocus: item.inspectionFocus,
      treatmentApproach: item.treatmentApproach,
      preparationSteps: item.preparationSteps,
      aftercareSteps: item.aftercareSteps,
      recommendedFor: item.recommendedFor,
    },
    ...(item.comparisonTable ? { comparisonTable: item.comparisonTable } : {}),
    ...(item.howToSteps ? { howToSteps: item.howToSteps } : {}),
  };
}

export const FEATURED_SERVICE_PAGES: PageRecord[] =
  FEATURED_SERVICE_INPUTS.map(buildServicePageRecord);
