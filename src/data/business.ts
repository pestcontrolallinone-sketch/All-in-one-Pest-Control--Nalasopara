import { BranchContact, ExternalRef, ImageSeoSpec, SocialProfile } from '../types/seo';

const RAW_ENV_SITE_URL =
  (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_SITE_URL) ||
  (typeof process !== 'undefined' ? process.env?.SITE_URL || process.env?.VITE_SITE_URL : undefined);

const ENV_SITE_URL =
  RAW_ENV_SITE_URL && !/allinonepestcontrolnallasopara\.in/i.test(RAW_ENV_SITE_URL)
    ? RAW_ENV_SITE_URL
    : undefined;

export const CANONICAL_DOMAIN = (
  ENV_SITE_URL || 'https://allinonepestcontrols.in'
).replace(/\/+$/, '');

export const BUSINESS = {
  brandName: 'All In One Pest Control',
  shortBrand: 'All In One Pest Control',
  ownerName: 'Mr. Vivek Kumar Jha',
  ownershipNote: 'Sole owner – All four branches are under Vivek Kumar Jha',
  establishedYear: 2019,
  udyamRegistration: 'UDYAM-MH-17-0196761',
  pestControlLicense: 'LAID35010645',
  email: 'pestcontrolallinone@gmail.com',
  supportEmail: 'pestcontrolallinone@gmail.com',
  domain: CANONICAL_DOMAIN,
  serviceHours: 'Open 24/7 (Monday – Sunday, 24 Hours)',
  regionSummary: 'Vasai-Virar, Nalasopara, Naigaon, Palghar, Thane & Mumbai Metropolitan Region',
};

export interface ResponsiveImageMeta {
  width: number;
  height: number;
  srcSet?: string;
  avifSrcSet?: string;
}

export function getResponsiveImageMeta(src: string): ResponsiveImageMeta {
  if (src === '/assets/blog/happy-new-year-2027-wishes-all-in-one-pest-control.jpg') {
    return { width: 1376, height: 768 };
  }
  if (
    src === '/assets/blog/new-year-2027-healthy-pest-free-home-kitchen.jpg' ||
    src === '/assets/blog/new-year-2027-housing-society-commercial-amc.jpg'
  ) {
    return { width: 1200, height: 896 };
  }
  if (!src.startsWith('/src/assets/images/') || !src.endsWith('.webp')) {
    return { width: 1200, height: 900 };
  }
  const file = src.slice('/src/assets/images/'.length);
  const base = src.slice(0, -5);
  if (file === 'hero_villa_mosquito_branded_1797249150387.webp') {
    return {
      width: 1600,
      height: 900,
      srcSet: `${base}-480w.webp 480w, ${base}-800w.webp 800w, ${base}-1024w.webp 1024w, ${base}-1280w.webp 1280w, ${src} 1600w`,
      avifSrcSet: `${base}-480w.avif 480w, ${base}-800w.avif 800w, ${base}-1024w.avif 1024w, ${base}-1280w.avif 1280w, ${base}.avif 1600w`,
    };
  }
  if (file.startsWith('hero_villa_') || file.startsWith('hero_branded_')) {
    return {
      width: 1600,
      height: 900,
      srcSet: `${base}-480w.webp 480w, ${base}-800w.webp 800w, ${base}-1280w.webp 1280w, ${src} 1600w`,
    };
  }
  if (file === 'owner_vivek_photo.webp') {
    return {
      width: 720,
      height: 960,
      srcSet: `${base}-400w.webp 400w, ${src} 720w`,
    };
  }
  if (file === 'branch_vasai_virar_service_1796373127624.webp') {
    return {
      width: 800,
      height: 447,
      srcSet: `${base}-480w.webp 480w, ${src} 800w`,
    };
  }
  if (file === 'nalasopara_office_signboard.webp') {
    return {
      width: 800,
      height: 438,
      srcSet: `${base}-480w.webp 480w, ${src} 800w`,
    };
  }
  if (file === 'vasai_office_photo.webp') {
    return {
      width: 800,
      height: 600,
      srcSet: `${base}-480w.webp 480w, ${src} 800w`,
    };
  }
  if (file === 'nalasopara_interior_photo.webp') {
    return {
      width: 800,
      height: 589,
      srcSet: `${base}-480w.webp 480w, ${src} 800w`,
    };
  }
  return {
    width: 800,
    height: 597,
    srcSet: `${base}-480w.webp 480w, ${src} 800w`,
  };
}

