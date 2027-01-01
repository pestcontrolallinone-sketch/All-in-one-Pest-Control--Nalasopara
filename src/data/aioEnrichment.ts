import { ComparisonTableData, HowToStepItem } from '../types/seo';

export const SERVICE_TABLE_FALLBACKS: Record<string, ComparisonTableData> = {
  '/ant-control/': {
    caption: 'Ant Control Options: Sweet Ants vs Red Fire Ants',
    headers: ['Ant Type', 'Preferred Method', 'Kitchen Prep', 'Typical Re-Entry'],
    rows: [
      ['Black Sweet / Sugar Ants', 'Slow-transfer sweet gel bait near trails', 'Wipe sugar spills; keep utensils inside', 'Immediate use'],
      ['Red / Fire Ants (Balcony & Walls)', 'Entry crevice treatment + perimeter barrier', 'Clear planters from wall skirting', '1–2 hrs light airing'],
      ['Kitchen Shaft / Sink Trails', 'Drain rim check + hinge-line bait dots', 'Keep sink edges dry for 4 hours', 'Immediate use'],
    ],
  },
  '/lizard-control/': {
    caption: 'Lizard Deterrence & Insect-Food Reduction Plan',
    headers: ['Area Treated', 'Approach Used', 'Household Prep', 'Prevention Benefit'],
    rows: [
      ['Ceiling Lights & Balconies', 'Low-odor deterrent spray on entry ledges', 'Cover open plates & food items', 'Cuts evening moth attraction'],
      ['Kitchen Window Frames', 'Exterior frame seal + mesh gap check', 'Shift small jars off window sills', 'Stops indoor squeeze-in gaps'],
      ['Behind AC & Wall Frames', 'Spot crevice treatment & spider-web removal', 'Keep pets away until dry (60 mins)', 'Removes insect food chain'],
    ],
  },
  '/spider-control/': {
    caption: 'Spider & Cobweb Control Summary for Flats & Offices',
    headers: ['Zone', 'Treatment Method', 'Surface Prep', 'Recommended Cycle'],
    rows: [
      ['Lofts, False Ceilings & Corners', 'Long-reach cobweb removal + crevice spray', 'Cover electronics & bed linens', 'Quarterly / Half-yearly'],
      ['Parking & Stairwell Shafts', 'Perimeter residual barrier at window edges', 'Clear parked bikes if spraying low', 'Quarterly society AMC'],
      ['Storage & Electrical Ducts', 'Dry dusting + light-bulb insect reduction', 'Keep cartons pulled slightly off walls', 'Bi-annual check'],
    ],
  },
  '/fly-control/': {
    caption: 'Housefly & Drain-Fly Control Comparison',
    headers: ['Fly Species', 'Breeding Source', 'Treatment Applied', 'Re-Entry Window'],
    rows: [
      ['Drain / Moth Flies', 'Organic sludge in floor traps & S-bends', 'Enzyme/larvicide flush + drain trap brush', 'Immediate use'],
      ['Fruit Flies', 'Overripe produce & wet dustbin rims', 'Source audit + spot bait/mist near bins', '30–60 mins'],
      ['Houseflies (Kitchen & Shops)', 'Garbage chutes & open doorway drafts', 'Perimeter barrier + entry mesh guidance', '1–2 hrs airing'],
    ],
  },
  '/restaurant-hotel-pest-control/': {
    caption: 'Commercial Kitchen & Hospitality Pest Control Matrix',
    headers: ['Facility Zone', 'Key Target Pests', 'Food-Safe Protocol', 'Visit Frequency'],
    rows: [
      ['Cooking Line & Dishwash', 'German cockroaches, drain flies', 'Odorless gel baiting + trap scrub', 'Monthly / Fortnightly'],
      ['Dry Store & Cold Room', 'Rats, mice, pantry beetles', 'Locked bait boxes & gap proofing', 'Monthly audit log'],
      ['Dining Hall & Lobby', 'Flies, ants, mosquitoes', 'Off-hour discreet spot treatment', 'Monthly AMC'],
    ],
  },
  '/office-shop-pest-control/': {
    caption: 'Office, Clinic & Retail Shop Pest Protection Options',
    headers: ['Workspace Zone', 'Common Issue', 'Low-Disturbance Method', 'Timing'],
    rows: [
      ['Pantry & Coffee Area', 'Small cockroaches & sugar ants', 'Zero-odor gel drops inside hinges', 'Any hour / Post-work'],
      ['Server & Cable Trays', 'Mice chewing wiring', 'Glue/mechanical traps & entry mesh', 'After closing hours'],
      ['Reception & Storefront', 'Flies & evening mosquitoes', 'Subtle threshold perimeter care', 'Sunday / Evening slot'],
    ],
  },
  '/apartment-society-pest-control/': {
    caption: 'Housing Society Common-Area Pest Management Plan',
    headers: ['Society Area', 'Seasonal Risk', 'Recommended Action', 'Schedule'],
    rows: [
      ['Drainage Chambers & Basements', 'American roaches & rats', 'Manhole misting + tamper-proof baiting', 'Monthly'],
      ['Garden, Play Area & Stilt', 'Mosquito larvae & adults', 'Sump larvicide + dusk fogging', 'Fortnightly (Monsoon)'],
      ['Overhead Tank & Garbage Room', 'Flies, birds & ants', 'Mesh checks, ULV mist & bird spikes', 'Quarterly review'],
    ],
  },
  '/warehouse-industrial-pest-control/': {
    caption: 'Warehouse, Godown & MIDC Unit Pest Control Protocol',
    headers: ['Storage Zone', 'Primary Threat', 'Control Standard', 'Documentation'],
    rows: [
      ['Loading Bays & Shutters', 'Rodents & flying insects', 'External bait stations + strip-curtain advice', 'Numbered station map'],
      ['Pallet Racks & Cartons', 'Stored-product insects & termites', 'Wall-skirting barrier & moisture audit', 'Visit service sheet'],
      ['Boundary Fence & Yards', 'Burrowing rats & mosquitoes', 'Burrow inspection + perimeter care', 'Quarterly trend note'],
    ],
  },
  '/pre-post-construction-termite-treatment/': {
    caption: 'Pre-Construction vs Post-Construction Termite Treatment',
    headers: ['Stage', 'Application Method', 'Disruption Level', 'Protection Goal'],
    rows: [
      ['Pre-Construction (Foundation)', 'Soil emulsion barrier across trench, plinth & slab', 'None — done before flooring', 'Blocks upward mud-tube entry'],
      ['Post-Construction (Occupied Flat)', '6mm drill-fill-seal along skirting & wood frames', 'Low — neat cement/putty plug', 'Halts active subterranean termites'],
      ['Woodwork & Wardrobe Care', 'Targeted oil/water-based wood preservative', 'Localized room airing (2–3 hrs)', 'Shields ply & door frames'],
    ],
  },
  '/about-us/': {
    caption: 'All In One Pest Control — Verified Company Credentials & Facts',
    headers: ['Detail', 'Verified Record'],
    rows: [
      ['Business Name', 'All In One Pest Control'],
      ['Founded / Sole Owner', '2019 · Mr. Vivek Kumar Jha'],
      ['Pest Control License No', 'LAID35010645'],
      ['MSME Udyam Registration', 'UDYAM-MH-17-0196761'],
      ['Physical Branches (Open 24/7)', 'Nalasopara, Vasai, Virar & Naigaon'],
      ['Core Service Coverage', 'Vasai-Virar, Palghar, Mira-Bhayandar, Thane, Mumbai & Maharashtra'],
    ],
  },
  '/owner-vivek-kumar-jha/': {
    caption: 'Founder Profile — Mr. Vivek Kumar Jha (All In One Pest Control)',
    headers: ['Attribute', 'Verified Fact'],
    rows: [
      ['Role', 'Founder & Sole Proprietor (Est. 2019)'],
      ['Education', 'Patliputra University, Patna, Bihar'],
      ['Licensed Operations', 'Pest Control License No: LAID35010645 · UDYAM-MH-17-0196761'],
      ['Primary Branches Overseen', 'Nalasopara HQ, Vasai West, Virar East & Naigaon East'],
      ['Quality Standard', 'Inspection-first IPM, transparent written quote & permanent team'],
    ],
  },
  '/pest-control-services/': {
    caption: 'Quick Guide to Pest Control, Bird Control & Sanitation Services',
    headers: ['Category', 'Key Treatments', 'Ideal Property'],
    rows: [
      ['Household Pests', 'Cockroach gel, bed bugs, ants, lizards, spiders, flies', '1RK–4BHK flats, bungalows & chawls'],
      ['Structural & Vector Care', 'Termite drill-fill-seal, rodent proofing, mosquito fogging', 'Occupied homes, new flats & societies'],
      ['Bird & Hygiene Services', 'Balcony pigeon netting, ledge spikes & ULV sanitation', 'Towers, clinics, offices & kitchens'],
      ['Commercial & AMC Plans', 'Monthly/quarterly IPM with audit-ready service sheets', 'Restaurants, hotels, offices, godowns'],
    ],
  },
  '/service-areas/': {
    caption: 'Regional Pest Control Dispatch Zones & Branch Desks',
    headers: ['Zone', 'Primary Branch Desk', 'Direct Phone', 'Typical Scheduling'],
    rows: [
      ['Nalasopara East & West', 'Yashvant Viva Township, Nalasopara East', '+91 7250384494', 'Same-day local dispatch'],
      ['Vasai East & West', 'Navghar-Manikpur, Vasai West', '+91 85418 12412', 'Same-day local dispatch'],
      ['Virar East & West', 'Sahakar Nagar, Virar East', '+91 9031917407', 'Same-day local dispatch'],
      ['Naigaon East & West', 'Rashmi Star City, Naigaon East', '+91 9650816145', 'Same-day local dispatch'],
      ['Mumbai, Thane, Palghar & Beyond', 'Coordinated via Nalasopara HQ', '+91 7250384494', 'Scheduled slot (Mon–Sun 24/7)'],
    ],
  },
  '/contact-us/': {
    caption: 'Direct Branch Contacts & 24/7 Booking Directory',
    headers: ['Branch', 'Phone', 'Hours', 'Primary Coverage'],
    rows: [
      ['Nalasopara HQ', '+91 7250384494', 'Open 24/7 (Mon–Sun)', 'Nalasopara, Mira-Bhayandar, Thane & Mumbai'],
      ['Vasai Branch', '+91 85418 12412', 'Open 24/7 (Mon–Sun)', 'Vasai East, Vasai West, Evershine & Manikpur'],
      ['Virar Branch', '+91 9031917407', 'Open 24/7 (Mon–Sun)', 'Virar East, Virar West, Global City & Bolinj'],
      ['Naigaon Branch', '+91 9650816145', 'Open 24/7 (Mon–Sun)', 'Naigaon East, Sunteck, Juchandra & West'],
    ],
  },
  '/our-process/': {
    caption: '4-Step Inspection-Led Pest Control Workflow',
    headers: ['Step', 'Action Performed', 'Customer Benefit'],
    rows: [
      ['1. Phone Triage', 'Confirm pest type, flat/shop size & preferred slot', 'Accurate visit prep before arrival'],
      ['2. On-Site Inspection', 'Check hinges, drains, skirtings, wood & entry gaps', 'Targets hidden breeding nests'],
      ['3. Clear Quote & Method', 'Share exact treatment plan & price upfront', 'Zero surprise billing'],
      ['4. Treatment & Guidance', 'Apply measured gel/barrier/proofing + airing tips', 'Safer re-entry & longer relief'],
    ],
  },
  '/safety-guidelines/': {
    caption: 'Treatment Preparation & Re-Entry Safety Quick Reference',
    headers: ['Treatment Type', 'Pre-Visit Prep', 'Typical Re-Entry'],
    rows: [
      ['Cockroach Gel Baiting', 'Wipe open grease; no utensil emptying needed', 'Immediate normal use'],
      ['Termite Drill-Fill-Seal', 'Shift light items off wall skirting', '2–3 hours light airing'],
      ['Bed Bug Two-Stage Care', 'Wash linens hot; cover food & aquariums', '3–4 hours ventilation'],
      ['Rodent Proofing & Traps', 'Flag behind-fridge & ceiling gap sightings', 'Immediate (tamper-safe placement)'],
    ],
  },
  '/reviews/': {
    caption: 'Where to Read Verified Customer Feedback',
    headers: ['Platform', 'Listing Scope', 'Verification'],
    rows: [
      ['Google Business Profile', 'Nalasopara, Vasai, Virar & Naigaon visits', 'Real customer-posted reviews'],
      ['Justdial & IndiaMART', 'Residential & commercial service inquiries', 'Public verified business listings'],
      ['Direct On-Site Quotes', 'Written scope before treatment begins', 'Transparent post-visit follow-up'],
    ],
  },
  '/faqs/': {
    caption: 'Quick Answers — Pest Control Booking, Safety & Licensing',
    headers: ['Common Question', 'Direct Answer'],
    rows: [
      ['Are you open on Sundays & nights?', 'Yes — all 4 branches accept bookings 24/7 (Mon–Sun).'],
      ['Do I have to empty my kitchen for gel?', 'No — odorless cockroach gel dots go safely inside hinges.'],
      ['Are you licensed & MSME registered?', 'Yes — License No LAID35010645 · UDYAM-MH-17-0196761.'],
      ['How is pricing decided?', 'Based on pest type, BHK/area size & severity after inspection.'],
    ],
  },
  '/blog/': {
    caption: 'Featured Pest Prevention, Cost & Seasonal Home Guides',
    headers: ['Guide Category', 'What You Will Learn'],
    rows: [
      ['New Year 2027 Guide', 'Heartfelt wishes, shareable quotes & 12-month pest-free home plan'],
      ['Kitchen & Flat Care', 'Cockroach gel vs spray, ants, lizards, spiders & move-in prep'],
      ['Structural & Vector Care', 'Early termite warning signs, two-visit bed bug plan & monsoon mosquitoes'],
      ['Costs & Commercial AMC', 'Pricing factors for Mumbai/Vasai-Virar & restaurant/office checklists'],
    ],
  },
  '/gallery/': {
    caption: 'Verified Field Work Gallery Categories',
    headers: ['Work Category', 'Location Focus', 'Method Shown'],
    rows: [
      ['Kitchen & Flat IPM', 'Nalasopara, Vasai & Virar homes', 'Precision gel baiting & crevice care'],
      ['Termite & Woodwork', 'Residential towers & interiors', 'Clean skirting drill-fill-seal'],
      ['Commercial & Perimeter', 'Offices, restaurants & societies', 'Branded uniform technician service'],
    ],
  },
};

