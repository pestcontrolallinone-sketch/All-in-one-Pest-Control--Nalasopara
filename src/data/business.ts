import { BranchContact, ExternalRef, ImageSeoSpec, SocialProfile } from '../types/seo';

export const BUSINESS = {
  brandName: 'All In One Pest Control',
  shortBrand: 'All In One Pest Control',
  ownerName: 'Mr. Vivek Kumar Jha',
  ownershipNote: 'Sole owner – All four branches are under Vivek Kumar Jha',
  establishedYear: 2019,
  udyamRegistration: 'UDYAM-MH-17-0196761',
  email: 'Pestcontrolallinone@gmail.com',
  supportEmail: 'Pestcontrolallinone@gmail.com',
  domain: 'https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app',
  serviceHours: 'Open 24/7 (Monday – Sunday, 24 Hours)',
  regionSummary: 'Vasai-Virar, Nalasopara, Naigaon, Palghar, Thane & Mumbai Metropolitan Region',
};

export const FOUNDER = {
  name: 'Vivek Kumar Jha',
  designation: 'Founder – All In One Pest Control (All Branches)',
  currentResidence: 'Nalasopara, Mumbai, Maharashtra',
  hometown: 'Madhepur, Madhubani, Bihar – 847408',
  education: 'Patliputra University, Patna, Bihar',
  company: 'All In One Pest Control',
  website: 'https://ais-pre-ys5oolt7b7fyetcajd7nf2-683958082575.asia-northeast1.run.app/',
  photo: '/assets/aistudio/All_in_one_pest_control_Owner_Image_1a1cb087.jpeg',
  bioParagraphs: [
    'Vivek Kumar Jha started All In One Pest Control in 2019 and personally looks after daily operations across all four local branches. Living and working in Nalasopara, Mumbai, he built the company around simple promises: inspect the home properly first, give a clear quote upfront, and answer customers directly.',
    'After completing his studies at Patliputra University, Patna, Bihar (hometown Madhepur, Madhubani, Bihar – 847408), Vivek moved to the Vasai-Virar belt and focused on solving everyday apartment pest problems—from stubborn kitchen cockroaches and monsoon termites to bedroom bed bugs.',
    'Because all branches run under his direct supervision, families and shopkeepers get consistent pricing, polite local technicians, and honest follow-up support whenever needed.',
  ],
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
    coverageSummary: 'Nalasopara East & West, Yashvant Viva, Mira-Bhayandar, Thane, Palghar & Mumbai',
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
    coverageSummary: 'Vasai West, Vasai East, Navghar-Manikpur, Ambadi Road, Evershine City & Sativali',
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
    coverageSummary: 'Virar East & West, Global City, Arnala, Bolinj & Agashi',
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
    coverageSummary: 'Naigaon East & West, Rashmi Star City, Sunteck WestWorld & Juchandra',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=All+In+One+Pest+Control+Rashmi+Star+City+Near+Naigaon+Railway+Station+East+Naigaon+East+Maharashtra+401208',
  },
};