export const FOUNDER = {
  name: 'Vivek Kumar Jha',
  designation: 'Founder – All In One Pest Control (All Branches)',
  currentResidence: 'Nalasopara, Mumbai, Maharashtra',
  hometown: 'Madhepur, Madhubani, Bihar – 847408',
  education: 'Patliputra University, Patna, Bihar',
  company: 'All In One Pest Control',
  website: `${CANONICAL_DOMAIN}/`,
  photo: '/src/assets/images/owner_vivek_photo.webp',
  bioParagraphs: [
    'Vivek Kumar Jha started All In One Pest Control in 2019 and personally looks after daily operations across all four local branches. Living and working in Nalasopara, Mumbai, he built the company around simple promises: inspect the home properly first, give a clear quote upfront, and answer customers directly.',
    'After completing his studies at Patliputra University, Patna, Bihar (hometown Madhepur, Madhubani, Bihar – 847408), Vivek moved to the Vasai-Virar belt and focused on solving everyday apartment pest problems—from stubborn kitchen cockroaches and monsoon termites to bedroom bed bugs.',
    'Because all branches run under his direct supervision, families and shopkeepers get consistent pricing, polite local technicians, and honest follow-up support whenever needed.',
  ],
};

export const BRANCH_GEO: Record<
  'nalasopara' | 'vasai' | 'virar' | 'naigaon',
  { latitude: number; longitude: number; placename: string }
> = {
  nalasopara: {
    latitude: 19.4182,
    longitude: 72.8256,
    placename: 'Nalasopara East, Vasai-Virar, Maharashtra',
  },
  vasai: {
    latitude: 19.3839,
    longitude: 72.8254,
    placename: 'Vasai West, Vasai-Virar, Maharashtra',
  },
  virar: {
    latitude: 19.4559,
    longitude: 72.8114,
    placename: 'Virar East, Vasai-Virar, Maharashtra',
  },
  naigaon: {
    latitude: 19.3516,
    longitude: 72.8464,
    placename: 'Naigaon East, Palghar, Maharashtra',
  },
};