export const SERVICE_HOWTO_FALLBACKS: Record<string, HowToStepItem[]> = {
  '/mosquito-control/': [
    { name: 'Inspect Standing Water Sites', text: 'Check flower-pot saucers, AC trays, sumps, balcony drains, and society chambers where larvae breed.' },
    { name: 'Apply Targeted Larvicide', text: 'Treat stagnant drains and wet pockets safely so mosquito eggs never mature into biting adults.' },
    { name: 'Perimeter Wall & Foliage Misting', text: 'Treat shaded resting zones near doorways, balconies, stairwells, and hedges during dusk/off-peak hours.' },
    { name: 'Ventilation & Prevention Notes', text: 'Share practical mesh-frame checks and weekly water-emptying habits suited to humid monsoon months.' },
  ],
  '/ant-control/': [
    { name: 'Trace Active Trails', text: 'Follow ant lines back to window corners, kitchen slab seams, or bathroom pipe sleeves.' },
    { name: 'Identify Ant Type', text: 'Separate tiny sugar-loving kitchen ants from larger wall or fire ants so the bait matches their diet.' },
    { name: 'Place Slow-Transfer Bait', text: 'Apply odorless gel droplets along trails so worker ants carry the formula back into the hidden nest.' },
    { name: 'Seal Entry Points', text: 'Point out tiny grout gaps and food-storage habits to stop fresh colonies moving in from outside.' },
  ],
  '/lizard-control/': [
    { name: 'Spot Light & Window Zones', text: 'Inspect tube-light corners, curtain pelmets, balcony grills, and kitchen ventilator ledges.' },
    { name: 'Reduce Insect Food Sources', text: 'Clear cobwebs and evening flying insects so lizards stop finding easy meals indoors.' },
    { name: 'Apply Perimeter Deterrent', text: 'Treat exterior window frames and doorway gaps with low-odor repellent formulation.' },
    { name: 'Recommend Mesh Proofing', text: 'Flag open sliding-track gaps and AC pipe sleeves to close future indoor access.' },
  ],
  '/spider-control/': [
    { name: 'Inspect High Corners & Lofts', text: 'Locate webbing behind ceiling lights, wall frames, balcony beams, and electrical ducts.' },
    { name: 'Mechanical Cobweb Removal', text: 'Brush and clear webs thoroughly before treating surfaces so new anchors do not stick easily.' },
    { name: 'Targeted Crevice Treatment', text: 'Apply precision spray along skirtings, window sills, and loft edges without staining painted walls.' },
    { name: 'Light & Moisture Advice', text: 'Suggest warm LED bulbs outdoors and dry storage spacing to cut prey insects.' },
  ],
  '/fly-control/': [
    { name: 'Locate Breeding Traps', text: 'Check kitchen floor jalis, sink overflow pipes, garbage bins, and damp mop zones.' },
    { name: 'Deep Clean Drain Film', text: 'Recommend or apply drain-safe treatment to strip away organic sludge feeding moth flies.' },
    { name: 'Perimeter & Entry Barrier', text: 'Treat doorway thresholds, bin enclosures, and shaded kitchen corners after food is covered.' },
    { name: 'Airflow & Hygiene Checklist', text: 'Review bin-lid habits, mesh screens, and produce storage to keep fly counts low.' },
  ],
  '/general-pest-control/': [
    { name: 'Room-by-Room Walkthrough', text: 'Inspect kitchen cabinets, bathrooms, balconies, wardrobes, and utility shafts together.' },
    { name: 'Match Method to Zone', text: 'Use odorless gel inside modular kitchens and targeted crevice care around wet drains and wall joints.' },
    { name: 'Neat Low-Odor Application', text: 'Complete the visit cleanly with minimal prep and clear re-entry times for families.' },
    { name: 'Seasonal Prevention Briefing', text: 'Outline monsoon sealing checks and optional quarterly maintenance schedule.' },
  ],
  '/commercial-pest-control/': [
    { name: 'Site Hygiene & Entry Audit', text: 'Map kitchens, dry stores, chutes, cable trays, and rear loading doors before quoting.' },
    { name: 'Off-Hour Service Scheduling', text: 'Plan visits during early mornings, evenings, or closed hours to avoid staff or guest disruption.' },
    { name: 'Food-Safe IPM Application', text: 'Combine odorless gel baits, tamper-proof rodent boxes, and drain-trap care.' },
    { name: 'Service Log & AMC Review', text: 'Deliver written visit sheets and structural gap notes aligned with audit expectations.' },
  ],
  '/annual-maintenance-contract/': [
    { name: 'Baseline Property Inspection', text: 'Assess flat, society, or commercial risk areas and past seasonal infestation patterns.' },
    { name: 'Pick Visit Cadence', text: 'Choose monthly, bi-monthly, or quarterly schedules with clear written inclusions and pricing.' },
    { name: 'Proactive Scheduled Visits', text: 'Our branch desk sends timely reminders and dispatches trained technicians on time.' },
    { name: 'Ongoing Monitoring & Support', text: 'Review logbooks after each visit and address any between-visit sighting quickly.' },
  ],
  '/residential-pest-control/': [
    { name: 'Understand Home Layout', text: 'Discuss flat size (1 RK–4 BHK or bungalow), family members, pets, and active pest sightings.' },
    { name: 'Targeted Kitchen & Room Check', text: 'Examine hinges, fridge backs, wooden door frames, and bed joints without disturbing furniture.' },
    { name: 'Odorless Family-Friendly Treatment', text: 'Apply gel baiting and targeted barriers suited strictly to occupied living spaces.' },
    { name: 'Simple Aftercare Guide', text: 'Explain exact wiping timelines, airing duration, and drain-cap sealing before leaving.' },
  ],
  '/restaurant-hotel-pest-control/': [
    { name: 'Kitchen & Store Inspection', text: 'Check prep counters, cold rooms, drains, garbage areas, and guest dining zones.' },
    { name: 'Zero-Odor Food-Zone Treatment', text: 'Use enclosed gel baiting and mechanical monitoring around stainless steel food equipment.' },
    { name: 'Drain & Fly Control', text: 'Flush floor traps and treat rear entry shutters to break recurring fly cycles.' },
    { name: 'Written Audit Sheet', text: 'Leave clear service logs and hygiene gap pointers after every scheduled visit.' },
  ],
  '/office-shop-pest-control/': [
    { name: 'Identify Pantry & Cable Hotspots', text: 'Check microwave bays, water dispensers, storage closets, and floor wiring ducts.' },
    { name: 'Discreet Low-Odor Service', text: 'Execute gel baiting and sealed traps without disrupting staff or walk-in customers.' },
    { name: 'Entry-Gap Proofing Notes', text: 'Flag shutter rubber strips, glass door gaps, and false-ceiling openings.' },
    { name: 'Flexible Off-Hour Follow-Up', text: 'Set evening or weekend AMC visits matching shop or office timings.' },
  ],
  '/apartment-society-pest-control/': [
    { name: 'Committee Walkthrough', text: 'Survey chambers, stilt parking, shafts, garden sumps, terraces, and garbage rooms.' },
    { name: 'Integrated Common-Area Plan', text: 'Schedule larvicide, chamber misting, fogging, and tamper-resistant rodent boxes.' },
    { name: 'Resident Safety Notice', text: 'Share advance timing and pet/child precautions for the building notice board.' },
    { name: 'Quarterly Trend Check', text: 'Review seasonal spikes around monsoon drainage and update visit frequency.' },
  ],
  '/warehouse-industrial-pest-control/': [
    { name: 'Perimeter & Dock Mapping', text: 'Number external bait stations and mark dock gaps, vents, and raw-material bays.' },
    { name: 'Species-Specific Controls', text: 'Install locked rodent stations, perimeter barriers, and monitoring traps for stored goods.' },
    { name: 'Stacking & Moisture Review', text: 'Advise pallet clearance away from walls for easy inspection and airflow.' },
    { name: 'Compliance Documentation', text: 'Provide dated visit reports and corrective-action notes for management review.' },
  ],
  '/pre-post-construction-termite-treatment/': [
    { name: 'Assess Construction Stage', text: 'Confirm whether the site is open foundation soil, renovation, or an occupied flat.' },
    { name: 'Plan Precision Barrier', text: 'Mark soil trench zones or 6mm skirting drill points spacing cleanly along walls and frames.' },
    { name: 'Calibrated Chemical Injection', text: 'Apply approved anti-termite solution thoroughly and seal drilled points neatly with matching putty.' },
    { name: 'Moisture & Warranty Briefing', text: 'Flag plumbing seepage risks and issue clear written coverage details.' },
  ],
};