export const SITE_IMAGES = {
  heroInspection: '/src/assets/images/all_in_one_cockroach_kitchen_service_1796794598976.jpg',
  termiteWood: '/src/assets/images/service_termite_wood_1796373127385.jpg',
  kitchenHygiene: '/src/assets/images/service_kitchen_hygiene_1796373126835.jpg',
  commercialFacility: '/src/assets/images/service_commercial_facility_1796373126579.jpg',
  vasaiVirarArea: '/src/assets/images/branch_vasai_virar_service_1796373127624.jpg',
  cockroachGel: '/src/assets/images/service_cockroach_gel_1796374364893.jpg',
  bedbugBedroom: '/src/assets/images/service_bedbug_bedroom_1796374366339.jpg',
  rodentProofing: '/src/assets/images/service_rodent_proofing_1796374365278.jpg',
  mosquitoGarden: '/src/assets/images/service_mosquito_garden_1796374366255.jpg',
  antFlyWindow: '/src/assets/images/service_ant_fly_window_1796374364356.jpg',
  lizardSpiderWall: '/src/assets/images/service_lizard_spider_wall_1796374367670.jpg',
  workCockroachKitchen: '/src/assets/images/all_in_one_cockroach_kitchen_service_1796794598976.jpg',
  workTermiteDrilling: '/src/assets/images/all_in_one_termite_drilling_service_1796794599720.jpg',
  workBedbugSteaming: '/src/assets/images/all_in_one_bedbug_bedroom_service_1796794600338.jpg',
  workRodentCommercial: '/src/assets/images/all_in_one_commercial_pantry_service_1796794601754.jpg',
  workMosquitoSprayer: '/src/assets/images/work_mosquito_sprayer_1796475004705.jpg',
  workWallDisinfection: '/src/assets/images/work_wall_disinfection_1796475002581.jpg',
  brandCockroachKitchen: '/src/assets/images/all_in_one_cockroach_kitchen_service_1796794598976.jpg',
  brandCommercialOfficeSpraying:
    '/src/assets/images/all_in_one_commercial_office_spraying_1796794880615.jpg',
  brandTermiteDrilling: '/src/assets/images/all_in_one_termite_drilling_service_1796794599720.jpg',
  brandBedbugBedroom: '/src/assets/images/all_in_one_bedbug_bedroom_service_1796794600338.jpg',
  brandCommercialPantry: '/src/assets/images/all_in_one_commercial_pantry_service_1796794601754.jpg',
  nalasoparaOffice: '/src/assets/images/nalasopara_office_signboard.jpg',
  nalasoparaOfficeInterior:
    '/assets/aistudio/All_in_one_pestv_control__Interial_Images_Nalasopara_4b62307f.jpeg',
  vasaiOffice: '/assets/aistudio/All_in_one_pest_control_Vasai_Office_9c5e4220.jpeg',
  virarOffice: '/src/assets/images/virar_branch_office_natural_1796795069623.jpg',
  naigaonOffice: '/src/assets/images/naigaon_branch_office_natural_1796795071328.jpg',
  ownerVivek: '/assets/aistudio/All_in_one_pest_control_Owner_Image_1a1cb087.jpeg',
  locNalasopara: '/src/assets/images/all_in_one_termite_drilling_service_1796794599720.jpg',
  locNalasoparaEast: '/src/assets/images/loc_nalasopara_east_1796375812420.jpg',
  locNalasoparaWest: '/src/assets/images/loc_nalasopara_west_1796375811447.jpg',
  locVasai: '/src/assets/images/loc_vasai_1796375813804.jpg',
  locVasaiEast: '/src/assets/images/loc_vasai_east_1796375811793.jpg',
  locVasaiWest: '/src/assets/images/loc_vasai_west_1796375812152.jpg',
  locVirar: '/src/assets/images/loc_virar_1796375811903.jpg',
  locVirarEast: '/src/assets/images/loc_virar_east_1796375811816.jpg',
  locVirarWest: '/src/assets/images/loc_virar_west_1796375814321.jpg',
  locNaigaon: '/src/assets/images/loc_naigaon_1796375812424.jpg',
  locNaigaonEast: '/src/assets/images/loc_naigaon_east_1796375811878.jpg',
  locNaigaonWest: '/src/assets/images/loc_naigaon_west_1796375812209.jpg',
  locMiraRoad: '/src/assets/images/loc_mira_road_1796375834288.jpg',
  locDahisar: '/src/assets/images/loc_dahisar_1796375833506.jpg',
  locBorivali: '/src/assets/images/loc_borivali_1796375834496.jpg',
  locAndheri: '/src/assets/images/loc_andheri_1796375837516.jpg',
  locMumbai: '/src/assets/images/loc_mumbai_1796375834369.jpg',
  locBhayandar: '/src/assets/images/loc_bhayandar_1796375836429.jpg',
  locMiraBhayandar: '/src/assets/images/loc_mira_bhayandar_1796375834096.jpg',
  locKandivali: '/src/assets/images/loc_kandivali_1796375836557.jpg',
  locMalad: '/src/assets/images/loc_malad_1796375836754.jpg',
  locGoregaon: '/src/assets/images/loc_goregaon_1796375836489.jpg',
  locJogeshwari: '/src/assets/images/loc_jogeshwari_1796375836555.jpg',
  locVileParle: '/src/assets/images/loc_vile_parle_1796375838727.jpg',
  locSantacruz: '/src/assets/images/loc_santacruz_1796375855477.jpg',
  locKhar: '/src/assets/images/loc_khar_1796375887018.jpg',
  locBandra: '/src/assets/images/loc_bandra_1796375857024.jpg',
  locAndheriEast: '/src/assets/images/loc_andheri_east_1796375858384.jpg',
  locAndheriWest: '/src/assets/images/loc_andheri_west_1796375858641.jpg',
  locPowai: '/src/assets/images/loc_powai_1796375890832.jpg',
  locGhatkopar: '/src/assets/images/loc_ghatkopar_1796375885748.jpg',
  locKurla: '/src/assets/images/loc_kurla_1796375887519.jpg',
  locChembur: '/src/assets/images/loc_chembur_1796375886933.jpg',
  locMulund: '/src/assets/images/loc_mulund_1796375860471.jpg',
  locThane: '/src/assets/images/loc_thane_1796375860734.jpg',
  locPalghar: '/src/assets/images/loc_palghar_1796375861091.jpg',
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