export const BRANCHES: Record<'nalasopara' | 'vasai' | 'virar' | 'naigaon', BranchContact> = {
  nalasopara: {
    id: 'nalasopara',
    name: 'Nalasopara Branch',
    shortName: 'Nalasopara',
    phone: '+91 7250384494',
    phoneDigits: '917250384494',
    whatsappUrl:
      'https://wa.me/917250384494?text=Hello%20All%20In%20One%20Pest%20Control%2C%20I%20would%20like%20to%20schedule%20a%20pest%20inspection.',
    address:
      'Flat No. 404, B Wing, Laxmi Niwas, Alkapuri Road, Opp. Kailash Darshan, Shiv Chaya Chawl, Yashvant Viva Township, Nalasopara East, Vasai-Virar, Maharashtra 401209, India',
    pincode: '401209',
    hours: 'Open 24/7 (Monday – Sunday, 24 Hours)',
    coverageSummary: 'Nalasopara East & West, Yashvant Viva, Achole Road, Tulinj, Oswal Nagari, Sri Prastha, Patankar Park, Mira-Bhayandar, Thane, Palghar & Mumbai',
    googleMapsUrl: 'https://maps.app.goo.gl/o8poHV5SoXYBjDo77',
    googleReviewUrl: 'https://g.page/r/CavofWuTz-rIEBE/review',
  },
  vasai: {
    id: 'vasai',
    name: 'Vasai Branch',
    shortName: 'Vasai',
    phone: '+91 85418 12412',
    phoneDigits: '918541812412',
    whatsappUrl:
      'https://wa.me/918541812412?text=Hello%20All%20In%20One%20Pest%20Control%20Vasai%20Branch%2C%20I%20would%20like%20to%20schedule%20a%20pest%20inspection.',
    address:
      'Office No. 12, Shree Sai Plaza, Near Vartak College Road, Navghar-Manikpur, Vasai West, Vasai-Virar, Palghar, Maharashtra 401202, India',
    pincode: '401202',
    hours: 'Open 24/7 (Monday – Sunday, 24 Hours)',
    coverageSummary: 'Vasai East & West, Navghar-Manikpur, Evershine City, Vasant Nagari, Ambadi Road, Sativali MIDC, Waliv, Chulne, Sun City, Papdy & Sandor',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=All+In+One+Pest+Control+Shree+Sai+Plaza+Near+Vartak+College+Road+Navghar+Manikpur+Vasai+West+Maharashtra+401202',
  },
  virar: {
    id: 'virar',
    name: 'Virar Branch',
    shortName: 'Virar',
    phone: '+91 9031384494',
    phoneDigits: '919031384494',
    whatsappUrl:
      'https://wa.me/919031384494?text=Hello%20All%20In%20One%20Pest%20Control%2C%20I%20need%20pest%20control%20service%20in%20Virar%20/%20Palghar.',
    address:
      'Flat No. 110, Vrindavan Complex, Jivdani Cross Road, Sahakar Nagar, Virar East, Vasai-Virar, Maharashtra 401305, India',
    pincode: '401305',
    hours: 'Open 24/7 (Monday – Sunday, 24 Hours)',
    coverageSummary: 'Virar East & West, Global City, Sahakar Nagar, Manvelpada, Phoolpada, Viva College Road, Bolinj, Agashi, Yashwant Nagar & Arnala',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=All+In+One+Pest+Control+Vrindavan+Complex+Jivdani+Cross+Road+Sahakar+Nagar+Virar+East+Maharashtra+401305',
  },
  naigaon: {
    id: 'naigaon',
    name: 'Naigaon Branch',
    shortName: 'Naigaon',
    phone: '+91 9650816145',
    phoneDigits: '919650816145',
    whatsappUrl:
      'https://wa.me/919650816145?text=Hello%20All%20In%20One%20Pest%20Control%2C%20I%20would%20like%20to%20book%20a%20pest%20inspection%20from%20Naigaon%20branch.',
    address:
      'Shop No. 12, Rashmi Star City Commercial Wing, Near Naigaon Railway Station East, Naigaon East, Palghar, Maharashtra 401208, India',
    pincode: '401208',
    hours: 'Open 24/7 (Monday – Sunday, 24 Hours)',
    coverageSummary: 'Naigaon East & West, Rashmi Star City, Sunteck WestWorld, Nakshatra, Juchandra, Umelman, Tivri, Chinchoti & Kaman Road',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=All+In+One+Pest+Control+Rashmi+Star+City+Near+Naigaon+Railway+Station+East+Naigaon+East+Maharashtra+401208',
  },
};

