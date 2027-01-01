import { PageRecord } from '../types/seo';
import { AUTHORITATIVE_EXTERNAL_REFS, BRANCHES, makeImageSpec } from './business';
import { MICRO_LOCALITIES, MICRO_LOCALITY_PHASE, MicroLocalityDef } from './cityMicroLocalities';

function hashText(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function shortParentName(parentCityName: string): string {
  if (parentCityName === 'South & Central Mumbai') return 'Mumbai';
  return parentCityName;
}

function labelIncludesParent(label: string, parentCityName: string): boolean {
  const cleanLabel = label.replace(/\s*\(.*?\)\s*/g, '').trim().toLowerCase();
  const p = parentCityName.toLowerCase();
  if (cleanLabel.includes(p)) return true;
  const parts = p
    .split(/[-&/]/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 4 && s !== 'south' && s !== 'central' && s !== 'mumbai' && s !== 'navi');
  return parts.some((part) => cleanLabel.includes(part));
}

function getPlaceDisplay(label: string, parentCityName: string, forTitle = false): string {
  const cleanLabel = forTitle ? label.replace(/\s*\(.*?\)\s*/g, '').trim() : label;
  if (labelIncludesParent(cleanLabel, parentCityName)) return cleanLabel;
  return `${cleanLabel}, ${shortParentName(parentCityName)}`;
}

function fitSeoTitle(label: string, parentCityName: string): string {
  const cleanLabel = label.replace(/\s*\(.*?\)\s*/g, '').trim();
  const sp = shortParentName(parentCityName);
  const includesParent = labelIncludesParent(cleanLabel, parentCityName);
  const candidates = includesParent
    ? [
        `Pest Control in ${cleanLabel} | All In One Pest Control`,
        `Pest Control ${cleanLabel} | All In One Pest Control`,
        `Pest Control in ${cleanLabel} | All In One`,
        `Pest Control ${cleanLabel} | All In One`,
      ]
    : [
        `Pest Control ${cleanLabel}, ${sp} | All In One`,
        `Pest Control in ${cleanLabel}, ${sp} | All In One`,
        `Pest Control in ${cleanLabel} | All In One Pest Control`,
        `Pest Control in ${cleanLabel} | All In One`,
        `Pest Control ${cleanLabel} | All In One`,
      ];
  for (const c of candidates) {
    if (c.length >= 30 && c.length <= 60) return c;
  }
  const shortLabel = cleanLabel.split(/&|,|\//)[0].trim();
  const shortened = `Pest Control ${shortLabel} | All In One`;
  if (shortened.length <= 60 && shortened.length >= 30) return shortened;
  return shortened.slice(0, 60).trim();
}

function fitMetaDescription(
  loc: MicroLocalityDef,
  branchShort: string,
  branchPhone: string
): string {
  const place = getPlaceDisplay(loc.label, loc.parentCityName);
  const firstLandmark = loc.landmarks.split(',')[0].trim();
  const isCore = loc.dispatchType === 'Same-Day Local Branch Dispatch';
  const mode = isCore ? 'Same-day' : 'Scheduled';
  const htmlLen = (s: string) => s.replace(/&/g, '&amp;').length;
  const c1 = `Pest control in ${place} (${firstLandmark}) for cockroach, termite, bed bug & rodents. ${mode} ${branchShort} desk: ${branchPhone} (24/7).`;
  if (c1.length >= 120 && htmlLen(c1) <= 160) return c1;
  const c2 = `Pest control in ${place} for cockroach, termite, bed bug & rodents. ${mode} via ${branchShort}: ${branchPhone}, open 24/7.`;
  if (c2.length >= 120 && htmlLen(c2) <= 160) return c2;
  const c3 = `Trusted pest control in ${place} (${firstLandmark}). Odorless gel, termite & bed bug care. Call ${branchPhone} (24/7).`;
  if (c3.length >= 120 && htmlLen(c3) <= 160) return c3;
  const c4 = `Pest control in ${place} for cockroach, termite, bed bug & rat removal. Odorless gel & inspection quotes. Call ${branchPhone} (24/7).`;
  if (c4.length >= 120 && htmlLen(c4) <= 160) return c4;
  const padded = `${c2} Call today for an upfront inspection quote.`;
  return padded.slice(0, 156).replace(/\s+\S*$/, '.');
}

function getRegionalToneNote(zone: MicroLocalityDef['regionZone'], parentCity: string): string {
  switch (zone) {
    case 'Vasai-Virar Core':
      return `Because ${parentCity} lies in the coastal Vasai-Virar belt, damp monsoon air and shared society plumbing shafts make repeat sightings common without targeted gel and sealing.`;
    case 'Mira-Bhayandar Belt':
      return `With creek humidity on one side and busy rail-side retail lanes on the other, flats and shops in ${parentCity} benefit from regular moisture-edge checks.`;
    case 'Mumbai Western Suburbs':
      return `High-rise towers, compact modular kitchens, and older co-operative wings across ${parentCity} demand quiet, low-odor methods that fit tight family schedules.`;
    case 'Mumbai Central & Eastern Suburbs':
      return `Dense mixed residential-and-market pockets in ${parentCity} let pests travel quickly between neighbouring units unless hinges, pipe sleeves, and gaps are checked carefully.`;
    case 'Palghar Belt':
      return `Open surroundings, heavier coastal rain, and ground-level storage in ${parentCity} call for solid plinth and woodwork checks before monsoon sets in.`;
    case 'Thane & Metro':
      return `Leafy hills, lakes, and warm evening humidity across ${parentCity} trigger seasonal termite swarming and mosquito spikes around balconies and ground floors.`;
    case 'Maharashtra Regional':
      return `Seasonal heat, monsoon dampness, and growing apartment or industrial belts across ${parentCity} bring steady termite, cockroach, and rodent pressure without timely checks.`;
  }
}

function buildHumanParagraphs(
  loc: MicroLocalityDef,
  branchName: string,
  branchPhone: string,
  h: number
): string[] {
  const isCore = loc.dispatchType === 'Same-Day Local Branch Dispatch';
  const primaryLandmark = loc.landmarks.split(',')[0].trim();
  const shortPest = (raw: string | undefined, fallback: string) => {
    const t = (raw || fallback)
      .toLowerCase()
      .replace(/inspection\s*&\s*clearance|wood\s*&\s*soil\s*barrier|gel\s*baiting|entry\s*proofing|treatment|control|management|fogging|services?/gi, '')
      .replace(/\s+/g, ' ')
      .trim();
    return t || fallback;
  };
  const pestA = shortPest(loc.commonPests[0], 'kitchen cockroaches');
  const pestB = shortPest(loc.commonPests[1], 'termites');
  const pestC = shortPest(loc.commonPests[2], 'rodents');
  const place = getPlaceDisplay(loc.label, loc.parentCityName);
  const includesParent = labelIncludesParent(loc.label, loc.parentCityName);
  const placeParen = includesParent ? loc.label : `${loc.label} (${shortParentName(loc.parentCityName)})`;
  const zoneNote = getRegionalToneNote(loc.regionZone, shortParentName(loc.parentCityName));

  const openers = [
    `If you live or run a shop around ${loc.landmarks} in ${placeParen}, you already know how fast changing seasons and shared walls turn a small pest sighting into a daily headache. We care for ${loc.housingProfile} across ${loc.label} with calm, inspection-first service.`,
    `Families, society committees, and business owners in ${loc.label}—especially near ${loc.landmarks}—usually call us after grocery sprays stop working. Inside ${loc.housingProfile}, our crew looks for the real hiding spots first instead of filling rooms with harsh fumes.`,
    `Around ${primaryLandmark} and the side lanes of ${place}, most calls come from ${loc.housingProfile}. ${loc.localClimateNote} Our technicians arrive with low-odor treatments suited for occupied flats and active workplaces.`,
    `Whether you have just shifted into a flat near ${primaryLandmark} or lived in ${loc.label} for years, keeping pests out takes practical local experience. We work inside ${loc.housingProfile}, tracing dampness, wood-frame joints, and drain gaps before applying anything.`,
    `Living near ${loc.landmarks} in ${loc.label} is convenient—though ${pestA} and ${pestB} quietly slip through plumbing risers and boundary seams. Supported by ${branchName}, we look after ${loc.housingProfile} cleanly with honest upfront quotes.`,
    `People searching for pest control in ${loc.label} often tell us the same story: cockroaches return two weeks after a quick spray. Inside ${loc.housingProfile} near ${primaryLandmark}, lasting relief comes from checking sinks, hinges, and cracks properly the first time.`,
    `In everyday homes and shops across ${placeParen}, pests rarely appear by accident. ${zoneNote} That is why our visits around ${loc.landmarks} start with a slow, torch-lit inspection rather than rushing straight to spraying.`,
    `Busy mornings near ${primaryLandmark} leave little patience for moving every utensil out of your kitchen. Across ${loc.housingProfile} in ${loc.label}, we focus on quiet, neat control for ${pestA}, ${pestB}, and ${pestC} tailored to how your family actually lives.`,
    `From ground-floor shops to upper-floor wings around ${loc.landmarks}, property owners in ${loc.label} rely on straight answers and clean execution. We diagnose why ${pestA} or ${pestB} keep returning inside ${loc.housingProfile} before quoting a single rupee.`,
    `A small patch of mud on a bathroom doorframe or a few roaches behind the fridge in ${loc.label} is usually an early warning sign. Covering ${loc.housingProfile} near ${primaryLandmark}, our team handles pest concerns early before repair bills grow.`,
    `When neighbours share kitchen shafts and common balconies in ${placeParen}, one untreated pocket quickly spreads pests next door. Our crew works thoughtfully across ${loc.housingProfile} near ${loc.landmarks} to break that cycle.`,
    `No two flats in ${loc.label} behave the same way—a sunlit top-floor home near ${primaryLandmark} faces different pests than a damp ground-level room. We inspect ${loc.housingProfile} individually and explain every finding in plain English, Hindi, or Marathi.`,
    `Across ${loc.label}, pest problems rarely start with uncleanliness—pipe joints, grocery cartons, and shifting ${shortParentName(loc.parentCityName)} seasons carry insects indoors. We inspect ${loc.housingProfile} near ${primaryLandmark} calmly and treat only what is actually active.`,
    `Property owners near ${primaryLandmark} in ${placeParen} call our team when they want clear answers instead of sales talk. We walk through kitchens, wardrobes, and utility corners across ${loc.housingProfile} before sharing an upfront quote.`,
    `If ants, roaches, or mud trails keep reappearing around ${loc.landmarks}, quick surface sprays rarely reach where colonies breed. Our ${branchName} crew serves ${loc.housingProfile} in ${loc.label} with methodical, low-odor care.`,
  ];

  const middles = [
    `${loc.localClimateNote} Instead of drenching every wall with the same strong liquid, we place odorless gel bait dots inside kitchen cabinet hinges, tap door frames for hidden termites, and flag likely rodent entry gaps plainly.`,
    `Most repeat pest trouble in ${loc.label} starts when aerosol sprays only scatter colonies deeper behind fridges, gas pipes, or bed joints. Slow-transfer gel baiting for ${pestA}, precision drill-fill-seal wood barriers, and two-stage bed bug follow-ups solve the root colony.`,
    `In lived-in homes and active shops around ${loc.label}, minimal disruption matters as much as control. Standard cockroach gel requires no utensil emptying; for termite or bed bug work we give clear safe re-entry hours before starting.`,
    `Straightforward pest care should feel honest from minute one. After inspecting sinks, electrical conduit gaps, wardrobe backs, and balcony sills in your ${loc.label} unit, we tell you what is genuinely active and complete the job without greasy wall marks.`,
    `Small details decide whether pests stay away. Alongside treating ${pestA} and ${pestB}, our technicians point out missing drain jalis, wet plywood skirting, or open AC sleeves around ${primaryLandmark} so you can keep rooms protected long after our visit.`,
    `Parents and pet owners in ${loc.label} often worry about chemical smell. We keep living rooms comfortable by separating food-zone gel baits from structural crack treatments—using low-odor products strictly where pests hide.`,
    `For shopkeepers, clinics, and offices near ${loc.landmarks}, daytime smells or messy floors are never an option. We schedule quiet early-morning, evening, or Sunday visits around your hours and leave simple hygiene notes for staff.`,
    `Wood damage from ${pestB} rarely shows on the surface until frames sound hollow. Checking lower skirting, bathroom door bottoms, and storage cabinets in ${loc.label} early helps protect expensive modular kitchens and wardrobes.`,
    `If you notice ${pestC} or droppings near kitchen corners or false ceilings, poison alone creates bad odors inside walls. We combine entry-gap proofing guidance with safe traps or locked bait boxes suited to ${loc.label} layouts.`,
    `Over-spraying rarely beats smart placement. Our crew maps warm motors, damp under-sink corners, and quiet loft edges inside ${loc.housingProfile}, applying measured doses right where pests travel and nest.`,
    `In ${loc.label}, recurring ${pestA} and ${pestB} issues usually respond faster to steady observation than heavy fogging. By marking active droppings, egg capsules, and wood-dust trails first, we protect living areas cleanly.`,
    `Every ${loc.housingProfile} layout around ${primaryLandmark} has distinct blind spots—under dishwashers, behind electrical boxes, and along terrace doors. Checking those quietly keeps your home fresher for longer.`,
  ];

  const closings = [
    isCore
      ? `Because ${loc.label} sits right inside our core ${loc.parentCityName} branch belt, technicians dispatch straight from ${branchName} (${branchPhone})—open Monday to Sunday, 24/7, with no outstation extras.`
      : `Visits in ${loc.label} run cleanly on Priority Scheduled Dispatch via ${branchName} (${branchPhone}), open 24/7 for weekday mornings, post-work evenings, and Sunday family slots.`,
    isCore
      ? `Call or WhatsApp ${branchName} on ${branchPhone} anytime for same-day arrival near ${primaryLandmark}. Fieldwork is overseen personally by sole owner Mr. Vivek Kumar Jha (Est. 2019 · UDYAM-MH-17-0196761) with zero sub-contracting.`
      : `Ring or message ${branchName} on ${branchPhone} to lock a punctual slot in ${loc.label}. Every job is supervised directly by sole owner Mr. Vivek Kumar Jha (Est. 2019 · UDYAM-MH-17-0196761) without middlemen.`,
    `${loc.localTip} Whenever you want an honest inspection or upfront quote in ${loc.label}, reach ${branchName} anytime on ${branchPhone} (Call or WhatsApp, 24/7).`,
    `Whether it is a 1 RK rental, family 2 BHK, housing society wing, or shopfront in ${loc.label}, we confirm exact charges before lifting a tool. Call ${branchName} at ${branchPhone}—available 24/7.`,
    `You get our own permanent technicians, clear safety instructions, and straightforward follow-up advice on every ${loc.label} booking. Save ${branchPhone} (${branchName}) for quick help anytime.`,
    isCore
      ? `Living close to our ${branchName} desk means quicker callbacks and easy follow-up visits across ${loc.label}. Speak directly with our local team on ${branchPhone}, open day and night.`
      : `Our route crew covers ${loc.label} reliably on pre-confirmed timings so you never wait around all afternoon. Book directly with ${branchName} on ${branchPhone}.`,
    `Keep your ${loc.label} home or workplace calm and pest-free without strong fumes or confusing hidden fees. Reach ${branchName} directly at ${branchPhone} for a friendly chat and inspection quote.`,
    `Good pest control leaves you with peace of mind, not extra chores. Contact ${branchName} on ${branchPhone} (Mon–Sun, 24/7) to plan a neat, well-timed visit around ${primaryLandmark}.`,
    `Our technicians explain every step inside ${loc.label} before starting, leave work areas tidy, and share practical maintenance notes after finishing. Speak directly to ${branchName} at ${branchPhone} anytime.`,
    `For one-time relief or scheduled society upkeep near ${primaryLandmark}, ${branchName} gives you punctual arrivals and transparent pricing. Call or WhatsApp ${branchPhone} (open 24/7).`,
  ];

  const localInsights = [
    `Around ${primaryLandmark}, ${loc.label} buildings mostly consist of ${loc.housingProfile}. ${loc.localClimateNote} Because pests like ${pestA} and ${pestB} exploit hairline tile joints, drain collars, and wooden skirting, our visit starts by pinpointing real entry paths first.`,
    `If your property sits near ${loc.landmarks}, expect recurring pressure from ${pestA}, ${pestB}, and ${pestC}. ${loc.localClimateNote} ${loc.localTip}`,
    `Across ${loc.housingProfile} in ${loc.label}, we see different patterns depending on floor height and shade—ground-level units near ${primaryLandmark} face more ${pestB} and ${pestC}, while upper floors battle ${pestA} traveling through shared kitchen ducts.`,
    `${loc.localClimateNote} Inside ${loc.housingProfile} across ${loc.label}, combining targeted low-odor control with simple structural tips works better than repeated spraying: ${loc.localTip}`,
    `Homeowners and society committees around ${loc.landmarks} frequently ask why pests return soon after DIY sprays. The reason is usually hidden moisture and colony pockets—${pestA} cluster inside warm hinge joints while ${pestB} stay tucked behind wet wood frames.`,
    `Serving ${loc.housingProfile} near ${primaryLandmark} teaches you what actually lasts in ${loc.label}. ${loc.localClimateNote} We focus on sealing key entry points alongside measured baiting so ${pestA} and ${pestC} stay under control.`,
    `What sets ${loc.label} apart locally? Around ${loc.landmarks}, ${loc.housingProfile} sit close to active drains and changing monsoon moisture. ${loc.localTip}`,
    `Whether managing a family flat, clinic, or ground-floor shop near ${primaryLandmark}, keeping ${pestA}, ${pestB}, and ${pestC} away calls for practical local maintenance. ${loc.localClimateNote}`,
    `Looking closely at ${loc.housingProfile} around ${loc.landmarks} reveals how quickly ${pestA} and ${pestB} exploit damp plaster or warm appliance backs. Practical inspection catches those spots early before infestations spread.`,
    `Across ${place}, seasonal shifts quickly change which pests move indoors—from monsoon termites near ${primaryLandmark} to dry-month rodents and ants. ${loc.localTip}`,
  ];

  return [
    openers[(hashText(`${loc.url}|op3`) + h) % openers.length],
    localInsights[(hashText(`${loc.url}|in3`) + h) % localInsights.length],
    middles[(hashText(`${loc.url}|md3`) + h) % middles.length],
    closings[(hashText(`${loc.url}|cl3`) + h) % closings.length],
  ];
}

function buildLocalityFaqs(
  loc: MicroLocalityDef,
  branchName: string,
  branchPhone: string,
  h: number
): { question: string; answer: string }[] {
  const isCore = loc.dispatchType === 'Same-Day Local Branch Dispatch';
  const firstLandmark = loc.landmarks.split(',')[0].trim();
  const place = getPlaceDisplay(loc.label, loc.parentCityName);
  const pestList = loc.commonPests.join(', ').toLowerCase();

  const q1Variants = [
    {
      question: `Who provides reliable pest control in ${place}?`,
      answer: `All In One Pest Control (Est. 2019, sole owner Mr. Vivek Kumar Jha, Udyam ${'UDYAM-MH-17-0196761'}) covers ${place}—including ${loc.landmarks}—24/7 via ${branchName} on ${branchPhone}.`,
    },
    {
      question: `Which local pest control team serves ${place} near ${firstLandmark}?`,
      answer: `Our permanent crew at ${branchName} (${branchPhone}) handles homes, societies, and commercial properties across ${loc.landmarks} in ${place} under sole owner Mr. Vivek Kumar Jha (Est. 2019).`,
    },
    {
      question: `Is 24/7 pest control available in ${loc.label} for flats and shops?`,
      answer: `Yes. ${branchName} coordinates day, evening, and Sunday pest control slots across ${place} (${firstLandmark} belt) on ${branchPhone}, with zero third-party outsourcing.`,
    },
    {
      question: `How can I book trusted pest control in ${place}?`,
      answer: `Call or WhatsApp ${branchName} directly at ${branchPhone} with your landmark near ${firstLandmark}, flat or shop size, and pest concern for a clear inspection quote.`,
    },
  ];

  const q2Variants = [
    {
      question: `How quickly can a technician reach ${loc.label} near ${firstLandmark}?`,
      answer: isCore
        ? `Because ${loc.label} sits in our core ${branchName} belt, same-day arrival near ${firstLandmark} is normally available via ${branchPhone}.`
        : `${loc.label} runs on Priority Scheduled Dispatch from ${branchName} (${branchPhone}) with pre-confirmed morning, evening, or Sunday arrival slots.`,
    },
    {
      question: `Do you offer same-day or weekend pest visits in ${loc.label}?`,
      answer: isCore
        ? `Yes, same-day, evening, and Sunday appointments are regularly open across ${loc.landmarks} from ${branchName} on ${branchPhone}.`
        : `We confirm punctual weekday morning, post-work evening, and Sunday slots across ${loc.landmarks} through ${branchName} (${branchPhone}).`,
    },
    {
      question: `What arrival window should I expect in ${loc.label}?`,
      answer: isCore
        ? `Local dispatch from ${branchName} lets us reach most ${loc.label} societies the same day once you confirm on ${branchPhone}.`
        : `When booking ${loc.label} via ${branchPhone}, our route coordinator locks a clear time window so you never wait around all day.`,
    },
  ];

  const q3Variants = [
    {
      question: `Do I need to empty kitchen cabinets for cockroach treatment in ${loc.label}?`,
      answer: `Standard odorless gel baiting inside ${loc.housingProfile} requires no utensil emptying—just cover cooked food and keep sink corners dry for a few hours.`,
    },
    {
      question: `Will pest control leave a strong smell inside my ${loc.label} apartment?`,
      answer: `Kitchen cockroach gel and termite spot baits have virtually no smell. If bed bug or heavy crevice spraying is required, we confirm a simple 3–4 hour airing plan upfront.`,
    },
    {
      question: `How should I prepare my ${loc.label} flat before the technician arrives?`,
      answer: `For gel care, simply wipe greasy sink edges dry. For bed bug or termite work near ${firstLandmark}, pull light items off bed skirts or wooden door frames beforehand.`,
    },
  ];

  const q4Variants = [
    {
      question: `What does pest control cost in ${place}?`,
      answer: `Pricing depends on property size (1 RK, 1–3 BHK, villa, or shop sq. ft.), pest species (${pestList}), and visit count needed. We confirm an upfront quote before starting.`,
    },
    {
      question: `How are pest control charges calculated for ${loc.label} homes and shops?`,
      answer: `Rates reflect area sq. ft. and exact treatment scope—single-visit gel baiting costs differently from drill-fill-seal termite work or two-stage bed bug visits. Inspection quotes are transparent.`,
    },
    {
      question: `Do you offer society or commercial AMC plans in ${loc.label}?`,
      answer: `Yes, housing societies, clinics, cafes, and offices across ${loc.landmarks} can book quarterly or monthly AMC visits with dated service sheets via ${branchPhone}.`,
    },
  ];

  const q5Variants = [
    {
      question: `Are your treatments safe for kids, elders, and pets in ${loc.label}?`,
      answer: `Yes, when room-by-room ventilation advice is followed. Low-odor gels stay tucked strictly inside cabinet hinges, away from children and pets around ${loc.label} homes.`,
    },
    {
      question: `When can my family use the treated rooms in ${loc.label} again?`,
      answer: `Gel-treated kitchens stay usable right away. After termite drilling or two-visit bed bug care inside ${loc.housingProfile}, plan 2–4 hours of fresh air before normal use.`,
    },
    {
      question: `Do you use strong-smelling chemicals inside occupied ${loc.label} homes?`,
      answer: `We prioritize CIB&RC-approved low-odor gel baits and measured crack applications around ${firstLandmark}, reserving wet treatments strictly for targeted structural spots with clear re-entry times.`,
    },
  ];

  const q6Variants = [
    {
      question: `Which pests and landmarks are covered around ${loc.label}?`,
      answer: `We treat ${pestList}, bird netting, and sanitation across ${loc.landmarks}. Tip: ${loc.localTip}`,
    },
    {
      question: `What local pest issue is most common around ${firstLandmark}, ${loc.label}?`,
      answer: `${loc.localClimateNote} Regular checks across ${loc.landmarks} help stop ${pestList} early before woodwork or kitchen hygiene suffers.`,
    },
    {
      question: `Can I combine multiple pest services in one visit in ${loc.label}?`,
      answer: `Yes. Many ${loc.housingProfile} owners around ${firstLandmark} pair cockroach gel with termite checks, rodent proofing, or balcony pigeon netting in a single scheduled slot.`,
    },
  ];

  const q1 = q1Variants[hashText(`${loc.url}|q1b`) % q1Variants.length];
  const q2 = q2Variants[hashText(`${loc.url}|q2b`) % q2Variants.length];
  const q3 = q3Variants[hashText(`${loc.url}|q3b`) % q3Variants.length];
  const q4 = q4Variants[hashText(`${loc.url}|q4b`) % q4Variants.length];
  const q5 = q5Variants[hashText(`${loc.url}|q5b`) % q5Variants.length];
  const q6 = q6Variants[hashText(`${loc.url}|q6b`) % q6Variants.length];

  return hashText(`${loc.url}|ord`) % 2 === 0 ? [q1, q2, q4, q3, q5, q6] : [q1, q4, q2, q6, q3, q5];
}

const SIBLINGS_BY_CITY: Record<string, MicroLocalityDef[]> = {};
for (const loc of MICRO_LOCALITIES) {
  (SIBLINGS_BY_CITY[loc.parentCityId] = SIBLINGS_BY_CITY[loc.parentCityId] || []).push(loc);
}

export const LOCALITY_PAGES: PageRecord[] = MICRO_LOCALITIES.map((loc, idx) => {
  const branch = BRANCHES[loc.primaryBranchId];
  const h = hashText(`${loc.url}|${loc.label}|${idx}`);
  const firstLandmark = loc.landmarks.split(',')[0].trim();
  const landmarkTokens = loc.landmarks
    .split(/,|&/)
    .map((s) => s.replace(/\(.*?\)/g, '').trim())
    .filter((s) => s.length >= 3 && s.length <= 40);

  const siblings = (SIBLINGS_BY_CITY[loc.parentCityId] || []).filter((s) => s.url !== loc.url);
  let neighborLinks: MicroLocalityDef[] = [];
  if (loc.parentCityId === 'maharashtra' && siblings.length > 0) {
    neighborLinks = [...siblings]
      .sort((a, b) => {
        const da = (a.lat - loc.lat) ** 2 + (a.lng - loc.lng) ** 2;
        const db = (b.lat - loc.lat) ** 2 + (b.lng - loc.lng) ** 2;
        return da - db;
      })
      .slice(0, 5);
  } else {
    neighborLinks = siblings.slice(idx % Math.max(1, siblings.length), (idx % Math.max(1, siblings.length)) + 5);
    if (neighborLinks.length < 5 && siblings.length > 0) {
      for (const s of siblings) {
        if (neighborLinks.length >= 5) break;
        if (!neighborLinks.some((n) => n.url === s.url)) neighborLinks.push(s);
      }
    }
  }
  const neighborListText =
    neighborLinks.length > 0
      ? neighborLinks.slice(0, 3).map((n) => n.label).join(', ')
      : loc.parentCityName;

  const place = getPlaceDisplay(loc.label, loc.parentCityName);
  const includesParent = labelIncludesParent(loc.label, loc.parentCityName);
  const shortParent = shortParentName(loc.parentCityName);
  const placeParen = includesParent ? loc.label : `${loc.label} (${shortParent})`;

  const primaryImage = makeImageSpec(
    loc.imageKey,
    `pest-control-${loc.url.replace(/^\/pest-control-|\/$/g, '')}.webp`,
    `All In One Pest Control technician providing residential and commercial service in ${place}`,
    `${loc.dispatchType} covering ${loc.label} (${firstLandmark}), ${shortParent}.`
  );

  const paragraphs = buildHumanParagraphs(loc, branch.name, branch.phone, h);

  const h2A = [
    `Local Pest Control in ${placeParen} — Inspection First`,
    `Handling Everyday Pests Across ${place}`,
    `Why Homes & Shops in ${loc.label} Choose Targeted Pest Care`,
    `Practical Pest Protection Tailored to ${loc.label} Buildings`,
    `Quiet, Low-Odor Pest Service Around ${firstLandmark}, ${loc.label}`,
    `Honest Home & Society Pest Care in ${loc.label}`,
    `How We Solve Common Infestations in ${loc.label} Flats & Shops`,
    `Straightforward Pest Relief Across ${place}`,
  ][hashText(`${loc.url}|h2a`) % 8];

  const leadSummary = [
    `Inspection-first residential, society, and shop pest control in ${place} (${loc.landmarks}) — ${loc.dispatchType.toLowerCase()} from ${branch.name} on ${branch.phone}.`,
    `Low-odor cockroach gel, termite, bed bug, and rodent care across ${place}. Covering ${loc.landmarks} 24/7 via ${branch.name} (${branch.phone}).`,
    `Trusted local pest relief for ${loc.housingProfile} around ${firstLandmark} in ${place}. Call ${branch.name}: ${branch.phone} (Mon–Sun, 24/7).`,
    `Safe home and commercial IPM across ${loc.landmarks}, ${place}, backed by ${branch.name} (${branch.phone}) with clear upfront inspection quotes.`,
    `24/7 pest control around ${firstLandmark} in ${place} — zero harsh fumes, permanent crew, and honest quotes via ${branch.name} (${branch.phone}).`,
    `Dedicated pest protection for ${loc.housingProfile} across ${place}. Book same-day or scheduled slots at ${branch.phone} (${branch.name}).`,
  ][hashText(`${loc.url}|lead`) % 6];

  const aeoDirectAnswer = [
    `All In One Pest Control serves ${place} (${loc.landmarks}) 24/7 via ${loc.dispatchType.toLowerCase()} from ${branch.name} (${branch.phone}). Established 2019 by sole owner Mr. Vivek Kumar Jha (Udyam: UDYAM-MH-17-0196761), treatments focus on ${loc.commonPests.join(', ').toLowerCase()}, plus bird netting and sanitation.`,
    `For pest control in ${place}, call All In One Pest Control at ${branch.phone} (${branch.name}, open 24/7). Covering ${loc.landmarks}, our team handles ${loc.housingProfile} with inspection-led low-odor gel, termite drilling, two-visit bed bug care, and rodent proofing.`,
    `Homes and shops near ${firstLandmark} in ${place} receive ${loc.dispatchType.toLowerCase()} from All In One Pest Control (${branch.name}, ${branch.phone}). ${loc.localClimateNote} Every booking is quoted upfront before work begins.`,
    `Operating since 2019 (UDYAM-MH-17-0196761), All In One Pest Control dispatches permanent technicians to ${place}—covering ${loc.landmarks}—for cockroach, termite, bed bug, rat, mosquito, bird netting, and sanitation needs on ${branch.phone}.`,
    `Looking for safe pest control in ${place}? ${branch.name} (${branch.phone}) serves ${loc.housingProfile} around ${loc.landmarks} 24/7. Local advice: ${loc.localTip}`,
    `All In One Pest Control covers ${loc.landmarks} in ${place} via ${loc.dispatchType.toLowerCase()} (${branch.phone}). Led directly by Vivek Kumar Jha, we prioritize odorless solutions suited for occupied families, societies, and commercial spaces.`,
  ][hashText(`${loc.url}|aeo2`) % 6];

  const coverageParagraphs = [
    `Our trained local crew covers ${loc.landmarks} in ${loc.label} without third-party contractors, alongside neighboring pockets including ${neighborListText}.`,
    `Bookings around ${firstLandmark} and ${neighborListText} are coordinated directly through ${branch.name} so arrival times stay reliable across ${loc.parentCityName}.`,
    `Whether your property sits right beside ${firstLandmark} or near ${neighborListText}, our own permanent staff handles inspection, treatment, and clear after-care notes.`,
    `Alongside ${loc.landmarks}, our route schedule smoothly links ${loc.label} with nearby ${neighborListText} homes, housing societies, and ground-floor commercial units.`,
    `Residents across ${loc.label} (${loc.lat.toFixed(4)}°N, ${loc.lng.toFixed(4)}°E) and surrounding ${neighborListText} lanes call ${branch.phone} directly for transparent upfront inspection quotes.`,
    `No call centers or random freelancers—our ${branch.shortName} team covers ${loc.landmarks} plus nearby ${neighborListText} on pre-confirmed weekday, evening, or Sunday slots.`,
  ];

  const h2B = [
    `Coverage Across ${loc.label} & Nearby ${shortParent} Pockets`,
    `Reaching ${firstLandmark}, ${loc.label} & Surrounding Lanes`,
    `Local Route Coverage Around ${loc.label}`,
    `Serving ${loc.label} & Adjacent ${shortParent} Societies`,
    `Nearby Service Belt Connected to ${loc.label}`,
    `Direct Technician Dispatch for ${loc.label} Homes & Shops`,
  ][hashText(`${loc.url}|h2b`) % 6];

  const howToSteps = [
    {
      name: h % 2 === 0 ? `Share ${loc.label} Location Details` : `Quick Call or WhatsApp Triage`,
      text: `Send your building/landmark near ${firstLandmark} in ${loc.label}, property size, and pest issue on ${branch.phone}.`,
    },
    {
      name: h % 2 === 0 ? `Room-by-Room Inspection` : `On-Site Pest Inspection`,
      text: `Check kitchen hinges, under-sink drains, wooden door frames, and bed seams inside your ${loc.label} unit.`,
    },
    {
      name: h % 2 === 0 ? `Transparent Scope & Quote` : `Upfront Pricing Confirmation`,
      text: `Review active nesting found across ${loc.housingProfile} and confirm exact charges before treatment begins.`,
    },
    {
      name: h % 2 === 0 ? `Species-Specific Low-Odor Care` : `Targeted Treatment Execution`,
      text: `Apply odorless gel dots, 6mm termite drilling barriers, bed bug steam/residual care, or rodent proofing cleanly.`,
    },
    {
      name: h % 2 === 0 ? `Family & Pet Safety Notes` : `Re-Entry & Ventilation Guide`,
      text: `Get plain-language airing windows and wiping timelines matched to occupied ${loc.label} flats and workplaces.`,
    },
    {
      name: h % 2 === 0 ? `Local Prevention Checklist` : `Follow-Up & Hygiene Advice`,
      text: `Practical guidance: ${loc.localTip}`,
    },
  ];

  const comparisonTable = {
    caption: `Common Pest Control Treatments & Prep Guide for ${place}`,
    headers: ['Treatment', 'Method Used', 'Kitchen / Room Prep', 'Typical Re-Entry'],
    rows: [
      ['Cockroach Control (Kitchen)', 'Odorless delayed-transfer gel dots', 'No utensil emptying needed', 'Immediate use'],
      ['Termite Control (Deemak)', '6mm drill-fill-seal barrier & wood care', 'Shift small floor items away', '2–3 hrs ventilation'],
      ['Bed Bug Control (Khatmal)', 'Two-visit seam, frame & crevice care', 'Wash linen hot; leave mattresses accessible', '3–4 hrs ventilation'],
      ['Rat / Rodent Control (Chuha)', 'Mesh entry proofing & locked bait boxes', 'Keep floor edges reachable', 'Immediate use'],
      ['Mosquito & General Pest', 'Drain larvicide + perimeter spray', 'Cover food & aquarium tops', '1–2 hrs light airing'],
      ['Bird Netting & Sanitation', 'HDPE pigeon net + ULV surface mist', 'Clear balcony floor plants', '30–60 mins'],
    ],
  };

  const primaryKw = includesParent ? `Pest Control ${loc.label}` : `Pest Control ${loc.label} ${shortParent}`;
  const secondaryKeywords = Array.from(
    new Set([
      `Pest Control ${loc.label}`,
      `Pest Control in ${loc.label}`,
      ...(includesParent ? [] : [`Pest Control ${loc.label} ${shortParent}`]),
      `Pest Control Services ${loc.label}`,
      `Cockroach Pest Control ${loc.label}`,
      `Termite Control ${loc.label}`,
      `Deemak Treatment ${loc.label}`,
      `Bed Bug Treatment ${loc.label}`,
      `Khatmal Control ${loc.label}`,
      `Rat Rodent Control ${loc.label}`,
      `Chuha Control ${loc.label}`,
      `Mosquito Control ${loc.label}`,
      `Bird Control Pigeon Net ${loc.label}`,
      `Sanitation Service ${loc.label}`,
      `Residential Pest Control ${loc.label}`,
      `Commercial Pest Control ${loc.label}`,
      `Odorless Pest Control ${loc.label}`,
      `Best Pest Control ${loc.label}`,
      ...landmarkTokens.slice(0, 5).map((lm) => `Pest Control ${lm}`),
    ])
  );

  const kwPlace = includesParent ? loc.label : `${loc.label} ${shortParent}`;
  const longTailKeywords = [
    `best pest control service in ${kwPlace} near me`,
    `odorless cockroach gel treatment in ${kwPlace}`,
    `anti termite treatment in ${loc.label} near ${firstLandmark}`,
    `2-visit bed bug treatment in ${kwPlace}`,
    `rat and rodent control service in ${loc.label}`,
    `24/7 pest control near ${firstLandmark} ${shortParent}`,
  ];

  const internalLinks = [
    { label: `All ${loc.parentCityName} Pest Control Areas`, url: loc.parentCityUrl },
    { label: `${branch.shortName} Branch Office`, url: `/branches/${loc.primaryBranchId}/` },
    ...neighborLinks.map((n) => ({ label: `Pest Control ${n.label}`, url: n.url })),
    { label: 'Cockroach Gel Control', url: '/cockroach-pest-control/' },
    { label: 'Termite Control', url: '/termite-control/' },
    { label: 'Bed Bug Treatment', url: '/bed-bug-pest-control/' },
    { label: 'Rat & Rodent Control', url: '/rat-rodent-control/' },
    { label: 'Bird Control & Pigeon Net', url: '/bird-control-service/' },
    { label: 'Sanitation Service', url: '/sanitation-service/' },
    { label: 'All Service Areas Directory', url: '/service-areas/' },
  ];

  const seenUrls = new Set<string>();
  const dedupLinks = internalLinks.filter((lnk) => {
    if (lnk.url === loc.url || seenUrls.has(lnk.url)) return false;
    seenUrls.add(lnk.url);
    return true;
  });

  return {
    pageNumber: 200 + idx,
    phase: MICRO_LOCALITY_PHASE,
    title: `Pest Control ${loc.label}`,
    url: loc.url,
    seoTitle: fitSeoTitle(loc.label, loc.parentCityName),
    metaDescription: fitMetaDescription(loc, branch.shortName, branch.phone),
    primaryKeyword: primaryKw,
    secondaryKeywords,
    longTailKeywords,
    h1: `Pest Control in ${place} — Safe Home & Shop Service`,
    leadSummary,
    aeoDirectAnswer,
    sections: [
      {
        h2: h2A,
        paragraphs,
        h3Sections: [
          {
            h3: h % 2 === 0 ? `Key Pests Handled in ${loc.label}` : `Most Requested Treatments in ${loc.label}`,
            body:
              h % 2 === 0
                ? `Inside ${loc.housingProfile} around ${loc.landmarks}, residents call us most often for:`
                : `Across ${loc.landmarks}, our ${loc.label} visits focus heavily on:`,
            bullets: loc.commonPests,
          },
          {
            h3: h % 2 === 0 ? `Local Prevention Tip for ${loc.label}` : `Quick Advice Around ${firstLandmark}`,
            body: loc.localTip,
          },
        ],
      },
      {
        h2: h2B,
        paragraphs: [coverageParagraphs[hashText(`${loc.url}|cov`) % coverageParagraphs.length]],
        h3Sections: [
          {
            h3: `${branch.shortName} Desk for ${loc.label}`,
            body: `${branch.name} (${branch.address}) — Call or WhatsApp ${branch.phone} anytime (24/7).`,
          },
        ],
      },
    ],
    howToSteps,
    comparisonTable,
    eeatNotes: [
      `Direct service under sole owner Mr. Vivek Kumar Jha (Est. 2019 · UDYAM-MH-17-0196761).`,
      `Verified local branch coordination: ${branch.name} (${branch.phone}).`,
      `Accurate GPS geo-targeting for ${place} (${loc.lat.toFixed(4)}, ${loc.lng.toFixed(4)}).`,
      `Honest upfront inspection quotes with zero unrealistic "lifetime" claims.`,
    ],
    technicalSeoNotes: [
      `Canonical URL: https://allinonepestcontrols.in${loc.url}`,
      `Schema: BreadcrumbList (4-level) + Service + LocalBusiness + HowTo + Table + FAQPage + SpeakableSpecification`,
    ],
    images: [primaryImage],
    internalLinks: dedupLinks,
    externalReferences: [
      loc.regionZone === 'Vasai-Virar Core'
        ? AUTHORITATIVE_EXTERNAL_REFS.vvcmc
        : AUTHORITATIVE_EXTERNAL_REFS.whoIpm,
    ],
    faqs: buildLocalityFaqs(loc, branch.name, branch.phone, h),
    primaryBranchId: loc.primaryBranchId,
    availabilityNote: `${loc.dispatchType} · ${loc.parentCityName} · ${branch.phone} (24/7)`,
    schemaType: 'Service',
    locationMeta: {
      cityOrArea: place,
      regionZone: loc.regionZone,
      dispatchType: loc.dispatchType,
      nearestBranchLabel: `${branch.name} (${branch.phone})`,
      localFactors: [loc.housingProfile, loc.localClimateNote, loc.localTip],
      commonPests: loc.commonPests,
      parentCityName: loc.parentCityName,
      parentCityUrl: loc.parentCityUrl,
    },
  };
});
