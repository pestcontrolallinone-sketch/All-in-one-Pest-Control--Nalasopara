import { BRANCHES, BUSINESS } from './business';

export type BranchId = 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
export type BookingCategory = 'residential' | 'commercial';

export interface AreaChatContext {
  cityOrArea?: string;
  dispatchType?: string;
  regionZone?: string;
  primaryBranchId?: BranchId;
  commonPests?: string[];
  pageTitle?: string;
}

export interface DetectedAreaInfo {
  areaName: string;
  branchId: BranchId;
  dispatchType: 'Same-Day Local Branch Dispatch' | 'Priority Scheduled Dispatch';
}

interface AreaRule {
  pattern: RegExp;
  areaName: string;
  branchId: BranchId;
  dispatchType: 'Same-Day Local Branch Dispatch' | 'Priority Scheduled Dispatch';
}

/**
 * Ordered from most specific (East/West core pockets & towns) to broader regions & all 36 Maharashtra districts.
 * Used by both the client-side WhatsApp chatbot and prefilled wa.me link generator.
 */
const SERVICE_AREA_RULES: AreaRule[] = [
  // Nalasopara Core (HQ)
  { pattern: /\bnalasopara[- ]east\b|\bnallasopara[- ]east\b/i, areaName: 'Nalasopara East', branchId: 'nalasopara', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\bnalasopara[- ]west\b|\bnallasopara[- ]west\b/i, areaName: 'Nalasopara West', branchId: 'nalasopara', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(yashvant viva|alkapuri|achole|tulinj|oswal nagari|central park|santosh bhuvan|moregaon|pragati nagar|vijay nagar|dhaniv|bilalpada|pelhar)\b/i, areaName: 'Nalasopara East', branchId: 'nalasopara', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(sri prastha|patankar park|nilemore|sopara gaon|samel pada|panchal nagar|kalamb)\b/i, areaName: 'Nalasopara West', branchId: 'nalasopara', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(nalasopara|nallasopara|laxmi niwas)\b/i, areaName: 'Nalasopara', branchId: 'nalasopara', dispatchType: 'Same-Day Local Branch Dispatch' },

  // Vasai Core
  { pattern: /\bvasai[- ]east\b/i, areaName: 'Vasai East', branchId: 'vasai', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\bvasai[- ]west\b/i, areaName: 'Vasai West', branchId: 'vasai', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(evershine city|vasant nagari|sativali|waliv|gokhivare|fatherwadi|kaman)\b/i, areaName: 'Vasai East', branchId: 'vasai', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(navghar|manikpur|vartak college|ambadi road|chulne|diwanman|sun city|papdy|sandor|bhabola|barampur|rajodi)\b/i, areaName: 'Vasai West', branchId: 'vasai', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\bvasai\b/i, areaName: 'Vasai', branchId: 'vasai', dispatchType: 'Same-Day Local Branch Dispatch' },

  // Virar Core
  { pattern: /\bvirar[- ]east\b/i, areaName: 'Virar East', branchId: 'virar', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\bvirar[- ]west\b/i, areaName: 'Virar West', branchId: 'virar', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(sahakar nagar|jivdani|manvelpada|phoolpada|virar phata|chandansar|naringi|shirgaon)\b/i, areaName: 'Virar East', branchId: 'virar', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(global city|bolinj|agashi|yashwant nagar|viva college|nirmal|umrale|arnala)\b/i, areaName: 'Virar West', branchId: 'virar', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\bvirar\b/i, areaName: 'Virar', branchId: 'virar', dispatchType: 'Same-Day Local Branch Dispatch' },

  // Naigaon Core
  { pattern: /\bnaigaon[- ]east\b/i, areaName: 'Naigaon East', branchId: 'naigaon', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\bnaigaon[- ]west\b/i, areaName: 'Naigaon West', branchId: 'naigaon', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(rashmi star city|sunteck westworld|rashmi pink city|juchandra|tivri|chinchoti|bapane|ornella|nakshatra)\b/i, areaName: 'Naigaon East', branchId: 'naigaon', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\b(umelman|poman|mori)\b/i, areaName: 'Naigaon West', branchId: 'naigaon', dispatchType: 'Same-Day Local Branch Dispatch' },
  { pattern: /\bnaigaon\b/i, areaName: 'Naigaon', branchId: 'naigaon', dispatchType: 'Same-Day Local Branch Dispatch' },

  // Mira-Bhayandar & Mumbai Western/Central/Eastern Suburbs
  { pattern: /\bmira[- ]road\b|\bkashimira\b|\bshanti park\b|\bbhakti vedanta\b|\bkanakia\b/i, areaName: 'Mira Road', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bbhayandar\b|\bbhayander\b|\bjesal park\b|\bnavghar road\b|\bmaxus\b|\büttan\b|\butan\b/i, areaName: 'Bhayandar', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bdahisar\b/i, areaName: 'Dahisar', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bborivali\b|\bic colony\b|\bshimpoli\b|\bmagathane\b/i, areaName: 'Borivali', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bkandivali\b|\bthakur village\b|\bmahavir nagar\b|\bcharkop\b|\blokhandwala kandivali\b/i, areaName: 'Kandivali', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bmalad\b|\bmindspace\b|\borlem\b|\bevershine nagar\b/i, areaName: 'Malad', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bgoregaon\b|\bgokuldham\b|\bbangur nagar\b|\baarey\b/i, areaName: 'Goregaon', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bjogeshwari\b|\boshiwara\b/i, areaName: 'Jogeshwari', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bandheri\b|\blokhandwala\b|\bversova\b|\bmarol\b|\bseepz\b|\bchakala\b/i, areaName: 'Andheri', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bvile[- ]parle\b/i, areaName: 'Vile Parle', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bsantacruz\b|\bkalina\b|\bvakola\b/i, areaName: 'Santacruz', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bkhar\b/i, areaName: 'Khar', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bbandra\b|\bbkc\b|\bpali hill\b/i, areaName: 'Bandra', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bpowai\b|\bchandivali\b|\bhiranandani gardens\b/i, areaName: 'Powai', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bghatkopar\b|\bpant nagar\b/i, areaName: 'Ghatkopar', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bkurla\b|\bvidyavihar\b/i, areaName: 'Kurla', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bchembur\b|\bdeonar\b|\btilak nagar\b/i, areaName: 'Chembur', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bmulund\b/i, areaName: 'Mulund', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(south[- ]mumbai|colaba|dadar|worli|lower parel|byculla|prabhadevi|matunga|mahim|parel|sion)\b/i, areaName: 'South & Central Mumbai', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bnavi[- ]mumbai\b|\bvashi\b|\bnerul\b|\bkharghar\b|\bairoli\b|\bbelapur\b|\bkoparkhairane\b|\bsanpada\b|\bpanvel\b|\bulwe\b|\btaloja\b/i, areaName: 'Navi Mumbai', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bmumbai\b/i, areaName: 'Mumbai', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },

  // Thane & Palghar Belt
  { pattern: /\b(kalyan|dombivli|bhiwandi|ulhasnagar|ambernath|badlapur)\b/i, areaName: 'Kalyan-Dombivli & Central Thane', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(thane|ghodbunder|hiranandani estate|majiwada|kasarvadavali|vartak nagar|naupada)\b/i, areaName: 'Thane', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(palghar|boisar|tarapur|safale|kelve|dahanu|saphale|wada|jawhar|talasari|vikramgad|mokhada|manor)\b/i, areaName: 'Palghar', branchId: 'virar', dispatchType: 'Priority Scheduled Dispatch' },

  // All Maharashtra Districts & Regional Hubs
  { pattern: /\b(pune|pimpri|chinchwad|pcmc|hinjawadi|hinjewadi|wakad|baner|kothrud|hadapsar|kharadi|viman nagar)\b/i, areaName: 'Pune', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(nashik|nasik|satpur|ambad|panchavati|igatpuri|malegaon)\b/i, areaName: 'Nashik', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(nagpur|mihan|hingna|butibori)\b/i, areaName: 'Nagpur', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(chhatrapati sambhajinagar|sambhajinagar|aurangabad|waluj)\b/i, areaName: 'Chhatrapati Sambhajinagar', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(solapur|barshi|pandharpur)\b/i, areaName: 'Solapur', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(kolhapur|ichalkaranji)\b/i, areaName: 'Kolhapur', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(sangli|miraj)\b/i, areaName: 'Sangli', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(satara|karad|mahabaleshwar|panchgani)\b/i, areaName: 'Satara', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(raigad|alibag|alibaug|lonavala|khopoli|pen|roha|karjat|mahad)\b/i, areaName: 'Raigad', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(ratnagiri|chiplun)\b/i, areaName: 'Ratnagiri', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(sindhudurg|kudal|sawantwadi|malvan)\b/i, areaName: 'Sindhudurg', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(ahilyanagar|ahmednagar|shirdi|sangamner)\b/i, areaName: 'Ahilyanagar', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(jalgaon|bhusawal)\b/i, areaName: 'Jalgaon', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bdhule\b/i, areaName: 'Dhule', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bnandurbar\b/i, areaName: 'Nandurbar', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bamravati\b/i, areaName: 'Amravati', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bakola\b/i, areaName: 'Akola', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bbuldhana\b/i, areaName: 'Buldhana', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bwashim\b/i, areaName: 'Washim', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\byavatmal\b/i, areaName: 'Yavatmal', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bwardha\b/i, areaName: 'Wardha', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bbhandara\b/i, areaName: 'Bhandara', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bgondia\b/i, areaName: 'Gondia', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bchandrapur\b/i, areaName: 'Chandrapur', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bgadchiroli\b/i, areaName: 'Gadchiroli', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bnanded\b/i, areaName: 'Nanded', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\blatur\b/i, areaName: 'Latur', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bparbhani\b/i, areaName: 'Parbhani', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bhingoli\b/i, areaName: 'Hingoli', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bjalna\b/i, areaName: 'Jalna', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bbeed\b/i, areaName: 'Beed', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\b(dharashiv|osmanabad)\b/i, areaName: 'Dharashiv', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
  { pattern: /\bmaharashtra\b/i, areaName: 'Maharashtra', branchId: 'nalasopara', dispatchType: 'Priority Scheduled Dispatch' },
];

export function detectServiceAreaFromText(text: string): DetectedAreaInfo | null {
  if (!text) return null;
  for (const rule of SERVICE_AREA_RULES) {
    if (rule.pattern.test(text)) {
      return {
        areaName: rule.areaName,
        branchId: rule.branchId,
        dispatchType: rule.dispatchType,
      };
    }
  }
  return null;
}

export function detectServiceFromText(text: string): string | null {
  const lower = text.toLowerCase();
  if (/(cockroach|roach|jhingur)/.test(lower)) return 'Cockroach Pest Control';
  if (/(termite|deemak|dimak|wood)/.test(lower)) return 'Termite Control';
  if (/(bed\s*bug|khatmal)/.test(lower)) return 'Bed Bug Treatment';
  if (/(rat|rodent|mouse|mice|chuha)/.test(lower)) return 'Rat & Rodent Control';
  if (/(mosquito|machhar|machchar|fogging|dengue)/.test(lower)) return 'Mosquito Control';
  if (/(bird|pigeon|kabutar|netting|spike)/.test(lower)) return 'Bird Control Service';
  if (/(sanit|disinfect|cold\s*mist|ulv)/.test(lower)) return 'Sanitation Service';
  if (/(hotel|restaurant|cloud\s*kitchen|bakery|cafe|bar|lodge|resort)/.test(lower)) return 'Hotel & Restaurant Pest Control';
  if (/(society|apartment\s*society|building\s*amc)/.test(lower)) return 'Housing Society Pest Control';
  if (/(warehouse|godown|factory|industrial)/.test(lower)) return 'Warehouse & Industrial Pest Control';
  if (/(office|shop|showroom|mall|supermarket|bank|clinic|hospital|school)/.test(lower)) return 'Office & Commercial Pest Control';
  if (/(amc|annual|contract|monthly|quarterly|yearly)/.test(lower)) return 'Annual Maintenance Contract (AMC)';
  if (/(ant|chinti|lizard|chipkali|spider|fly|tick|flea)/.test(lower)) return 'General Pest Control';
  return null;
}

export function detectCategoryFromText(text: string): BookingCategory | null {
  const lower = text.toLowerCase();
  if (/(hotel|restaurant|kitchen|cloud|bakery|cafe|bar|lodge|resort|society|office|shop|showroom|warehouse|godown|factory|industrial|hospital|clinic|school|college|bank|gym|salon|spa|mall|cinema|banquet|temple|commercial|amc|contract)/.test(lower)) {
    return 'commercial';
  }
  if (/(home|house|flat|1rk|1bhk|2bhk|3bhk|4bhk|duplex|bungalow|villa|chawl|bedroom|bathroom|balcony|residential)/.test(lower)) {
    return 'residential';
  }
  return null;
}

export interface BuildAreaWhatsAppParams {
  branchId: BranchId;
  areaName?: string;
  dispatchType?: string;
  serviceName?: string;
  category?: BookingCategory;
  customerPhone?: string;
  pagePath?: string;
  transcript?: string;
}

export function buildAreaWhatsAppUrl({
  branchId,
  areaName,
  dispatchType,
  serviceName,
  category,
  customerPhone,
  pagePath,
  transcript,
}: BuildAreaWhatsAppParams): string {
  const branch = BRANCHES[branchId];
  const categoryLabel =
    category === 'commercial'
      ? 'Commercial / Hotel / Society AMC'
      : category === 'residential'
        ? 'Residential (Home / Flat / Bungalow)'
        : '';

  const lines = [
    `*Hello ${BUSINESS.brandName}*`,
    areaName ? `• *Service Area:* ${areaName}` : null,
    `• *Branch:* ${branch.name} (${branch.phone})`,
    dispatchType ? `• *Dispatch:* ${dispatchType}` : null,
    categoryLabel ? `• *Type:* ${categoryLabel}` : null,
    serviceName ? `• *Service:* ${serviceName}` : null,
    customerPhone ? `• *My Mobile:* ${customerPhone}` : null,
    pagePath && pagePath !== '/' ? `• *Page:* ${pagePath}` : null,
    '',
    transcript
      ? transcript
      : areaName
        ? `Mujhe ${areaName} mein ${serviceName || 'pest control service'} chahiye. Kripya inspection slot aur quote share karein.`
        : 'Mujhe pest control inspection aur upfront quote chahiye.',
  ].filter((item): item is string => item !== null);

  return `https://wa.me/${branch.phoneDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildAreaWelcomeMessage(params: {
  areaName?: string;
  branchId: BranchId;
  dispatchType?: string;
  serviceName?: string;
  commonPests?: string[];
}): string {
  const branch = BRANCHES[params.branchId];
  if (params.areaName) {
    const pestHint =
      params.commonPests && params.commonPests.length > 0
        ? ` (${params.commonPests.slice(0, 3).join(', ')})`
        : '';
    const dispatchLabel =
      params.dispatchType === 'Same-Day Local Branch Dispatch'
        ? 'same-day local branch dispatch'
        : 'priority scheduled dispatch';
    return `Namaste! ${params.areaName} ke liye ${BUSINESS.brandName} mein swagat hai.\nNearest Branch: ${branch.name} (${branch.phone}) — ${dispatchLabel} open 24/7${pestHint}.\nHome/Flat ya Commercial/Hotel/Society AMC ke liye neeche option chunein ya seedha WhatsApp karein.`;
  }
  if (params.serviceName) {
    return `Namaste! ${params.serviceName} ke liye ${BUSINESS.brandName} (${branch.shortName}: ${branch.phone}) mein swagat hai.\nApna area aur property type (Home/Flat ya Commercial/Society AMC) batayein — hum turant slot aur quote share karenge.`;
  }
  return `Namaste! Welcome to ${BUSINESS.brandName} (Open 24/7). Main aapki Home / Residential aur Commercial / Society / Hotel AMC booking mein madad kar sakta hoon. Kaunsa area aur service chahiye?`;
}

export function buildAreaQuickChips(params: {
  areaName?: string;
  category: BookingCategory;
}): string[] {
  const loc = params.areaName ? ` in ${params.areaName}` : '';
  if (params.category === 'commercial') {
    return [
      `Hotel / Restaurant AMC${loc}`,
      `Housing Society AMC${loc}`,
      `Office / Shop Pest Control${loc}`,
      `Warehouse / Factory Rodent Care${loc}`,
      `Commercial Kitchen Cockroach Gel${loc}`,
      `Hospital / School Pest Contract${loc}`,
    ];
  }
  return [
    `1BHK / 2BHK / 3BHK Pest Control${loc}`,
    `Cockroach Gel Treatment${loc}`,
    `Termite / Deemak Treatment${loc}`,
    `Bed Bug Treatment${loc}`,
    `Rat / Rodent Control${loc}`,
    `Home Yearly AMC & Price${loc}`,
  ];
}

export function buildInstantFallbackReply(params: {
  areaName?: string;
  branchId: BranchId;
  dispatchType?: string;
  serviceName?: string;
  category: BookingCategory;
}): string {
  const branch = BRANCHES[params.branchId];
  const where = params.areaName ? params.areaName : branch.shortName;
  const serviceText = params.serviceName ? `${params.serviceName}` : 'pest control service';
  const dispatch =
    params.dispatchType ||
    (branch.id === 'nalasopara' && params.areaName && !/nalasopara/i.test(params.areaName)
      ? 'Priority Scheduled Dispatch'
      : 'Same-Day Local Branch Dispatch');
  const nextAsk =
    params.category === 'commercial'
      ? 'property type (Hotel/Restaurant/Society/Office/Warehouse), approx sq.ft. aur preferred quiet timing'
      : 'flat/house layout (1RK/1BHK/2BHK/3BHK/Bungalow) aur preferred timing';

  return `Dhanyawad! ${where} ke liye aapki ${serviceText} request note ho gayi hai.\n• Branch: ${branch.name} (${branch.phone})\n• Mode: ${dispatch} (Open 24/7)\n\nInstant written quote aur slot confirmation ke liye neeche *WhatsApp* button dabayein — message pehle se auto-fill ho chuka hai. Bas apna ${nextAsk} add karke send kar dein.`;
}