export const SITE_IMAGES = {
  heroScrollMosquito: '/src/assets/images/hero_villa_mosquito_branded_1797249150387.webp',
  heroScrollTermite: '/src/assets/images/hero_branded_termite_woodwork_1797249133888.webp',
  heroSliderCockroach: '/src/assets/images/hero_branded_kitchen_cockroach_1797249134469.webp',
  heroScrollProtected: '/src/assets/images/hero_villa_sanctuary_branded_1797249152248.webp',
  heroBrandedBedbug: '/src/assets/images/hero_branded_bedbug_bedroom_1797249398369.webp',
  heroBrandedCommercial: '/src/assets/images/hero_branded_commercial_office_1797249400275.webp',
  heroBrandedSociety: '/src/assets/images/hero_branded_society_perimeter_1797249401606.webp',
  heroBrandedRestaurant: '/src/assets/images/hero_branded_restaurant_kitchen_1797249401526.webp',
  termiteWood: '/src/assets/images/service_termite_wood_1796373127385.webp',
  kitchenHygiene: '/src/assets/images/service_kitchen_hygiene_1796373126835.webp',
  commercialFacility: '/src/assets/images/service_commercial_facility_1796373126579.webp',
  vasaiVirarArea: '/src/assets/images/branch_vasai_virar_service_1796373127624.webp',
  rodentProofing: '/src/assets/images/service_rodent_proofing_1796374365278.webp',
  mosquitoGarden: '/src/assets/images/service_mosquito_garden_1796374366255.webp',
  antFlyWindow: '/src/assets/images/service_ant_fly_window_1796374364356.webp',
  lizardSpiderWall: '/src/assets/images/service_lizard_spider_wall_1796374367670.webp',
  workCockroachKitchen: '/src/assets/images/work_cockroach_kitchen_1796475000351.webp',
  workTermiteDrilling: '/src/assets/images/work_termite_drilling_1796475001220.webp',
  workBedbugSteaming: '/src/assets/images/work_bedbug_steaming_1796475001835.webp',
  workRodentCommercial: '/src/assets/images/work_rodent_commercial_1796475001969.webp',
  workMosquitoSprayer: '/src/assets/images/work_mosquito_sprayer_1796475004705.webp',
  workWallDisinfection: '/src/assets/images/work_wall_disinfection_1796475002581.webp',
  brandCockroachKitchen: '/src/assets/images/all_in_one_cockroach_kitchen_service_1796794598976.webp',
  brandCommercialOfficeSpraying:
    '/src/assets/images/all_in_one_commercial_office_spraying_1796794880615.webp',
  brandTermiteDrilling: '/src/assets/images/all_in_one_termite_drilling_service_1796794599720.webp',
  brandBedbugBedroom: '/src/assets/images/all_in_one_bedbug_bedroom_service_1796794600338.webp',
  brandCommercialPantry: '/src/assets/images/all_in_one_commercial_pantry_service_1796794601754.webp',
  nalasoparaOffice: '/src/assets/images/nalasopara_office_signboard.webp',
  nalasoparaOfficeInterior: '/src/assets/images/nalasopara_interior_photo.webp',
  vasaiOffice: '/src/assets/images/vasai_office_photo.webp',
  virarOffice: '/src/assets/images/virar_branch_office_natural_1796795069623.webp',
  naigaonOffice: '/src/assets/images/naigaon_branch_office_natural_1796795071328.webp',
  ownerVivek: '/src/assets/images/owner_vivek_photo.webp',
  locNalasoparaEast: '/src/assets/images/loc_nalasopara_east_1796375812420.webp',
  locNalasoparaWest: '/src/assets/images/loc_nalasopara_west_1796375811447.webp',
  locVasai: '/src/assets/images/loc_vasai_1796375813804.webp',
  locVasaiEast: '/src/assets/images/loc_vasai_east_1796375811793.webp',
  locVasaiWest: '/src/assets/images/loc_vasai_west_1796375812152.webp',
  locVirarEast: '/src/assets/images/loc_virar_east_1796375811816.webp',
  locVirarWest: '/src/assets/images/loc_virar_west_1796375814321.webp',
  locNaigaon: '/src/assets/images/loc_naigaon_1796375812424.webp',
  locNaigaonEast: '/src/assets/images/loc_naigaon_east_1796375811878.webp',
  locNaigaonWest: '/src/assets/images/loc_naigaon_west_1796375812209.webp',
  locMiraRoad: '/src/assets/images/loc_mira_road_1796375834288.webp',
  locDahisar: '/src/assets/images/loc_dahisar_1796375833506.webp',
  locBorivali: '/src/assets/images/loc_borivali_1796375834496.webp',
  locAndheri: '/src/assets/images/loc_andheri_1796375837516.webp',
  locMumbai: '/src/assets/images/loc_mumbai_1796375834369.webp',
  locBhayandar: '/src/assets/images/loc_bhayandar_1796375836429.webp',
  locMiraBhayandar: '/src/assets/images/loc_mira_bhayandar_1796375834096.webp',
  locKandivali: '/src/assets/images/loc_kandivali_1796375836557.webp',
  locMalad: '/src/assets/images/loc_malad_1796375836754.webp',
  locGoregaon: '/src/assets/images/loc_goregaon_1796375836489.webp',
  locJogeshwari: '/src/assets/images/loc_jogeshwari_1796375836555.webp',
  locVileParle: '/src/assets/images/loc_vile_parle_1796375838727.webp',
  locSantacruz: '/src/assets/images/loc_santacruz_1796375855477.webp',
  locKhar: '/src/assets/images/loc_khar_1796375887018.webp',
  locBandra: '/src/assets/images/loc_bandra_1796375857024.webp',
  locAndheriEast: '/src/assets/images/loc_andheri_east_1796375858384.webp',
  locAndheriWest: '/src/assets/images/loc_andheri_west_1796375858641.webp',
  locPowai: '/src/assets/images/loc_powai_1796375890832.webp',
  locGhatkopar: '/src/assets/images/loc_ghatkopar_1796375885748.webp',
  locKurla: '/src/assets/images/loc_kurla_1796375887519.webp',
  locChembur: '/src/assets/images/loc_chembur_1796375886933.webp',
  locMulund: '/src/assets/images/loc_mulund_1796375860471.webp',
  locThane: '/src/assets/images/loc_thane_1796375860734.webp',
  locPalghar: '/src/assets/images/loc_palghar_1796375861091.webp',
  areaNalasoparaSociety: '/src/assets/images/nalasopara_service_area_1797001768519.webp',
  areaVasaiCommercial: '/src/assets/images/vasai_commercial_area_1797001770286.webp',
  areaVirarTownship: '/src/assets/images/virar_township_area_1797001770917.webp',
  areaNaigaonSociety: '/src/assets/images/naigaon_society_area_1797001770925.webp',
  areaMumbaiSuburb: '/src/assets/images/mumbai_suburb_area_1797001771700.webp',
  areaThaneCorridor: '/src/assets/images/thane_corridor_area_1797001770388.webp',
  areaMiraBhayandar: '/src/assets/images/area_mira_bhayandar_society_1797002227475.webp',
  areaMaladGoregaon: '/src/assets/images/area_malad_goregaon_complex_1797002228707.webp',
  areaAndheriOffice: '/src/assets/images/area_andheri_commercial_office_1797002228760.webp',
  areaBandraWoodwork: '/src/assets/images/area_bandra_khar_woodwork_1797002229336.webp',
  areaPowaiEastern: '/src/assets/images/area_powai_eastern_towers_1797002230242.webp',
  areaPalgharHomes: '/src/assets/images/area_palghar_boisar_homes_1797002231559.webp',
  baCockroachBefore: '/src/assets/images/ba_cockroach_before_kitchen_1797002813829.webp',
  baCockroachAfter: '/src/assets/images/ba_cockroach_after_kitchen_1797002814585.webp',
  baBedbugBefore: '/src/assets/images/ba_bedbug_before_mattress_1797002813551.webp',
  baBedbugAfter: '/src/assets/images/ba_bedbug_after_mattress_1797002817050.webp',
  baTermiteBefore: '/src/assets/images/ba_termite_before_doorframe_1797002816248.webp',
  baTermiteAfter: '/src/assets/images/ba_termite_after_doorframe_1797002817739.webp',
  baRatBefore: '/src/assets/images/ba_rat_before_1797003998514.webp',
  baRatAfter: '/src/assets/images/ba_rat_after_1797003998187.webp',
  baAntsBefore: '/src/assets/images/ba_ants_before_1797003998844.webp',
  baAntsAfter: '/src/assets/images/ba_ants_after_1797003998813.webp',
  baLizardBefore: '/src/assets/images/ba_lizard_before_1797003998134.webp',
  baLizardAfter: '/src/assets/images/ba_lizard_after_1797003997729.webp',
} as const;