export const BLOG_TABLE_FALLBACKS: Record<string, ComparisonTableData> = {
  '/blog/why-cockroach-gel-works-better-than-spray-in-indian-kitchens/': {
    caption: 'Cockroach Gel Baiting vs Grocery Aerosol Sprays in Indian Kitchens',
    headers: ['Factor', 'Odorless Gel Baiting', 'Household Aerosol Spray'],
    rows: [
      ['Kitchen Prep', 'No need to empty utensils', 'Requires emptying shelves & scrubbing'],
      ['Colony Reach', 'Slow-transfer kills hidden nests', 'Kills visible roaches; scatters rest'],
      ['Odor & Fumes', 'Virtually zero odor', 'Strong fumes around spices & gas'],
      ['Duration', 'Stays active for weeks inside hinges', 'Fades rapidly after wiping'],
    ],
  },
  '/blog/early-termite-warning-signs-in-vasai-virar-apartments/': {
    caption: 'Early Termite Signs & Recommended Action in Coastal Apartments',
    headers: ['Warning Sign', 'Typical Location', 'Urgency', 'Right Next Step'],
    rows: [
      ['Thin Mud Tubes', 'Bathroom shaft & skirting joints', 'High', 'Do not scrape blindly; book inspection'],
      ['Hollow Tap Sound', 'Door frames & wardrobe base', 'High', 'Sound-check adjacent rooms & drill barrier'],
      ['Fine Wood Powder', 'Furniture legs & bed boxes', 'Medium–High', 'Confirm termite vs wood-borer species'],
      ['Discarded Wings', 'Window sills after monsoon rain', 'Medium', 'Inspect frame joints & moist walls'],
    ],
  },
  '/blog/bed-bug-inspection-and-two-visit-treatment-explained/': {
    caption: 'Why Two-Visit Bed Bug Treatment Outperforms Single-Visit Sprays',
    headers: ['Stage', 'Timing', 'Primary Target', 'Resident Prep'],
    rows: [
      ['Visit 1 (Deep Treatment)', 'Day 0', 'Live adults, nymphs & mattress seams', 'Hot-wash sheets; 3–4 hrs room airing'],
      ['Hatching Window', 'Days 7–14', 'Hidden eggs missed by contact sprays', 'Monitor seams; avoid shifting furniture'],
      ['Visit 2 (Follow-Up)', 'Days 14–21', 'Newly hatched nymphs before breeding', 'Quick repeat inspection & seam touch-up'],
    ],
  },
  '/blog/rat-and-mouse-entry-proofing-for-flats-and-shops/': {
    caption: 'Common Rodent Entry Gaps & Practical Proofing Fixes',
    headers: ['Entry Point', 'Common Clue', 'Proofing Solution'],
    rows: [
      ['AC Pipe Sleeves', 'Droppings behind indoor unit', 'Stainless steel mesh + waterproof putty'],
      ['Shutter Bottom Gap', 'Gnawed carton edges at night', 'Metal strip brush guard / threshold seal'],
      ['Kitchen Sink Drain', 'Scratches inside under-sink bay', 'Weighted stainless steel jali cover'],
      ['Balcony Utility Shaft', 'Chewed wiring / pipe sleeves', 'Metal mesh closure + locked bait box'],
    ],
  },
  '/blog/monsoon-mosquito-prevention-for-vasai-virar-societies/': {
    caption: 'Monsoon Mosquito Breeding Hotspots in Housing Societies',
    headers: ['Society Hotspot', 'Check Frequency', 'Preventive Action'],
    rows: [
      ['Terrace & Podium Puddles', 'Weekly after rain', 'Clear choked drains & level low tiles'],
      ['Underground Sumps & Tanks', 'Fortnightly', 'Tight lid seal + safe larvicide dosing'],
      ['Stilt Drains & Flower Pots', 'Every 5–7 days', 'Empty trays; flush stagnant water film'],
      ['Shaded Hedges & Corridors', 'Evening schedule', 'Targeted dusk barrier misting'],
    ],
  },
  '/blog/managing-ants-lizards-spiders-and-drain-flies-at-home/': {
    caption: 'Quick Fix Guide for Everyday Household Pests',
    headers: ['Pest', 'Main Trigger', 'First Practical Step'],
    rows: [
      ['Sweet Ants', 'Open sugar jars & damp sink trails', 'Slow-transfer gel bait along active line'],
      ['Drain Flies', 'Slimy biofilm in floor traps', 'Scrub S-bend trap & apply safe flush'],
      ['Wall Lizards', 'Evening bugs near bright white lights', 'Mesh tracks + switch outdoor lights warm'],
      ['Corner Spiders', 'Dusty lofts & undisturbed frames', 'Brush webs first, then light edge care'],
    ],
  },
  '/blog/commercial-pest-control-and-amc-checklist-for-restaurants-offices/': {
    caption: 'Monthly Commercial Pest AMC Checklist for Restaurants & Offices',
    headers: ['Checklist Item', 'Restaurant Kitchen', 'Corporate Office / Shop'],
    rows: [
      ['Odorless Gel Baiting', 'Cook line, dishwash, bar hinges', 'Pantry cabinets & coffee counter'],
      ['Rodent Station Log', 'Dry store, rear dock, bins', 'Server bay, ceiling entry & shutter'],
      ['Drain & Fly Care', 'Floor traps & garbage zone', 'Restroom traps & entry doors'],
      ['Written Documentation', 'Audit-ready dated visit sheet', 'Quarterly AMC trend note'],
    ],
  },
  '/blog/new-flat-move-in-pest-control-nalasopara-naigaon/': {
    caption: 'Ideal Pre-Move-In Pest Control Sequence Before Unpacking',
    headers: ['Order', 'When to Schedule', 'Recommended Service', 'Why It Matters'],
    rows: [
      ['1. Deep Clean Dust', 'After painting & carpentry', 'Sweeping & dry dusting', 'Allows sprays & sealants to bond'],
      ['2. Anti-Termite Check', 'Before modular kitchen install', 'Wood frame & skirting barrier', 'Protects new ply from hidden dampness'],
      ['3. Kitchen Gel & Crevice', '2 days before shifting boxes', 'General pest + cockroach gel', 'Clears paint-phase insects cleanly'],
      ['4. Unpack Smartly', 'Move-in day', 'Discard wet cartons promptly', 'Avoids bringing roach eggs inside'],
    ],
  },
};

