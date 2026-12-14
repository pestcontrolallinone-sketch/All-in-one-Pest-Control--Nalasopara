import { PageRecord } from '../types/seo';
import { AUTHORITATIVE_EXTERNAL_REFS, makeImageSpec, SITE_IMAGES } from './business';

interface ServiceTemplateInput {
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

const SERVICE_INPUTS: ServiceTemplateInput[] = [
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
      'Gel droplets are applied inside concealed cabinet hinges and appliance gaps away from food plates, leaving no lingering airborne chemical odor for children, elders, or pets.',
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
    seoTitle: 'Termite Control | Drill-Fill-Seal Wood & Soil Barrier Treatment',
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
    ],
    externalRefKey: 'cibrc',
    comparisonTable: {
      caption: 'Pre-Construction Soil Barrier vs. Post-Construction Drill-Fill-Seal Termite Control',
      headers: ['Feature', 'Pre-Construction Treatment', 'Post-Construction Drill-Fill-Seal'],
      rows: [
        ['Timing', 'During foundation, plinth & floor-bed stages', 'Occupied flats, shops, offices & renovations'],
        ['Barrier Placement', 'Soil perimeter, pits & slab under-bed', 'Discrete tile-grout holes along wall-floor skirting & wood frames'],
        ['Visible Finish', 'Covered completely beneath final flooring', 'Sealed cleanly flush with matching white/colored cement grout'],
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
  {
    pageNumber: 22,
    title: 'Rat & Rodent Control',
    url: '/rat-rodent-control/',
    seoTitle: 'Rat & Rodent Control | Baiting, Trapping & Entry Proofing',
    metaDescription:
      'Safe rat and mouse control for homes, housing societies, shops, and warehouses across Vasai, Nalasopara, Virar, Naigaon & Mumbai.',
    primaryKeyword: 'rat and rodent control Vasai Virar',
    secondaryKeywords: [
      'mouse control service Nalasopara Naigaon',
      'housing society rodent baiting',
      'warehouse rat control Mumbai',
    ],
    longTailKeywords: ['rodent entry proofing and tamper resistant baiting Vasai Virar'],
    h1: 'Rat & Rodent Control – Trapping, Bait Stations & Exclusion Advice',
    leadSummary:
      'Structured rodent management combining mechanical snap/glue monitoring, tamper-resistant bait stations, and practical entry-gap sealing guidance for homes and commercial sites.',
    aeoDirectAnswer:
      'Rodent control pairs strategic trapping or tamper-resistant bait stations along active wall runways with physical exclusion—such as sealing AC pipe openings, under-door gaps, and damaged drain meshes.',
    whyItHappens:
      'Rats and mice follow vertical exterior plumbing shafts, unsealed AC copper pipe sleeves, broken floor drain jalis, and ground-floor shop shutter gaps looking for shelter and spilled dry grains.',
    inspectionFocus:
      'Tracing grease rub marks, droppings, gnawed cables, false-ceiling gaps, AC copper-pipe sleeves, and external compound drains.',
    treatmentApproach:
      'Indoors, non-toxic traps or glue/mechanical capture boards are preferred so rodents do not die inside concealed false ceilings. Outdoors and in society perimeters, lockable bait stations reduce burrowing.',
    safetyGuidance:
      'Lockable tamper-resistant outdoor stations keep bait blocks inaccessible to stray pets or children, while indoor rooms rely on non-toxic physical trapping and steel-mesh entry exclusion.',
    preparationSteps: [
      'Store grains, pet food, and kitchen waste in heavy lidded bins overnight.',
      'Clear cardboard clutter from balconies, utility lofts, and storerooms.',
      'Point out suspected ceiling or pipe entry holes during the initial walkthrough.',
    ],
    aftercareSteps: [
      'Seal identified gaps around gas pipes, AC conduits, and drain covers with steel mesh or cement mortar.',
      'Check indoor traps daily and notify the technician if activity shifts.',
      'Maintain closed garbage bins in society basements and shop shutters.',
    ],
    recommendedFor: ['Ground-Floor Homes', 'Housing Society Compounds', 'Restaurants & Kirana Stores', 'Warehouses'],
    imageKey: 'rodentProofing',
    imageFilename: 'rodent-control-tamper-resistant-station-drain-seal.jpg',
    imageAlt: 'Pest control technician placing a tamper-resistant rodent monitoring station beside tiled wall utility pipes',
    imageCaption: 'Lockable monitoring stations and sealed drain/pipe gaps stop indoor rodent entry.',
    faqs: [
      {
        question: 'Why do you avoid loose poison indoors inside false ceilings?',
        answer:
          'Loose baits indoors can cause rodents to die inside inaccessible ceilings or AC ducts, creating strong odor issues. We rely on indoor trapping and outdoor tamper-resistant perimeter stations.',
      },
      {
        question: 'How do rats get into upper-floor flats in Nalasopara or Virar?',
        answer:
          'Rats climb vertical exterior drainage pipes and enter through open balcony utility grilles, kitchen exhaust gaps, or unsealed AC pipe holes.',
      },
      {
        question: 'Do you provide monthly rodent monitoring for warehouses and restaurants?',
        answer:
          'Yes. Commercial sites and housing society compounds can opt for scheduled rodent bait-station checks under our Commercial AMC.',
      },
    ],
    externalRefKey: 'fssai',
    comparisonTable: {
      caption: 'Indoor Non-Toxic Trapping vs. Outdoor Perimeter Rodent Baiting',
      headers: ['Zone', 'Recommended Method', 'Primary Reason'],
      rows: [
        ['Inside Flats, False Ceilings & Offices', 'Mechanical traps / capture boards + mesh proofing', 'Prevents rodents dying inside concealed ceilings or AC ducts'],
        ['Society Compounds & Warehouse Perimeters', 'Lockable tamper-resistant bait stations', 'Protects pets & children while reducing exterior burrows'],
        ['Pipe Sleeves & Shutter Bottoms', 'Steel wire-mesh & mortar exclusion', 'Blocks repeat climb-in entry from shared risers and drains'],
      ],
    },
    howToSteps: [
      {
        name: 'Trace Runways, Droppings & Entry Sleeves',
        text: 'Identify gnaw points along false ceilings, AC copper-pipe sleeves, balcony floor drains, and shop shutters.',
      },
      {
        name: 'Deploy Indoor Non-Toxic Traps & Exterior Lockable Stations',
        text: 'Place mechanical monitoring indoors and tamper-resistant perimeter stations outdoors along compound burrows.',
      },
      {
        name: 'Seal Structural Entry Gaps',
        text: 'Close uncovered exhaust gaps, drain covers, and AC pipe sleeves with wire mesh or cement mortar for lasting exclusion.',
      },
    ],
  },
  {
    pageNumber: 23,
    title: 'Mosquito Control',
    url: '/mosquito-control/',
    seoTitle: 'Mosquito Control | Fogging, Larvicide & Perimeter Spray',
    metaDescription:
      'Residential society, bungalow, and garden mosquito control across Virar, Vasai, Nalasopara, Naigaon, Palghar & Mumbai. Pre-monsoon and seasonal schedules.',
    primaryKeyword: 'mosquito control service Vasai Virar',
    secondaryKeywords: [
      'society mosquito fogging Nalasopara Virar',
      'indoor mosquito wall spray Naigaon',
      'monsoon mosquito control Mumbai',
    ],
    longTailKeywords: ['housing society thermal fogging and larvicide service Vasai Virar'],
    h1: 'Mosquito Control – Breeding-Site Reduction & Perimeter Protection',
    leadSummary:
      'Targeted anti-larval checks, indoor resting-wall treatments, and outdoor garden/society perimeter fogging designed for coastal monsoon conditions.',
    aeoDirectAnswer:
      'Effective mosquito control combines eliminating standing water in flower trays, terrace tanks, and drains with larvicide treatment and scheduled outdoor fogging or indoor wall-resting sprays.',
    whyItHappens:
      'Warm coastal humidity and monsoon water pooling in planter trays, clogged terrace gutters, AC buckets, and garden shrubbery allow mosquito larvae to hatch in under a week.',
    inspectionFocus:
      'Checking balcony planter saucers, AC drain buckets, rooftop water-tank covers, basement sumps, and shaded garden shrubbery where adult mosquitoes rest during daylight.',
    treatmentApproach:
      'Indoor residual resting-surface spray behind curtains/furniture for homes, paired with society drainage larvicide and scheduled outdoor misting/fogging where permitted.',
    safetyGuidance:
      'Residents with asthma or pets should keep windows closed during outdoor society fogging for 30 minutes and wait for indoor resting-wall sprays to dry completely before touching curtains.',
    preparationSteps: [
      'Empty stagnant water from flower-pot trays, unused tyres, and cooler pans.',
      'Close windows during outdoor society fogging if occupants have respiratory sensitivity.',
      'Cover pet bowls and aquariums before any indoor residual wall spray.',
    ],
    aftercareSteps: [
      'Keep window mosquito screens repaired and shut before dusk.',
      'Inspect terrace gutters and planter plates weekly during monsoon months.',
      'Coordinate society-wide treatment schedules so neighboring drains do not re-seed breeding.',
    ],
    recommendedFor: ['Co-operative Housing Societies', 'Bungalows & Gardens', 'Schools & Hostels', 'Ground-Floor Flats'],
    imageKey: 'locVirarEast',
    imageFilename: 'mosquito-control-vasai-virar-housing-society-garden.jpg',
    imageAlt: 'Indian pest control technician spraying mosquito perimeter drains and hedges at a housing society',
    imageCaption: 'Trimmed society greenery, larvicide checks, and window screens cut evening mosquito bites.',
    faqs: [
      {
        question: 'Is outdoor fogging alone enough to stop mosquitoes?',
        answer:
          'Fogging knocks down flying adult mosquitoes temporarily, but long-term relief requires treating stagnant drain water (larvae) and trimming dense shaded bushes.',
      },
      {
        question: 'Can individual flats book mosquito control even if the whole society is not participating?',
        answer:
          'Yes. For single flats, we apply indoor residual resting-surface treatment behind curtains and dark corners plus balcony drainage checks.',
      },
      {
        question: 'When is the best time to start society mosquito scheduling?',
        answer:
          'Starting anti-larval checks in late May right before monsoon rains prevents large early-June breeding surges.',
      },
    ],
    externalRefKey: 'whoIpm',
    comparisonTable: {
      caption: 'Source Larvicide vs. Outdoor Fogging vs. Indoor Resting-Surface Spray',
      headers: ['Measure', 'Targets', 'Best Applied In'],
      rows: [
        ['Drain & Sump Larvicide', 'Mosquito eggs & larvae in standing water', 'Society drains, basement pits & clogged terrace gutters'],
        ['Outdoor Thermal / Cold Fogging', 'Flying adult mosquitoes at dusk', 'Society gardens, stilt parking & perimeter shrubs'],
        ['Indoor Resting-Wall Treatment', 'Daytime resting adults inside flats', 'Behind curtains, under beds & balcony walls'],
      ],
    },
  },
  {
    pageNumber: 24,
    title: 'Ant Control',
    url: '/ant-control/',
    seoTitle: 'Ant Control Service | Sweet & Red Ant Colony Management',
    metaDescription:
      'Targeted ant gel and perimeter barrier treatment for black, red, and carpenter ants in homes and bakeries across Vasai, Virar, Nalasopara, Naigaon & Mumbai.',
    primaryKeyword: 'ant control service Vasai Virar',
    secondaryKeywords: ['red ant treatment kitchen Nalasopara', 'ant gel baiting Virar Naigaon'],
    longTailKeywords: ['how to stop red ants entering kitchen countertops in Mumbai flats'],
    h1: 'Ant Control – Colony Baiting & Window-Track Barriers',
    leadSummary:
      'Species-matched gel baiting and crevice barriers targeting sugar ants, biting red ants, and pavement ants without messy countertop sprays.',
    aeoDirectAnswer:
      'Ant control uses slow-acting ant bait gels placed along foraging trails so worker ants carry the bait back to the hidden queen, paired with crack sealing around window tracks and tile grouting.',
    whyItHappens:
      'Ants nest silently inside hollow window frames, loose marble backsplash grout, and balcony planter soil, sending worker trails indoors whenever sugar, cooking oil, or moisture is detected.',
    inspectionFocus:
      'Tracing ant trails back to balcony wall cracks, window-frame tracks, kitchen marble joints, bathroom grout gaps, and potted indoor plants.',
    treatmentApproach:
      'Non-repellent ant gel application along active trails combined with targeted exterior perimeter barrier treatment around window ledges and balconies.',
    safetyGuidance:
      'Non-repellent gel bait dots are applied discreetly along wall-counter junctions and window corners, keeping food-prep surfaces clean and family-safe.',
    preparationSteps: [
      'Do not spray instant household insecticides directly on ant trails right before our visit—this scatters colonies into new walls.',
      'Store sugar jars, honey, and biscuits in airtight containers.',
    ],
    aftercareSteps: [
      'Leave bait droplets undisturbed for 5–7 days so worker ants finish feeding the nest.',
      'Seal visible tile grout gaps and window-sill cracks once trail activity stops.',
    ],
    recommendedFor: ['Home Kitchens & Balconies', 'Sweet Shops & Bakeries', 'Ground-Floor Apartments'],
    imageKey: 'locNalasoparaEast',
    imageFilename: 'ant-control-clean-window-track-bathroom-counter.jpg',
    imageAlt: 'Pest control technician applying non-repellent ant gel along indoor cabinet and wall joints',
    imageCaption: 'Colony baiting stops recurring trails along marble edges and sliding window tracks.',
    faqs: [
      {
        question: 'Why do ants come back in a different spot after I mop with disinfectant?',
        answer:
          'Mopping removes surface scent trails temporarily, but the hidden nest inside wall voids continues sending out workers until the colony itself is baited.',
      },
      {
        question: 'Are biting red ants treated differently from small black sugar ants?',
        answer:
          'Yes. Different ant species prefer sugar-based versus protein/oil-based baits, so our technician matches the bait formulation to the species active in your home.',
      },
      {
        question: 'How soon do ant trails disappear after gel baiting?',
        answer:
          'You may briefly see workers feeding on the bait droplets for 24–48 hours, followed by sharp colony reduction within 5–7 days.',
      },
    ],
    externalRefKey: 'whoIpm',
  },
  {
    pageNumber: 25,
    title: 'Lizard Control',
    url: '/lizard-control/',
    seoTitle: 'Lizard Control | Safe Indoor Deterrent & Insect-Source Reduction',
    metaDescription:
      'Practical residential lizard control and entry deterrence across Vasai, Nalasopara, Virar, Naigaon & Mumbai. Targets insect food sources and wall gaps.',
    primaryKeyword: 'lizard control service Vasai Virar',
    secondaryKeywords: ['wall lizard deterrent Nalasopara Virar', 'house lizard pest control Naigaon'],
    longTailKeywords: ['how to keep wall lizards out of home kitchens and bedrooms'],
    h1: 'Lizard Control – Humane Deterrence & Insect-Source Reduction',
    leadSummary:
      'Non-lethal deterrent barriers and insect-prey control around balcony lights, exhaust vents, and ceiling coves to reduce indoor wall lizard sightings.',
    aeoDirectAnswer:
      'Effective lizard control lowers indoor lizard activity by combining safe botanical/residual repellent barriers at entry points with insect control around bright lights—removing both entry routes and food sources.',
    whyItHappens:
      'Wall lizards enter apartments through torn window mesh, exhaust fan shutters, and main-door bottom gaps because bright white LED lights attract moths, midges, and ants indoors.',
    inspectionFocus:
      'Checking window mesh gaps, exhaust-fan shutters, balcony doors, AC drain pipe openings, and bright LED porch lights that attract small moths and flies.',
    treatmentApproach:
      'Targeted repellent misting behind wall frames, tube lights, and ceiling corners alongside general flying-insect reduction and physical mesh-sealing advice.',
    safetyGuidance:
      'Prioritizes non-lethal repellent barriers and physical entry-gap sealing rather than spreading toxic poisons across living room walls.',
    preparationSteps: [
      'Cover exposed kitchen plates and drinking water.',
      'Keep balcony lights switched off when windows are open at dusk.',
    ],
    aftercareSteps: [
      'Repair torn window mosquito nets and add brush strips under main entrance doors.',
      'Maintain regular insect control so lizards have no food supply indoors.',
    ],
    recommendedFor: ['Apartments Near Trees', 'Bungalows & Row Houses', 'Ground-Floor Shops'],
    imageKey: 'workWallDisinfection',
    imageFilename: 'lizard-control-ceiling-cove-window-mesh-seal.jpg',
    imageAlt: 'Indian pest control technician treating balcony wall lights and window mesh corners for lizard deterrence',
    imageCaption: 'Sealed window mesh frames and insect-free lighting coves deter indoor wall lizards.',
    faqs: [
      {
        question: 'Is lizard control safe and non-toxic for families?',
        answer:
          'Our approach prioritizes botanical/repellent deterrence and physical gap exclusion rather than harsh poisons inside living rooms.',
      },
      {
        question: 'Why do lizards keep coming back near my kitchen exhaust fan?',
        answer:
          'Exhaust vents without back-draft louvers stay open even when switched off, giving lizards both warmth and easy evening entry.',
      },
      {
        question: 'Does general insect control also reduce lizards?',
        answer:
          'Yes. Reducing small flies, ants, and moths cuts off the food supply that keeps lizards living indoors.',
      },
    ],
    externalRefKey: 'whoIpm',
  },
  {
    pageNumber: 26,
    title: 'Spider Control',
    url: '/spider-control/',
    seoTitle: 'Spider Control Service | Web Removal & Perimeter Treatment',
    metaDescription:
      'Ceiling cobweb removal and exterior perimeter spider control for flats, duplexes, offices, and godowns in Vasai, Virar, Nalasopara, Naigaon & Mumbai.',
    primaryKeyword: 'spider control service Vasai Virar',
    secondaryKeywords: ['cobweb cleaning pest control Nalasopara', 'warehouse spider treatment Vasai East'],
    longTailKeywords: ['high ceiling cobweb removal and spider barrier spray'],
    h1: 'Spider Control – De-Webbing & Entry Barrier Treatment',
    leadSummary:
      'Thorough web removal across high ceilings, storerooms, and exterior corridors paired with perimeter treatment that reduces incoming insects.',
    aeoDirectAnswer:
      'Spider control removes existing webs and egg sacs from ceiling corners, window grilles, and storerooms, then applies a residual barrier to eaves and window frames to curb web rebuilding.',
    whyItHappens:
      'High false-ceiling coves, quiet lofts, and bright balcony bulbs attract gnats and night-flying insects, giving spiders quiet anchors to spin recurring webs.',
    inspectionFocus:
      'Checking loft corners, staircase landings, balcony railings, window grilles, and industrial warehouse rafters.',
    treatmentApproach:
      'Mechanical de-webbing of corners and egg sacs followed by targeted crack-and-eave application around exterior light fixtures and vents.',
    safetyGuidance:
      'Delicate electronics and beds below ceiling coves are covered during mechanical de-webbing before localized perimeter corner misting.',
    preparationSteps: [
      'Cover electronics or delicate upholstery below high ceiling areas before de-webbing.',
      'Provide access to loft doors and utility balconies.',
    ],
    aftercareSteps: [
      'Switch exterior veranda lights to warm-spectrum bulbs that attract fewer night insects.',
      'Dust quiet storage corners monthly.',
    ],
    recommendedFor: ['Duplex Flats & Villas', 'Society Staircases', 'Warehouses & Workshops'],
    imageKey: 'lizardSpiderWall',
    imageFilename: 'spider-control-clean-ceiling-cove-living-room.jpg',
    imageAlt: 'Indian pest technician applying perimeter wall and ceiling corner treatment against spiders and cobwebs',
    imageCaption: 'Mechanical de-webbing and lighting-zone control prevent recurring ceiling cobwebs.',
    faqs: [
      {
        question: 'Why do spiders return quickly on balconies?',
        answer:
          'Bright white balcony bulbs draw gnats and moths at night, which attracts spiders. Reducing insect prey and treating window corners breaks the cycle.',
      },
      {
        question: 'Do you remove old cobwebs and egg sacs or only spray?',
        answer:
          'We mechanically brush down existing webs and egg sacs first so residual perimeter barriers actually protect clean corners.',
      },
      {
        question: 'Can spider control be combined with General Pest Control?',
        answer:
          'Yes. Routine spider de-webbing and perimeter care is included alongside cockroach and ant control in our General Pest Control package.',
      },
    ],
    externalRefKey: 'whoIpm',
  },
  {
    pageNumber: 27,
    title: 'Fly Control',
    url: '/fly-control/',
    seoTitle: 'Fly Control Service | Housefly & Fruit Fly Management',
    metaDescription:
      'Hygienic housefly, drain fly, and fruit fly control for kitchens, restaurants, clinics, and societies in Vasai, Virar, Nalasopara, Naigaon & Mumbai.',
    primaryKeyword: 'fly control service Vasai Virar',
    secondaryKeywords: ['drain fly treatment bathroom kitchen', 'restaurant housefly pest control Mumbai'],
    longTailKeywords: ['how to get rid of small drain flies in bathroom and kitchen sinks'],
    h1: 'Fly Control – Drain Breeding Elimination & Kitchen Hygiene',
    leadSummary:
      'Targeted management for houseflies, fruit flies, and tiny bathroom drain flies across residential kitchens, restaurants, sweet shops, and society garbage bays.',
    aeoDirectAnswer:
      'Successful fly control targets the exact breeding source—biofilm inside floor drains for drain flies, fermenting produce for fruit flies, and outdoor waste bins for houseflies—rather than relying on aerosol sprays alone.',
    whyItHappens:
      'Soap scum and organic kitchen residue inside floor traps create damp sludge where moth-like drain flies lay eggs, while ripe produce and open garbage bins attract houseflies and fruit flies.',
    inspectionFocus:
      'Inspecting floor-trap organic buildup, sink overflow pipes, bar/pantry crevices, waste disposal bins, and entry air curtains or door gaps.',
    treatmentApproach:
      'Drain bio-clean / larvicidal care for drain flies, targeted baiting and resting-surface spot treatment for houseflies, and sanitation/UV fly-catcher placement advice for food businesses.',
    safetyGuidance:
      'Food-prep countertops remain untouched by sprays; treatments focus inside drain traps, refuse areas, and non-food resting zones.',
    preparationSteps: [
      'Clear decaying fruit, wet mop heads, and open garbage bags before service.',
      'Ensure floor traps are accessible for treatment.',
    ],
    aftercareSteps: [
      'Scrub kitchen and bathroom floor traps weekly to remove organic sludge.',
      'Keep commercial garbage bins tightly lidded and emptied daily.',
    ],
    recommendedFor: ['Restaurants & Cafes', 'Sweet Marts & Bakeries', 'Residential Bathrooms & Kitchens', 'Clinics'],
    imageKey: 'locMumbai',
    imageFilename: 'fly-control-sanitized-kitchen-sink-drain.jpg',
    imageAlt: 'Pest control technician applying targeted spray along window mesh and ceiling edges for fly control',
    imageCaption: 'Clean sink traps, sealed produce, and drain care eliminate indoor fly breeding.',
    faqs: [
      {
        question: 'What are the tiny moth-like flies around my bathroom tiles?',
        answer:
          'Those are drain flies (moth flies) breeding inside damp soap and hair biofilm in floor drains. Cleaning the trap interior alongside targeted drain treatment resolves them.',
      },
      {
        question: 'Do boiling water or bleach pours solve drain flies permanently?',
        answer:
          'Boiling water rarely clears sticky organic sludge clinging to the underside of drain rims. Physical brushing combined with drain larvicidal treatment works far better.',
      },
      {
        question: 'Can you advise on UV fly-catcher placement for restaurants?',
        answer:
          'Yes. During commercial inspections, our team checks door air-curtain alignment and suggests low-visibility UV trap placement away from open dining plates.',
      },
    ],
    externalRefKey: 'fssai',
  },
  {
    pageNumber: 28,
    title: 'General Pest Control',
    url: '/general-pest-control/',
    seoTitle: 'General Pest Control | Complete Home Hygiene Package',
    metaDescription:
      'Combined general pest control covering cockroaches, ants, spiders, and silverfish for 1 RK, 1 BHK, 2 BHK & 3 BHK homes in Vasai, Nalasopara, Virar & Naigaon.',
    primaryKeyword: 'general pest control service Vasai Virar',
    secondaryKeywords: ['1 BHK 2 BHK home pest control package', 'quarterly home pest control Nalasopara'],
    longTailKeywords: ['complete flat pest control before shifting into new home'],
    h1: 'General Pest Control – All-Round Apartment & Home Protection',
    leadSummary:
      'Comprehensive preventive care targeting common household crawling insects—cockroaches, ants, spiders, and silverfish—ideal for quarterly upkeep or move-in flat preparation.',
    aeoDirectAnswer:
      'General Pest Control combines kitchen cockroach gel baiting, bathroom drain hygiene, ant trail control, and skirting/loft barrier treatment in one convenient visit for apartments and independent homes.',
    whyItHappens:
      'Everyday urban apartments accumulate hidden insects across interconnected shafts, damp bathroom grout, cardboard boxes, and kitchen cabinet hinges—especially across seasonal transitions.',
    inspectionFocus:
      'Full-flat walkthrough covering kitchen cabinets, utility balconies, bathroom floor traps, shoe racks, and bedroom skirting edges.',
    treatmentApproach:
      'Low-odor gel inside kitchen cabinetry paired with targeted crack-and-crevice sprays in bathrooms, drains, and balcony corners.',
    safetyGuidance:
      'Tailored for occupied family flats: odorless gel in the kitchen plus controlled skirting/drain application with simple 1–2 hour drying guidance.',
    preparationSteps: [
      'Cover cooked food, open spice jars, and toothbrushes in bathrooms.',
      'Clear floor corners in utility balconies and under sinks.',
    ],
    aftercareSteps: [
      'Avoid wet-mopping right along treated skirting walls for 24–48 hours.',
      'Keep kitchen sink dry overnight and cover floor traps with fine strainers.',
    ],
    recommendedFor: ['Pre-Move-In Empty Flats', 'Occupied Family Apartments', 'Rental Turnovers', 'Quarterly Care'],
    imageKey: 'brandCockroachKitchen',
    imageFilename: 'general-pest-control-apartment-walkthrough.jpg',
    imageAlt: 'Indian pest control technician treating an occupied home kitchen during general pest control',
    imageCaption: 'Room-by-room inspection keeps common crawling pests under control year-round.',
    faqs: [
      {
        question: 'Should I book General Pest Control before shifting furniture into a new flat?',
        answer:
          'Yes—an empty flat before deep cleaning and furniture placement is the easiest time to inspect and treat every skirting corner and cabinet hinge.',
      },
      {
        question: 'Which pests are covered in General Pest Control?',
        answer:
          'It covers cockroaches, common ants, spiders, and silverfish. Termites, bed bugs, and heavy rodent infestations use specialized dedicated treatments.',
      },
      {
        question: 'How often should an apartment book General Pest Control?',
        answer:
          'Quarterly or every 4–6 months keeps shared plumbing shafts and incoming parcel pests from building up.',
      },
    ],
    externalRefKey: 'whoIpm',
    comparisonTable: {
      caption: 'General Pest Control vs. Specialized Pest Treatments',
      headers: ['Treatment Type', 'Pests Covered', 'Ideal Frequency'],
      rows: [
        ['General Pest Control (GPC)', 'Cockroaches, ants, spiders & silverfish', 'Every 4–6 months or before move-in'],
        ['Dedicated Termite Control', 'Subterranean termites (deemak) in wood & walls', 'Immediate at first sign or renovation'],
        ['Dedicated Bed Bug Control', 'Adult bed bugs & eggs in beds/sofas', '2-visit cycle (14–21 days apart)'],
      ],
    },
  },
  {
    pageNumber: 29,
    title: 'Commercial Pest Control',
    url: '/commercial-pest-control/',
    seoTitle: 'Commercial Pest Control | Offices, Restaurants & Shops – Mumbai',
    metaDescription:
      'Professional commercial pest control for restaurants, offices, shops, clinics & godowns in Vasai, Virar, Nalasopara, Naigaon, Thane & Mumbai.',
    primaryKeyword: 'Commercial Pest Control',
    secondaryKeywords: [
      'commercial pest control services Mumbai',
      'restaurant pest control Vasai Virar',
      'warehouse godown pest control Thane Vasai',
      'office clinic pest management',
    ],
    longTailKeywords: ['FSSAI hygiene compliant commercial pest control service near me'],
    h1: 'Commercial Pest Control Services – Clean, Reliable Workplace Care',
    leadSummary:
      'Quiet, after-hours commercial pest control with proper visit records for restaurants, cloud kitchens, offices, shops, clinics, and godowns across Vasai-Virar, Thane & Mumbai.',
    aeoDirectAnswer:
      'Commercial Pest Control by All In One Pest Control delivers scheduled after-hours IPM servicing for cockroaches, rodents, flies, and termites across Mumbai, Thane, and Vasai-Virar, complete with documented hygiene records.',
    whyItHappens:
      'Daily incoming supplier cartons, shared commercial drainage lines, warm server/pantry appliances, and ground-level loading shutters create high pest pressure in commercial properties.',
    inspectionFocus:
      'Receiving docks, dry-goods pallets, kitchen prep stations, false ceilings, server-room cable conduits, and washroom drains.',
    treatmentApproach:
      'Documented Integrated Pest Management using food-safe zone gel baits, mechanical rodent monitors, drain fly hygiene, and exclusion reporting.',
    safetyGuidance:
      'Scheduled outside peak customer dining or clinic hours using discreet, low-odor food-area gel and lockable exterior rodent stations.',
    preparationSteps: [
      'Schedule treatments outside peak customer dining or clinic consultation hours.',
      'Elevate food cartons and raw materials at least 6 inches off the floor on pallets.',
    ],
    aftercareSteps: [
      'Maintain signed visit records in your facility hygiene binder.',
      'Follow technician recommendations on door sweeps, air curtains, and stock rotation.',
    ],
    recommendedFor: ['Restaurants & Cafes', 'Corporate Offices', 'Clinics & Pharmacies', 'Factories & Godowns'],
    imageKey: 'brandCommercialPantry',
    imageFilename: 'commercial-pest-control-pantry-storage-audit.jpg',
    imageAlt: 'Pest management technician setting up monitoring stations inside a commercial kitchen storage area',
    imageCaption: 'Clean storage discipline and scheduled monitoring protect workplace reputation.',
    faqs: [
      {
        question: 'Can visits be scheduled early morning or late evening for restaurants and shops?',
        answer:
          'Yes. We schedule commercial visits outside busy customer hours so food prep and retail billing continue smoothly.',
      },
      {
        question: 'Do you provide written visit service records for facility audits?',
        answer:
          'Yes. Commercial clients and restaurants receive documented visit checklists noting treated areas, materials used, and structural hygiene observations.',
      },
      {
        question: 'Can Vasai East MIDC and Sativali godowns book monthly rodent checks?',
        answer:
          'Yes. Our Vasai (+91 85418 12412) and Nalasopara (+91 7250384494) branches regularly handle industrial gala and warehouse pest monitoring.',
      },
    ],
    externalRefKey: 'fssai',
    comparisonTable: {
      caption: 'Commercial IPM Standards Across Property Categories',
      headers: ['Facility Type', 'Primary Risk Pests', 'Typical Visit Schedule'],
      rows: [
        ['Restaurants, Cloud Kitchens & Bakeries', 'German cockroaches, drain flies, rodents', 'Fortnightly or Monthly (after-hours)'],
        ['Corporate Offices, Shops & Clinics', 'Pantry cockroaches, ants, shutter-entry mice', 'Monthly or Quarterly'],
        ['Warehouses, Galas & MIDC Units', 'Rodents, stored-product insects, spiders', 'Monthly audit with numbered bait stations'],
      ],
    },
  },
  {
    pageNumber: 30,
    title: 'Annual Maintenance Contract',
    url: '/annual-maintenance-contract/',
    seoTitle: 'Annual Maintenance Contract (AMC) | Scheduled Year-Round Care',
    metaDescription:
      'Cost-effective pest control AMC plans for housing societies, apartments, restaurants, and offices across Vasai, Virar, Nalasopara, Naigaon & Mumbai.',
    primaryKeyword: 'pest control AMC Vasai Virar Mumbai',
    secondaryKeywords: ['housing society pest control AMC', 'annual pest control contract restaurant office'],
    longTailKeywords: ['quarterly and monthly pest control annual maintenance contract Maharashtra'],
    h1: 'Annual Maintenance Contract (AMC) – Year-Round Preventive Scheduling',
    leadSummary:
      'Structured monthly, bi-monthly, or quarterly service calendars keeping homes, housing societies, and commercial establishments protected across summer, monsoon, and winter cycles.',
    aeoDirectAnswer:
      'A Pest Control AMC provides pre-scheduled visits (quarterly for homes, monthly or fortnightly for food businesses and societies) plus priority complaint support between scheduled dates.',
    whyItHappens:
      'Pest pressure changes every season: summer ants and cockroaches, monsoon mosquitoes and termites, and winter rodents moving indoors—making proactive calendar visits far more effective than emergency one-offs.',
    inspectionFocus:
      'Baseline full-property pest audit establishing seasonal risk points (pre-monsoon mosquitoes/termites, summer ants, year-round kitchen cockroaches/rodents).',
    treatmentApproach:
      'Proactive calendar scheduling with rotated active ingredients to prevent pest resistance, accompanied by service checklists after each visit.',
    safetyGuidance:
      'Rotating low-odor IPM treatments reduces over-reliance on single harsh chemicals while keeping recurring visits predictable for society committees and families.',
    preparationSteps: [
      'Nominate a society committee member, facility manager, or family contact to coordinate recurring date reminders.',
      'Share any new pest sightings between visits so technicians bring targeted tools.',
    ],
    aftercareSteps: [
      'Review quarterly observation notes (such as damp wall alerts or broken drain covers) with your maintenance plumber or carpenter.',
    ],
    recommendedFor: ['Co-operative Housing Societies', 'Restaurants & Hotels', 'Offices & Showrooms', 'Annual Home Care'],
    imageKey: 'locMiraRoad',
    imageFilename: 'annual-maintenance-contract-housing-society-vasai-virar.jpg',
    imageAlt: 'Technician carrying backpack sprayer during scheduled housing society AMC pest service',
    imageCaption: 'Proactive seasonal visits stop minor sightings from becoming major infestations.',
    faqs: [
      {
        question: 'What is included in a Housing Society AMC?',
        answer:
          'Society AMCs typically cover common corridors, meter rooms, drain chambers, compound rodent bait stations, and seasonal monsoon mosquito larvicide/fogging based on society scope.',
      },
      {
        question: 'Can individual apartment owners also sign up for a quarterly home AMC?',
        answer:
          'Yes. Many families prefer a 3-visit or 4-visit annual home care plan so reminders and gel rotations happen automatically before summer and monsoon.',
      },
      {
        question: 'Does every AMC include all types of pests?',
        answer:
          'Not necessarily. Covered pests, affected areas, visit counts, and service terms are always clearly listed and agreed before an annual maintenance contract begins.',
      },
    ],
    externalRefKey: 'vvcmc',
    comparisonTable: {
      caption: 'Annual Maintenance Contract (AMC) Plan Comparison',
      headers: ['AMC Tier', 'Typical Premises', 'Recommended Frequency', 'Key Inclusion'],
      rows: [
        ['Quarterly Home AMC', '1 BHK / 2 BHK / 3 BHK flats & bungalows', '4 Scheduled Visits / Year', 'Gel rotation before summer & monsoon peaks'],
        ['Housing Society (CHS) AMC', 'Multi-wing buildings & compound grounds', 'Monthly Common Area + Seasonal Fogging', 'Drainage chambers, meter rooms & rodent perimeter'],
        ['Food & Hospitality AMC', 'Restaurants, cafes, hotels & bakeries', 'Fortnightly / Monthly Off-Hour Visits', 'Written hygiene visit records & drain fly audit'],
      ],
    },
  },
  {
    pageNumber: 70,
    title: 'Residential Pest Control',
    url: '/residential-pest-control/',
    seoTitle: 'Residential Pest Control | Safe Home & Flat Pest Control Near Me',
    metaDescription:
      'Trusted residential pest control for 1 RK, 1 BHK, 2 BHK, 3 BHK flats & homes in Nalasopara, Vasai, Virar, Naigaon, Thane & Mumbai. Call +91 7250384494.',
    primaryKeyword: 'Residential Pest Control',
    secondaryKeywords: [
      'home pest control near me',
      'flat pest control Mumbai Vasai Virar',
      'apartment pest treatment Nalasopara Naigaon',
      'residential pest control services',
    ],
    longTailKeywords: ['best residential pest control near me for family apartments and bungalows'],
    h1: 'Residential Pest Control Services for Homes and Apartments',
    leadSummary:
      'Complete room-by-room residential pest control addressing cockroaches, ants, bed bugs, termites, mosquitoes, and rodents in apartments and independent homes across Vasai-Virar, Thane & Mumbai.',
    aeoDirectAnswer:
      'Residential Pest Control adapts treatment to each room of your home—odorless gel dots inside modular kitchens, drill-fill-seal barriers for termite-prone woodwork, and calm follow-ups across Nalasopara, Vasai, Virar, Naigaon, Thane, and Mumbai.',
    whyItHappens:
      'Household pests enter apartments through shared bathroom drainage risers, window mesh gaps, unsealed main doors, incoming grocery cartons, and damp kitchen or balcony spaces.',
    inspectionFocus:
      'Checking modular kitchen hinges, refrigerator compressors, bathroom floor traps, wooden door frames, balcony drain pipes, and bedroom mattress seams.',
    treatmentApproach:
      'Customized treatment matching the active pest: odorless gel baiting for kitchens, targeted crack-and-crevice care in utility zones, and clear preparation and ventilation guidance for bedrooms.',
    safetyGuidance:
      'Every residential plan explains beforehand whether family members and pets can stay indoors (e.g., kitchen gel) or need a brief 3–4 hour drying and ventilation window (e.g., bedroom sprays).',
    preparationSteps: [
      'Identify rooms or corners where pest sightings occur most often before the walkthrough.',
      'Store open food, spices, pet bowls, and toiletries in covered cabinets.',
      'Clear floor corners under kitchen sinks and utility balconies for unobstructed access.',
    ],
    aftercareSteps: [
      'Follow room-specific ventilation and wet-mopping wait times shared by the technician.',
      'Use fine drain strainers and fix slow plumbing drips to limit future entry.',
    ],
    recommendedFor: ['1 RK / 1 BHK / 2 BHK / 3 BHK Flats', 'Independent Bungalows', 'Move-In Homes', 'Rental Turnovers'],
    imageKey: 'brandBedbugBedroom',
    imageFilename: 'residential-pest-control-home-kitchen-vasai-virar.jpg',
    imageAlt: 'Indian pest technician carrying out residential room inspection and targeted treatment inside an apartment',
    imageCaption: 'Practical, room-by-room residential pest control tailored around family routines.',
    faqs: [
      {
        question: 'Do you provide residential pest control for flats and bungalows?',
        answer:
          'Yes. Subject to service availability, we serve apartments, duplexes, and independent bungalows across Nalasopara, Vasai, Virar, Naigaon, Palghar, Thane, and Mumbai.',
      },
      {
        question: 'Which household pests can be treated at home?',
        answer:
          'We assess and treat cockroaches, ants, termites, bed bugs, rodents, mosquitoes, lizards, spiders, and drain flies based on your inspection.',
      },
      {
        question: 'Do residents always need to vacate the home during residential treatment?',
        answer:
          'Not always. Low-odor kitchen cockroach or ant gel visits typically require no vacating, whereas heavy spray treatments for bed bugs require a 3–4 hour drying and ventilation window.',
      },
      {
        question: 'How do I check residential pest control availability near me?',
        answer:
          'Share your locality and pest concern via call (+91 7250384494 or nearest branch) or WhatsApp to confirm same-day or scheduled slot availability.',
      },
    ],
    externalRefKey: 'whoIpm',
    comparisonTable: {
      caption: 'Matching Home Size & Situation to the Right Residential Service',
      headers: ['Situation', 'Recommended Treatment', 'Typical Visit Time'],
      rows: [
        ['New or Empty Flat Before Shifting', 'General Pest Control + Woodwork Termite Check', '45–75 minutes'],
        ['Kitchen Small Brown Cockroaches', 'Odorless Cockroach Gel + Drain Line Care', '30–45 minutes (no vacating)'],
        ['Bites on Beds or Sofa Seams', '2-Visit Bed Bug Inspection & Residual Care', '60–90 minutes + 3–4 hr ventilation'],
        ['Hollow Wood / Mud Trails Near Bathroom', 'Drill-Fill-Seal Anti-Termite Barrier', '2–4 hours depending on flat size'],
      ],
    },
  },
  {
    pageNumber: 71,
    title: 'Restaurant & Hotel Pest Control',
    url: '/restaurant-hotel-pest-control/',
    seoTitle: 'Restaurant & Hotel Pest Control | Food-Safe Kitchen IPM',
    metaDescription:
      'Discreet kitchen, pantry, dining & storage pest management for restaurants, cafes, hotels, bakeries & cloud kitchens in Vasai, Virar, Nalasopara & Mumbai.',
    primaryKeyword: 'restaurant pest control Vasai Virar Nalasopara',
    secondaryKeywords: [
      'hotel pest control service Mumbai',
      'kitchen pest management cloud kitchen',
      'bakery sweet shop pest control',
    ],
    longTailKeywords: ['scheduled off-hour pest control for restaurants cafes and hotels'],
    h1: 'Pest Management for Restaurants and Hotels',
    leadSummary:
      'Structured food-service pest management targeting cockroaches, flies, ants, and rodents across commercial kitchens, dry stores, waste bays, and guest rooms.',
    aeoDirectAnswer:
      'Restaurant and Hotel Pest Control schedules discreet off-hour inspections and food-area gel baiting alongside drain-fly hygiene, exterior rodent monitoring, and written visit records aligned with kitchen sanitation practices.',
    whyItHappens:
      'Warm cooking equipment, continuous vegetable and carton deliveries, grease trap drains, and high-turnover refuse areas make food-service premises vulnerable to German cockroaches, drain flies, and rodents.',
    inspectionFocus:
      'Commercial stove lines, refrigerator gaskets, dishwashing sink traps, dry-ration pallet shelves, garbage holding bays, dining skirting, and hotel guest mattresses.',
    treatmentApproach:
      'Precision gel baiting near kitchen hinges and warm motors, drain-trap bio-sanitation guidance, lockable exterior rodent stations, and off-hour scheduling.',
    safetyGuidance:
      'Treatments are timed outside dining and prep peaks, keeping all utensils, raw produce, and food-prep stainless steel counters uncovered only after thorough preparation checks.',
    preparationSteps: [
      'Schedule servicing outside peak customer dining hours or between kitchen shifts.',
      'Cover and store all cooked dishes, spice containers, utensils, and tableware in sealed cabinets.',
      'Clear dry-goods storage pallets and waste bins for thorough perimeter access.',
    ],
    aftercareSteps: [
      'Keep grease traps and floor drains scrubbed weekly to stop drain-fly and cockroach breeding.',
      'Inspect incoming supplier cartons before moving them into main dry-ration storerooms.',
      'Maintain signed visit records in your kitchen hygiene folder.',
    ],
    recommendedFor: ['Restaurants & Cafes', 'Cloud Kitchens', 'Hotels & Guest Houses', 'Sweet Marts & Bakeries'],
    imageKey: 'workRodentCommercial',
    imageFilename: 'restaurant-hotel-kitchen-pest-control-audit.jpg',
    imageAlt: 'Technician inspecting commercial food-prep storage shelves and monitoring stations in a restaurant kitchen',
    imageCaption: 'Scheduled off-hour kitchen care keeps food preparation and guest areas hygienic.',
    faqs: [
      {
        question: 'Which pests most commonly affect restaurants and hotels?',
        answer:
          'German cockroaches near warm kitchen equipment, drain and house flies around sinks/waste bays, sugar ants in bakeries, and rodents near loading zones or storerooms.',
      },
      {
        question: 'Can restaurant pest control be scheduled outside dining hours?',
        answer:
          'Yes. We coordinate early-morning or late-night service slots depending on branch availability and kitchen closing schedules.',
      },
      {
        question: 'Should utensils and food ingredients be protected before service?',
        answer:
          'Yes. All open ingredients, food-prep counters, and kitchen utensils must be covered or stored away per the specific preparation instructions shared beforehand.',
      },
      {
        question: 'Do you support monthly or fortnightly restaurant AMC plans?',
        answer:
          'Yes. Eligible restaurants, hotels, and bakeries can set up recurring scheduled visits with documented hygiene checklists.',
      },
    ],
    externalRefKey: 'fssai',
  },
  {
    pageNumber: 72,
    title: 'Office & Shop Pest Control',
    url: '/office-shop-pest-control/',
    seoTitle: 'Office & Shop Pest Control | Workplaces & Retail Stores',
    metaDescription:
      'Low-disruption pest control for corporate offices, retail shops, medical clinics, coaching classes & salons in Nalasopara, Vasai, Virar, Naigaon & Mumbai.',
    primaryKeyword: 'office and shop pest control Vasai Virar',
    secondaryKeywords: [
      'retail shop rat cockroach control Nalasopara',
      'corporate office pantry pest control',
      'clinic pharmacy pest treatment',
    ],
    longTailKeywords: ['after-hours pest control for retail stores offices and clinics'],
    h1: 'Pest Control for Offices and Shops',
    leadSummary:
      'Practical workplace pest management targeting pantry cockroaches, red ants, shutter-gap rodents, and seasonal insects across retail outlets, offices, and clinics.',
    aeoDirectAnswer:
      'Office and Shop Pest Control focuses on tea pantries, server-cable conduits, shutter-door bottom gaps, and false ceilings using discreet gel baiting and mechanical monitoring timed around business hours.',
    whyItHappens:
      'Office lunchrooms, coffee vending stations, evening shutter openings, and packed inventory cartons attract cockroaches, ants, and mice that can chew network cabling or packaging.',
    inspectionFocus:
      'Pantry cabinetry, water dispenser trays, workstation skirting, server-rack floor conduits, roller-shutter gaps, and backroom stock shelves.',
    treatmentApproach:
      'Odorless pantry gel application, workstation perimeter barrier care, and practical exclusion checks around roller shutters and AC wall sleeves.',
    safetyGuidance:
      'Low-odor gel placement lets office teams resume desk work comfortably without disturbing computer hardware, sensitive files, or clinic seating.',
    preparationSteps: [
      'Cover open snack jars, coffee mugs, and water dispensers in the office pantry.',
      'Clear cardboard stacks immediately next to roller-shutter edges and server corners.',
      'Share preferred early-morning, late-evening, or weekend closing windows.',
    ],
    aftercareSteps: [
      'Install rubber brush strips under glass or shutter entrances to block nocturnal rodents and crawling insects.',
      'Avoid leaving biscuit packets or waste bins open overnight at office desks.',
    ],
    recommendedFor: ['Corporate Offices', 'Retail Shops & Showrooms', 'Medical Clinics & Pharmacies', 'Coaching Classes & Salons'],
    imageKey: 'termiteWood',
    imageFilename: 'office-and-shop-pest-control-workplace.jpg',
    imageAlt: 'Technician placing discreet commercial pest monitoring stations in a workplace storage corridor',
    imageCaption: 'Discreet workplace scheduling keeps retail floors, pantries, and clinics pest-managed.',
    faqs: [
      {
        question: 'Do you provide pest control for small retail shops and kirana stores?',
        answer:
          'Yes. Share your shop location and pest issue (cockroaches, ants, termites, or shutter-entry mice) to confirm fast local dispatch.',
      },
      {
        question: 'Can office pest control be scheduled outside working hours?',
        answer:
          'Yes, morning before opening, evening after closing, or Sunday/weekend slots can be coordinated subject to branch availability.',
      },
      {
        question: 'How do you protect server rooms and electronics from rodents?',
        answer:
          'We inspect cable trunking openings and AC pipe sleeves for gnaw marks and recommend physical steel-mesh sealing paired with non-toxic indoor trapping.',
      },
    ],
    externalRefKey: 'whoIpm',
  },
  {
    pageNumber: 73,
    title: 'Apartment & Society Pest Control',
    url: '/apartment-society-pest-control/',
    seoTitle: 'Housing Society Pest Control | Vasai-Virar & Mumbai',
    metaDescription:
      'Coordinated pest control for co-operative housing societies and residential complexes: staircases, meter rooms, drain chambers, gardens, parking & member flats.',
    primaryKeyword: 'housing society pest control Vasai Virar',
    secondaryKeywords: [
      'apartment building common area pest control',
      'society mosquito fogging Nalasopara Naigaon',
      'CHS rodent drain pest management',
    ],
    longTailKeywords: ['co-operative housing society annual pest control service proposal'],
    h1: 'Pest Control for Apartments and Housing Societies',
    leadSummary:
      'Building-wide pest management uniting common utility corridors, garbage bays, meter rooms, compound drains, and garden mosquito zones under structured society schedules.',
    aeoDirectAnswer:
      'Apartment and Society Pest Control coordinates with managing committees to inspect and treat shared staircases, lift lobbies, drainage chambers, society gardens, and compound rodent points—reducing pest crossover into member flats.',
    whyItHappens:
      'Shared drainage risers, ground-floor society dustbins, damp basement pump rooms, and landscaped greenery allow cockroaches, rodents, and monsoon mosquitoes to migrate across multiple wings.',
    inspectionFocus:
      'Main drainage chambers, stilt parking corners, electric meter boxes, society waste-collection sheds, rooftop tank covers, and garden shrubbery.',
    treatmentApproach:
      'Coordinated common-area drain spray, lockable perimeter rodent monitoring, pre-monsoon mosquito larvicide and outdoor fogging, plus optional member-flat tie-ups.',
    safetyGuidance:
      'Clear notice-board advisories are coordinated with society secretaries ahead of outdoor fogging or compound bait-station placement so children and pets stay protected.',
    preparationSteps: [
      'Share building wing count, compound area, and committee preferences for scheduling.',
      'Notify residents 24 hours before society fogging or drainage chamber servicing.',
      'Ensure caretaker access to locked meter rooms, pump rooms, and terrace doors.',
    ],
    aftercareSteps: [
      'Repair broken drainage chamber lids and clear clogged monsoon terrace gutters.',
      'Keep society waste bins lidded and cleared promptly each morning.',
    ],
    recommendedFor: ['Co-operative Housing Societies (CHS)', 'Gated Townships', 'Multi-Wing Apartments', 'Residential Associations'],
    imageKey: 'locMiraBhayandar',
    imageFilename: 'housing-society-apartment-pest-control-vasai-virar.jpg',
    imageAlt: 'Technician treating apartment society compound drains and perimeter landscaping',
    imageCaption: 'Society-wide common area and drainage scheduling cuts wing-to-wing pest crossover.',
    faqs: [
      {
        question: 'Can a housing society committee enquire for a trial visit or annual contract?',
        answer:
          'Yes. Society secretaries or facility managers can book a walkthrough assessment to scope common passages, drain chambers, parking areas, and seasonal schedules.',
      },
      {
        question: 'Can common areas and individual flats be booked together?',
        answer:
          'Yes. Societies often book monthly/quarterly common-area maintenance while offering convenient group slots for interested resident flats on the same day.',
      },
      {
        question: 'Does the society need to inform residents beforehand?',
        answer:
          'Yes. Sharing notice-board or society WhatsApp reminders helps residents close windows during outdoor fogging and keep pets indoors until dry.',
      },
    ],
    externalRefKey: 'vvcmc',
  },
  {
    pageNumber: 74,
    title: 'Warehouse & Industrial Pest Control',
    url: '/warehouse-industrial-pest-control/',
    seoTitle: 'Warehouse & Industrial Pest Control | Godowns & MIDC Units',
    metaDescription:
      'Site-assessed warehouse, factory gala and godown pest control across Vasai East MIDC, Sativali, Bhiwandi, Nalasopara, Palghar & Mumbai industrial belts.',
    primaryKeyword: 'warehouse pest control Vasai East MIDC',
    secondaryKeywords: [
      'industrial pest control Sativali Palghar',
      'godown rodent bird termite control',
      'logistics warehouse pest monitoring',
    ],
    longTailKeywords: ['rodent and cockroach management for packaging godowns and factories'],
    h1: 'Warehouse and Industrial Pest Management',
    leadSummary:
      'Site-specific rodent monitoring, high-ceiling de-webbing, perimeter insect barriers, and stored-goods protection tailored for warehouses, factories, and logistics godowns.',
    aeoDirectAnswer:
      'Warehouse and Industrial Pest Control pairs lockable perimeter rodent monitoring along loading bays and dock shutters with pallet-aisle inspection, cobweb removal, and documented audit visits.',
    whyItHappens:
      'Wide loading bays, corrugated packaging stacks, quiet high rafters, external vegetation, and pallet movement bring heavy rodent, spider, ant, and subterranean termite risk to godowns.',
    inspectionFocus:
      'Loading-dock roll-up doors, pallet racking perimeters, electrical panel conduits, high structural rafters, external compound drains, and wooden pallet storage.',
    treatmentApproach:
      'Site-assessed program featuring numbered tamper-resistant rodent stations, mechanical indoor traps inside clean zones, de-webbing, and perimeter insect barriers.',
    safetyGuidance:
      'Follows industrial safety norms with clearly numbered lockable exterior stations, PPE-equipped technicians, and clear coordination with warehouse shift supervisors.',
    preparationSteps: [
      'Maintain an 18-inch inspection walkway between stock pallets and interior walls where feasible.',
      'Brief our coordinator on stored materials (food-grade, pharma, cartons, machinery) and shift timings.',
      'Ensure dock gates and exterior perimeter walls are accessible during inspection.',
    ],
    aftercareSteps: [
      'Install door weather-seals on loading shutters and dock levelers.',
      'Rotate pallet stock (FIFO) and discard damaged cardboard promptly.',
    ],
    recommendedFor: ['Logistics Godowns', 'Manufacturing Galas', 'Packaging & Print Units', 'Cold Storage & MIDC Estates'],
    imageKey: 'locVasaiEast',
    imageFilename: 'warehouse-industrial-pest-control-monitoring-station.jpg',
    imageAlt: 'Technician setting tamper-resistant rodent monitoring station beside storage racks for warehouse pest control',
    imageCaption: 'Structured perimeter monitoring and loading-dock exclusion protect stored inventory.',
    faqs: [
      {
        question: 'Do you cover Vasai East MIDC, Sativali, Waliv, and Palghar industrial units?',
        answer:
          'Yes. Our Vasai (+91 85418 12412), Nalasopara (+91 7250384494), and Virar (+91 9031384494) branches regularly assess warehouses, galas, and industrial compounds across the belt.',
      },
      {
        question: 'Does warehouse pest control require an on-site assessment first?',
        answer:
          'Yes. Reviewing floor area, dock openings, stored product types, and surrounding grounds ensures the number of stations and treatment scope fit the facility accurately.',
      },
      {
        question: 'Can factories book recurring monthly pest monitoring?',
        answer:
          'Yes. Recurring monitoring with signed visit records and station check logs can be structured under an industrial AMC.',
      },
    ],
    externalRefKey: 'fssai',
  },
  {
    pageNumber: 75,
    title: 'Pre & Post Construction Termite',
    url: '/pre-post-construction-termite-treatment/',
    seoTitle: 'Pre & Post Construction Termite Treatment | Soil & Wood Care',
    metaDescription:
      'Anti-termite soil treatment for under-construction buildings and Drill-Fill-Seal protection for occupied flats & bungalows across Vasai-Virar, Palghar & Mumbai.',
    primaryKeyword: 'pre and post construction termite treatment Vasai Virar',
    secondaryKeywords: [
      'pre construction anti termite soil treatment',
      'post construction termite control flat',
      'building foundation termite barrier Maharashtra',
    ],
    longTailKeywords: ['stage-wise anti termite treatment during house construction and renovation'],
    h1: 'Pre and Post Construction Termite Treatment',
    leadSummary:
      'Stage-wise anti-termite soil protection during new construction alongside non-disruptive Drill-Fill-Seal chemical barriers for already occupied flats and bungalows.',
    aeoDirectAnswer:
      'Pre-construction termite treatment creates a protective termiticide barrier in foundation trenches, plinth fill, and external soil before flooring is laid, while post-construction treatment drills discrete wall-floor junction holes in finished buildings.',
    whyItHappens:
      'Subterranean termites live deep inside coastal Maharashtra soil and travel upward through tiny expansion joints and plumbing shafts into untreated woodwork unless stopped at either foundation or skirting stage.',
    inspectionFocus:
      'For new builds: trench excavation, plinth level, and external apron soil stages. For finished properties: skirting joints, damp bathroom walls, teak frames, and modular kitchen bases.',
    treatmentApproach:
      'Stage-synchronized soil emulsion treatment during construction, or neat Drill-Fill-Seal skirting injection and wood-preservative application for occupied or renovated homes.',
    safetyGuidance:
      'Clear site coordination with site engineers during construction pours, and clean flush-sealed grout finishing inside completed residential or commercial interiors.',
    preparationSteps: [
      'For pre-construction sites: notify us ahead of foundation backfilling and PCC slab pouring.',
      'For occupied homes: move furniture 1–2 feet away from walls and mark concealed water/electrical lines.',
    ],
    aftercareSteps: [
      'Avoid disturbing treated soil layers during pre-construction backfilling once applied.',
      'Repair plumbing seepage around bathrooms and kitchens to keep woodwork dry long-term.',
    ],
    recommendedFor: ['New Residential Construction', 'Bungalow Plinth Projects', 'Home Interior Renovations', 'Occupied Flats'],
    imageKey: 'brandTermiteDrilling',
    imageFilename: 'pre-post-construction-termite-treatment-wood-soil.jpg',
    imageAlt: 'Technician performing Drill-Fill-Seal anti-termite treatment along apartment door frames',
    imageCaption: 'Protecting new builds at soil stage and occupied interiors via Drill-Fill-Seal.',
    faqs: [
      {
        question: 'What is pre-construction anti-termite treatment?',
        answer:
          'It is protective soil barrier application carried out in stages while a building is being constructed—covering foundation pits, plinth filling, and external soil perimeter before final flooring.',
      },
      {
        question: 'What is post-construction termite treatment?',
        answer:
          'It is structural Drill-Fill-Seal and woodwork protection carried out after a building is constructed or occupied when termite protection or active infestation management is needed.',
      },
      {
        question: 'Should homeowners book termite treatment during interior renovation?',
        answer:
          'Yes—treating bare brick walls and door frames before new plywood wardrobes and false ceilings are installed gives maximum direct protection.',
      },
      {
        question: 'Can the same method be used for every building type?',
        answer:
          'No. Scope depends on construction stage, soil exposure, flooring type, and reported activity, which our team reviews before confirming a quote.',
      },
    ],
    externalRefKey: 'cibrc',
  },
];

export const SERVICE_PAGES: PageRecord[] = SERVICE_INPUTS.map((item) => ({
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
    `Canonical URL: https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app${item.url}`,
    'Schema: Service + FAQPage + BreadcrumbList',
  ],
  images: [makeImageSpec(item.imageKey, item.imageFilename, item.imageAlt, item.imageCaption)],
  internalLinks: [
    { label: 'View All 18 Services', url: '/pest-control-services/' },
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
}));