export function makeImageSpec(
  key: keyof typeof SITE_IMAGES,
  filename: string,
  alt: string,
  caption: string
): ImageSeoSpec {
  return {
    filename,
    src: SITE_IMAGES[key],
    alt,
    caption,
  };
}

export const AUTHORITATIVE_EXTERNAL_REFS: Record<string, ExternalRef> = {
  whoIpm: {
    label: 'World Health Organization – Integrated Vector & Pest Management Guidance',
    url: 'https://www.who.int/teams/control-of-neglected-tropical-diseases/interventions/strategies/vector-control',
    note: 'International guidance on integrated pest and vector control hygiene practices.',
  },
  cibrc: {
    label: 'Central Insecticides Board & Registration Committee (CIB&RC), India',
    url: 'https://ppqs.gov.in/',
    note: 'Indian regulatory directory for registered household public-health pest formulations.',
  },
  fssai: {
    label: 'FSSAI Schedule 4 – Food Premises Pest Hygiene Guidelines',
    url: 'https://www.fssai.gov.in/',
    note: 'Sanitation and pest prevention checklist for kitchens, restaurants, and food storage units.',
  },
  vvcmc: {
    label: 'Vasai-Virar City Municipal Corporation (VVCMC) Public Sanitation Portal',
    url: 'https://vvcmc.in/',
    note: 'Local civic sanitation and monsoon drainage hygiene advisories for Vasai-Virar residents.',
  },
};