export function buildBranchComparisonTable(branchShortName: string, phone: string): ComparisonTableData {
  return {
    caption: `Services Dispatched From Our ${branchShortName} Branch (${phone})`,
    headers: ['Service Category', 'Dispatch Type', 'Typical Prep', 'Hours'],
    rows: [
      ['Cockroach Gel Control', 'Same-day local dispatch', 'No utensil emptying required', '24/7 booking'],
      ['Termite Control (Deemak)', 'Inspection + barrier slot', 'Clear wall skirting lightly', '24/7 booking'],
      ['Bed Bug Treatment (Khatmal)', 'Two-stage scheduled care', 'Hot-wash linens; 3–4 hrs air', '24/7 booking'],
      ['Rat, Mosquito, Bird & Sanitation', 'Same-day / scheduled visit', 'Room-by-room guide on call', 'Mon–Sun 24/7'],
    ],
  };
}

export function buildBranchHowToSteps(branchName: string, phone: string): HowToStepItem[] {
  return [
    { name: `Contact ${branchName}`, text: `Call or WhatsApp ${phone} (open 24/7) with your landmark, flat/shop size, and pest concern.` },
    { name: 'Confirm Arrival Window', text: 'Pick a same-day local slot or a convenient morning, evening, or Sunday family visit.' },
    { name: 'On-Site Inspection & Quote', text: 'Our permanent branch technician inspects hiding zones and confirms exact charges upfront.' },
    { name: 'Targeted Clean Treatment', text: 'Low-odor gel, barrier, or proofing work completed neatly with clear safety guidance.' },
  ];
}