export const SOCIAL_PROFILES: SocialProfile[] = [
  {
    id: 'google_maps',
    category: 'directory',
    name: 'Google Profile – Nalasopara',
    handle: 'Maps & Directions · +91 7250384494',
    url: 'https://maps.app.goo.gl/o8poHV5SoXYBjDo77',
  },
  {
    id: 'google_maps_vasai',
    category: 'directory',
    name: 'Google Profile – Vasai',
    handle: 'Navghar-Manikpur, Vasai West · +91 85418 12412',
    url: 'https://www.google.com/maps/search/?api=1&query=All+In+One+Pest+Control+Shree+Sai+Plaza+Near+Vartak+College+Road+Navghar+Manikpur+Vasai+West+Maharashtra+401202',
  },
  {
    id: 'google_maps_virar',
    category: 'directory',
    name: 'Google Profile – Virar',
    handle: 'Sahakar Nagar, Virar East · +91 9031384494',
    url: 'https://www.google.com/maps/search/?api=1&query=All+In+One+Pest+Control+Vrindavan+Complex+Jivdani+Cross+Road+Sahakar+Nagar+Virar+East+Maharashtra+401305',
  },
  {
    id: 'google_maps_naigaon',
    category: 'directory',
    name: 'Google Profile – Naigaon',
    handle: 'Rashmi Star City, Naigaon East · +91 9650816145',
    url: 'https://www.google.com/maps/search/?api=1&query=All+In+One+Pest+Control+Rashmi+Star+City+Near+Naigaon+Railway+Station+East+Naigaon+East+Maharashtra+401208',
  },
  {
    id: 'google_reviews',
    category: 'directory',
    name: 'Google Reviews – Nalasopara',
    handle: 'Verified Customer Reviews',
    url: 'https://g.page/r/CavofWuTz-rIEBE/review',
  },
  {
    id: 'justdial',
    category: 'directory',
    name: 'Justdial',
    handle: 'Nalasopara East Profile',
    url: 'https://www.justdial.com/Palghar/All-In-One-Pest-Control-Opp-Kailash-Darshan-Nalasopara-East/022PXX22-XX22-260207152807-J9S1_BZDET',
  },
  {
    id: 'indiamart',
    category: 'directory',
    name: 'IndiaMART',
    handle: 'Vasai-Virar Business Listing',
    url: 'https://www.indiamart.com/all-in-one-pest-control-vasai-virar/aboutus.html',
  },
  {
    id: 'tradeindia',
    category: 'directory',
    name: 'TradeIndia',
    handle: 'Verified Service Profile',
    url: 'https://www.tradeindia.com/all-in-one-pest-control-157577111/',
  },
  {
    id: 'indianyellowpages',
    category: 'directory',
    name: 'IndianYellowPages',
    handle: 'Mumbai & Nalasopara Listing',
    url: 'https://www.indianyellowpages.com/mumbai/all-in-one-pest-control-nalasopara-mumbai-16165771/',
  },
  {
    id: 'localo',
    category: 'directory',
    name: 'Localo Profile Site',
    handle: 'allinonepestcontrol.localo.site',
    url: 'https://allinonepestcontrol.localo.site/',
  },
  {
    id: 'facebook',
    category: 'social',
    name: 'Facebook',
    handle: '@AllinonePestControls',
    url: 'https://www.facebook.com/AllinonePestControls',
  },
  {
    id: 'instagram',
    category: 'social',
    name: 'Instagram',
    handle: '@allinonepestcontrols',
    url: 'https://www.instagram.com/allinonepestcontrols',
  },
  {
    id: 'threads',
    category: 'social',
    name: 'Threads',
    handle: '@allinonepestcontrols',
    url: 'https://www.threads.net/@allinonepestcontrols',
  },
  {
    id: 'youtube',
    category: 'social',
    name: 'YouTube',
    handle: '@allinonepestcontrol',
    url: 'https://www.youtube.com/@allinonepestcontrol',
  },
  {
    id: 'linkedin',
    category: 'social',
    name: 'LinkedIn',
    handle: 'All In One Pest Control',
    url: 'https://www.linkedin.com/in/all-in-one-pest-control-3a9a6a3a6',
  },
  {
    id: 'x',
    category: 'social',
    name: 'X (Twitter)',
    handle: '@AllinOnePege',
    url: 'https://x.com/AllinOnePege',
  },
  {
    id: 'whatsapp',
    category: 'social',
    name: 'WhatsApp',
    handle: '+91 7250384494',
    url: 'https://wa.me/917250384494?text=Hello%20All%20In%20One%20Pest%20Control%2C%20I%20would%20like%20to%20schedule%20a%20pest%20inspection.',
  },
];


