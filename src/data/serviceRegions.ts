import { ImageSeoSpec } from '../types/seo';
import { makeImageSpec } from './business';
import { MICRO_LOCALITIES, MICRO_LOCALITIES_BY_CITY } from './cityMicroLocalities';

export type RegionGroupId =
  | 'vasai-virar-core'
  | 'mira-western'
  | 'east-thane-palghar';

export interface ServiceRegionDef {
  id: string;
  number: string;
  regionName: string;
  hubUrl: string;
  group: RegionGroupId;
  branchId: 'nalasopara' | 'vasai' | 'virar' | 'naigaon';
  isSameDayLocal: boolean;
  summary: string;
  image: ImageSeoSpec;
  localities: { label: string; url: string }[];
}

const TOTAL_LOCATION_GUIDE_COUNT = 65 + MICRO_LOCALITIES.length;

export const REGION_GROUP_TABS: { id: 'all' | RegionGroupId; label: string }[] = [
  { id: 'all', label: `All 24 Cities (${TOTAL_LOCATION_GUIDE_COUNT} Pages)` },
  { id: 'vasai-virar-core', label: 'Nalasopara · Vasai · Virar · Naigaon' },
  { id: 'mira-western', label: 'Mira-Bhayandar & Western Suburbs' },
  { id: 'east-thane-palghar', label: 'Eastern Suburbs · Thane · Palghar' },
];

export const SERVICE_REGIONS: ServiceRegionDef[] = [
  {
    id: 'nalasopara',
    number: '01',
    regionName: 'Nalasopara',
    hubUrl: '/pest-control-nalasopara/',
    group: 'vasai-virar-core',
    branchId: 'nalasopara',
    isSameDayLocal: true,
    summary:
      'Headquartered inside Yashvant Viva Township on Alkapuri Road (+91 7250384494), our main branch dispatches rapid 24/7 visits across apartments, independent homes, clinics, and shops in Nalasopara East and West.',
    image: makeImageSpec(
      'areaNalasoparaSociety',
      'all-in-one-pest-control-nalasopara-housing-society-service.jpg',
      'All In One Pest Control technician entering a Nalasopara residential co-operative housing society courtyard',
      'Same-day technician arrival across Nalasopara East & West apartments and shops.'
    ),
    localities: [
      { label: 'Nalasopara East', url: '/pest-control-nalasopara-east/' },
      { label: 'Nalasopara West', url: '/pest-control-nalasopara-west/' },
      { label: 'Achole Road', url: '/pest-control-achole-road/' },
      { label: 'Tulinj Road', url: '/pest-control-tulinj-road/' },
      { label: 'Yashvant Viva Township', url: '/pest-control-yashvant-viva/' },
      { label: 'Central Park', url: '/pest-control-central-park-nalasopara/' },
      { label: 'Moregaon', url: '/pest-control-moregaon/' },
      { label: 'Oswal Nagari', url: '/pest-control-oswal-nagari/' },
      { label: 'Santosh Bhuvan', url: '/pest-control-santosh-bhuvan/' },
      { label: 'Pelhar', url: '/pest-control-pelhar/' },
      { label: 'Bilalpada', url: '/pest-control-bilalpada/' },
      { label: 'Dhaniv', url: '/pest-control-dhaniv/' },
      { label: 'Waliv Belt', url: '/pest-control-waliv/' },
      { label: 'Nilemore', url: '/pest-control-nilemore/' },
      { label: 'Sopara Gaon', url: '/pest-control-sopara-gaon/' },
      { label: 'Samel Pada', url: '/pest-control-samel-pada/' },
      { label: 'Patankar Park', url: '/pest-control-patankar-park/' },
      { label: 'Panchal Nagar', url: '/pest-control-panchal-nagar/' },
      { label: 'Sri Prastha', url: '/pest-control-sri-prastha/' },
    ],
  },
  {
    id: 'vasai',
    number: '02',
    regionName: 'Vasai',
    hubUrl: '/pest-control-vasai/',
    group: 'vasai-virar-core',
    branchId: 'vasai',
    isSameDayLocal: true,
    summary:
      'Operated from Shree Sai Plaza near Vartak College Road (+91 85418 12412), covering family societies and heritage bungalows in Vasai West alongside packaging godowns and factory galas in Vasai East, Sativali, and Waliv.',
    image: makeImageSpec(
      'areaVasaiCommercial',
      'all-in-one-pest-control-vasai-commercial-industrial-service.jpg',
      'All In One Pest Control specialist checking exterior perimeter rodent station along a commercial gala lane in Vasai',
      'Direct commercial, industrial, and residential support from our Vasai Branch.'
    ),
    localities: [
      { label: 'Vasai (Main Hub)', url: '/pest-control-vasai/' },
      { label: 'Vasai East', url: '/pest-control-vasai-east/' },
      { label: 'Vasai West', url: '/pest-control-vasai-west/' },
      { label: 'Evershine City', url: '/pest-control-evershine-city/' },
      { label: 'Vasant Nagari & Madhuban', url: '/pest-control-vasant-nagari/' },
      { label: 'Navghar-Manikpur', url: '/pest-control-navghar-manikpur/' },
      { label: 'Sativali Industrial Belt', url: '/pest-control-sativali/' },
      { label: 'Waliv Industrial Belt', url: '/pest-control-waliv/' },
      ...(MICRO_LOCALITIES_BY_CITY.vasai || []),
      { label: 'Vasai Branch Details', url: '/branches/vasai/' },
    ],
  },
  {
    id: 'virar',
    number: '03',
    regionName: 'Virar',
    hubUrl: '/pest-control-virar/',
    group: 'vasai-virar-core',
    branchId: 'virar',
    isSameDayLocal: true,
    summary:
      'Dispatched from Vrindavan Complex in Sahakar Nagar (+91 9031384494), protecting high-rise towers in Virar West and Global City as well as independent colonies near Jivdani Road and coastal Arnala.',
    image: makeImageSpec(
      'areaVirarTownship',
      'all-in-one-pest-control-virar-highrise-township-service.jpg',
      'All In One Pest Control technician inspecting drainage grates inside a landscaped high-rise residential avenue in Virar',
      'Dedicated Virar branch covering Global City, Sahakar Nagar, Bolinj, and Arnala.'
    ),
    localities: [
      { label: 'Virar (Main Hub)', url: '/pest-control-virar/' },
      { label: 'Virar East', url: '/pest-control-virar-east/' },
      { label: 'Virar West', url: '/pest-control-virar-west/' },
      { label: 'Global City Virar', url: '/pest-control-global-city-virar/' },
      { label: 'Bolinj & Agashi', url: '/pest-control-bolinj-virar/' },
      { label: 'Sahakar Nagar & Jivdani', url: '/pest-control-sahakar-nagar-virar/' },
      { label: 'Arnala & Coastal Virar', url: '/pest-control-arnala-virar/' },
      ...(MICRO_LOCALITIES_BY_CITY.virar || []),
      { label: 'Virar Branch Details', url: '/branches/virar/' },
    ],
  },
  {
    id: 'naigaon',
    number: '04',
    regionName: 'Naigaon',
    hubUrl: '/pest-control-naigaon/',
    group: 'vasai-virar-core',
    branchId: 'naigaon',
    isSameDayLocal: true,
    summary:
      'Walk-in and same-day dispatch from Shop No. 12 at Rashmi Star City (+91 9650816145), serving new residential towers, clinics, and podium retail shops across Naigaon East, Juchandra, and Sunteck WestWorld.',
    image: makeImageSpec(
      'areaNaigaonSociety',
      'all-in-one-pest-control-naigaon-retail-clinic-inspection.jpg',
      'All In One Pest Control representative reviewing hygiene requirements with a clinic owner in Naigaon',
      'On-ground service from our Rashmi Star City office near Naigaon Station East.'
    ),
    localities: [
      { label: 'Naigaon (Main Hub)', url: '/pest-control-naigaon/' },
      { label: 'Naigaon East', url: '/pest-control-naigaon-east/' },
      { label: 'Naigaon West', url: '/pest-control-naigaon-west/' },
      { label: 'Rashmi Star City', url: '/pest-control-rashmi-star-city/' },
      { label: 'Sunteck WestWorld', url: '/pest-control-sunteck-westworld/' },
      ...(MICRO_LOCALITIES_BY_CITY.naigaon || []),
      { label: 'Naigaon Branch Details', url: '/branches/naigaon/' },
    ],
  },
  {
    id: 'mira-road',
    number: '05',
    regionName: 'Mira Road',
    hubUrl: '/pest-control-mira-road/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Dedicated Mira Road service across Shanti Nagar, Kanakia, Poonam Sagar, Beverly Park, and Pleasant Park for low-odor kitchen cockroach gel, bed bug clearance, and society rodent stations.',
    image: makeImageSpec(
      'areaMiraBhayandar',
      'all-in-one-pest-control-mira-road-dedicated-page.jpg',
      'All In One Pest Control technician walking through residential co-operative towers in Mira Road',
      'Confirmed-slot home and shop pest control across Mira Road.'
    ),
    localities: [
      { label: 'Mira Road (Main Hub)', url: '/pest-control-mira-road/' },
      { label: 'Mira Bhayandar Hub', url: '/pest-control-mira-bhayandar/' },
      ...(MICRO_LOCALITIES_BY_CITY['mira-road'] || []),
    ],
  },
  {
    id: 'bhayandar',
    number: '06',
    regionName: 'Bhayandar',
    hubUrl: '/pest-control-bhayandar/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Serving Bhayandar East Navghar, Maxus Mall Road, Jesal Park, Golden Nest, and coastal Uttan with moisture-resistant termite barriers, commercial bakery hygiene, and home cockroach gel.',
    image: makeImageSpec(
      'locBhayandar',
      'all-in-one-pest-control-bhayandar-dedicated-page.jpg',
      'All In One Pest Control team serving residential buildings and shops in Bhayandar East and West',
      'Scheduled home, society, and eatery pest control in Bhayandar.'
    ),
    localities: [
      { label: 'Bhayandar (Main Hub)', url: '/pest-control-bhayandar/' },
      { label: 'Mira Bhayandar Corridor', url: '/pest-control-mira-bhayandar/' },
      ...(MICRO_LOCALITIES_BY_CITY.bhayandar || []),
    ],
  },
  {
    id: 'dahisar',
    number: '07',
    regionName: 'Dahisar',
    hubUrl: '/pest-control-dahisar/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Dedicated Dahisar coverage across Anand Nagar (East), IC Colony Border, Link Road, and SV Road—helping older societies and redeveloped towers stop termites, sweet ants, and kitchen cockroaches.',
    image: makeImageSpec(
      'locDahisar',
      'all-in-one-pest-control-dahisar-dedicated-page.jpg',
      'All In One Pest Control service specialist inspecting residential society buildings in Dahisar',
      'Confirmed-window apartment and clinic pest control in Dahisar.'
    ),
    localities: [
      { label: 'Dahisar (Main Hub)', url: '/pest-control-dahisar/' },
      ...(MICRO_LOCALITIES_BY_CITY.dahisar || []),
    ],
  },
  {
    id: 'borivali',
    number: '08',
    regionName: 'Borivali',
    hubUrl: '/pest-control-borivali/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Scheduled Borivali appointments across IC Colony, Shimpoli, Vazira Naka, Chikuwadi, Carter Road, and Magathane for occupied apartments, family clinics, and pre-monsoon garden mosquito & termite care.',
    image: makeImageSpec(
      'locBorivali',
      'all-in-one-pest-control-borivali-dedicated-page.jpg',
      'All In One Pest Control technician visiting residential apartments in Borivali East and West',
      'Dedicated morning and weekend residential slots across Borivali.'
    ),
    localities: [
      { label: 'Borivali (Main Hub)', url: '/pest-control-borivali/' },
      ...(MICRO_LOCALITIES_BY_CITY.borivali || []),
    ],
  },
  {
    id: 'kandivali',
    number: '09',
    regionName: 'Kandivali',
    hubUrl: '/pest-control-kandivali/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Tailored pest protection across Thakur Village, Thakur Complex, Lokhandwala Township, Mahavir Nagar food streets, and Charkop co-operative plots—covering both flat gel care and commercial drain-fly AMC.',
    image: makeImageSpec(
      'locKandivali',
      'all-in-one-pest-control-kandivali-dedicated-page.jpg',
      'All In One Pest Control specialist servicing residential complexes and eateries in Kandivali',
      'Flat, clinic, and eatery pest control in Thakur Village, Mahavir Nagar & Charkop.'
    ),
    localities: [
      { label: 'Kandivali (Main Hub)', url: '/pest-control-kandivali/' },
      ...(MICRO_LOCALITIES_BY_CITY.kandivali || []),
    ],
  },
  {
    id: 'malad',
    number: '10',
    regionName: 'Malad',
    hubUrl: '/pest-control-malad/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Serving Orlem, Evershine Nagar, Mindspace commercial belt, Kurar, and Jankalyan Nagar with low-odor kitchen cockroach gel, termite wood treatment, and weekend office AMC scheduling.',
    image: makeImageSpec(
      'areaMaladGoregaon',
      'all-in-one-pest-control-malad-dedicated-page.jpg',
      'All In One Pest Control specialist applying precision cockroach gel inside a Malad apartment kitchen',
      'Confirmed-slot home and IT office pest treatments across Malad.'
    ),
    localities: [
      { label: 'Malad (Main Hub)', url: '/pest-control-malad/' },
      ...(MICRO_LOCALITIES_BY_CITY.malad || []),
    ],
  },
  {
    id: 'goregaon',
    number: '11',
    regionName: 'Goregaon',
    hubUrl: '/pest-control-goregaon/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Dedicated Goregaon coverage across Gokuldham, Yashodham, NESCO exhibition belt, Bangur Nagar, and Unnat Nagar—handling hillside monsoon ants, wall lizards, termites, and commercial pantry pests.',
    image: makeImageSpec(
      'locGoregaon',
      'all-in-one-pest-control-goregaon-dedicated-page.jpg',
      'All In One Pest Control technician visiting residential apartments near Gokuldham and NESCO in Goregaon',
      'Pre-booked residential and commercial pest care in Goregaon.'
    ),
    localities: [
      { label: 'Goregaon (Main Hub)', url: '/pest-control-goregaon/' },
      ...(MICRO_LOCALITIES_BY_CITY.goregaon || []),
    ],
  },
  {
    id: 'jogeshwari',
    number: '12',
    regionName: 'Jogeshwari',
    hubUrl: '/pest-control-jogeshwari/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Dedicated service across Oshiwara, Lokhandwala Back Road, JVLR Junction, Meghwadi, and Majas—with careful wood-borer, termite, and bedroom bed bug inspections around Oshiwara’s furniture belt.',
    image: makeImageSpec(
      'locJogeshwari',
      'all-in-one-pest-control-jogeshwari-dedicated-page.jpg',
      'All In One Pest Control specialist performing home and woodwork inspection in Jogeshwari and Oshiwara',
      'Furniture termite, bed bug, and kitchen cockroach care in Jogeshwari.'
    ),
    localities: [
      { label: 'Jogeshwari (Main Hub)', url: '/pest-control-jogeshwari/' },
      ...(MICRO_LOCALITIES_BY_CITY.jogeshwari || []),
    ],
  },
  {
    id: 'andheri',
    number: '13',
    regionName: 'Andheri',
    hubUrl: '/pest-control-andheri/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Discreet home, cloud-kitchen, and corporate office pest care across Lokhandwala, Versova, MIDC, Marol, Saki Naka, and Chakala—with after-hours pantry servicing and two-stage PG/hotel bed bug checks.',
    image: makeImageSpec(
      'areaAndheriOffice',
      'all-in-one-pest-control-andheri-dedicated-page.jpg',
      'All In One Pest Control specialist inspecting commercial office pantry cabinets in Andheri',
      'After-hours office pantry and home cockroach/rodent solutions in Andheri.'
    ),
    localities: [
      { label: 'Andheri (Main Hub)', url: '/pest-control-andheri/' },
      { label: 'Andheri East', url: '/pest-control-andheri-east/' },
      { label: 'Andheri West', url: '/pest-control-andheri-west/' },
      ...(MICRO_LOCALITIES_BY_CITY.andheri || []),
    ],
  },
  {
    id: 'vile-parle',
    number: '14',
    regionName: 'Vile Parle',
    hubUrl: '/pest-control-vile-parle/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Protecting redeveloped societies, Hanuman Road residences, Irla bakeries, and clinics in Vile Parle East & West with silent woodwork termite checks and odorless kitchen gel.',
    image: makeImageSpec(
      'locVileParle',
      'all-in-one-pest-control-vile-parle-dedicated-page.jpg',
      'All In One Pest Control technician servicing apartments and bakeries in Vile Parle',
      'Quiet residential and clinic pest visits across Vile Parle East & West.'
    ),
    localities: [
      { label: 'Vile Parle (Main Hub)', url: '/pest-control-vile-parle/' },
      ...(MICRO_LOCALITIES_BY_CITY['vile-parle'] || []),
    ],
  },
  {
    id: 'santacruz',
    number: '15',
    regionName: 'Santacruz',
    hubUrl: '/pest-control-santacruz/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Confirmed route slots across Vakola, Kalina, Linking Road, and Milan Subway belt focusing on post-monsoon rodent exclusion, kitchen drain-fly control, and anti-termite wood care.',
    image: makeImageSpec(
      'locSantacruz',
      'all-in-one-pest-control-santacruz-dedicated-page.jpg',
      'All In One Pest Control team covering Vakola, Kalina, and Santacruz West properties',
      'Scheduled home, university-area flat, and office visits in Santacruz.'
    ),
    localities: [
      { label: 'Santacruz (Main Hub)', url: '/pest-control-santacruz/' },
      ...(MICRO_LOCALITIES_BY_CITY.santacruz || []),
    ],
  },
  {
    id: 'khar',
    number: '16',
    regionName: 'Khar',
    hubUrl: '/pest-control-khar/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Low-odor kitchen gel and concealed termite perimeter protection for designer veneered interiors, apartments, salons, and cafes across 14th Road, Linking Road, and Khar Danda.',
    image: makeImageSpec(
      'locKhar',
      'all-in-one-pest-control-khar-dedicated-page.jpg',
      'All In One Pest Control specialist serving apartments and boutique cafes in Khar',
      'Discreet interior woodwork and low-odor kitchen care across Khar.'
    ),
    localities: [
      { label: 'Khar (Main Hub)', url: '/pest-control-khar/' },
      ...(MICRO_LOCALITIES_BY_CITY.khar || []),
    ],
  },
  {
    id: 'bandra',
    number: '17',
    regionName: 'Bandra',
    hubUrl: '/pest-control-bandra/',
    group: 'mira-western',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Appointed service windows for heritage bungalows, Pali Hill apartments, Hill Road eateries, and BKC-adjacent corporate offices—protecting fine teak woodwork cleanly with zero lingering chemical odor.',
    image: makeImageSpec(
      'areaBandraWoodwork',
      'all-in-one-pest-control-bandra-dedicated-page.jpg',
      'All In One Pest Control technician inspecting solid teak door frames in a Bandra apartment',
      'Low-odor apartment, bungalow, and restaurant care across Bandra.'
    ),
    localities: [
      { label: 'Bandra (Main Hub)', url: '/pest-control-bandra/' },
      ...(MICRO_LOCALITIES_BY_CITY.bandra || []),
    ],
  },
  {
    id: 'powai',
    number: '18',
    regionName: 'Powai',
    hubUrl: '/pest-control-powai/',
    group: 'east-thane-palghar',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Scheduled visits across Hiranandani Gardens, Chandivali, Lake Homes, Nahar Amrit Shakti, and IIT Market focusing on lake-humidity mosquitoes, wood termites, and kitchen cockroaches.',
    image: makeImageSpec(
      'areaPowaiEastern',
      'all-in-one-pest-control-powai-dedicated-page.jpg',
      'All In One Pest Control specialist inspecting boundary drains beside high-rise residential towers in Powai',
      'Confirmed route slots for Hiranandani, Chandivali, and Nahar complexes.'
    ),
    localities: [
      { label: 'Powai (Main Hub)', url: '/pest-control-powai/' },
      ...(MICRO_LOCALITIES_BY_CITY.powai || []),
    ],
  },
  {
    id: 'ghatkopar',
    number: '19',
    regionName: 'Ghatkopar',
    hubUrl: '/pest-control-ghatkopar/',
    group: 'east-thane-palghar',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Serving Pant Nagar, Garodia Nagar, Tilak Nagar, and R-City surrounding societies & food streets with non-repellent ant baits, kitchen cockroach gel, and ground-level rodent stations.',
    image: makeImageSpec(
      'locGhatkopar',
      'all-in-one-pest-control-ghatkopar-dedicated-page.jpg',
      'All In One Pest Control technician servicing residential societies and shops in Ghatkopar',
      'Scheduled home and sweet-shop pest control in Ghatkopar East & West.'
    ),
    localities: [
      { label: 'Ghatkopar (Main Hub)', url: '/pest-control-ghatkopar/' },
      ...(MICRO_LOCALITIES_BY_CITY.ghatkopar || []),
    ],
  },
  {
    id: 'kurla',
    number: '20',
    regionName: 'Kurla',
    hubUrl: '/pest-control-kurla/',
    group: 'east-thane-palghar',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Covering Kurla West LBS Marg, Nehru Nagar, Kamani workshops, and BKC Connector buildings with structured false-ceiling rodent exclusion, commercial drain-fly treatment, and home cockroach gel.',
    image: makeImageSpec(
      'locKurla',
      'all-in-one-pest-control-kurla-dedicated-page.jpg',
      'All In One Pest Control specialist inspecting commercial shops and apartment buildings in Kurla',
      'Rodent exclusion and kitchen pest care across Kurla and LBS Marg.'
    ),
    localities: [
      { label: 'Kurla (Main Hub)', url: '/pest-control-kurla/' },
      ...(MICRO_LOCALITIES_BY_CITY.kurla || []),
    ],
  },
  {
    id: 'chembur',
    number: '21',
    regionName: 'Chembur',
    hubUrl: '/pest-control-chembur/',
    group: 'east-thane-palghar',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Planned visits across Diamond Garden, Sindhi Society, Tilak Nagar, Pestom Sagar, and Chembur Camp—ideal for older teak-frame subterranean termite barriers and garden compound mosquito control.',
    image: makeImageSpec(
      'locChembur',
      'all-in-one-pest-control-chembur-dedicated-page.jpg',
      'All In One Pest Control technician serving tree-lined bungalows and housing colonies in Chembur',
      'Preventive termite drilling and society mosquito care across Chembur.'
    ),
    localities: [
      { label: 'Chembur (Main Hub)', url: '/pest-control-chembur/' },
      ...(MICRO_LOCALITIES_BY_CITY.chembur || []),
    ],
  },
  {
    id: 'mulund',
    number: '22',
    regionName: 'Mulund',
    hubUrl: '/pest-control-mulund/',
    group: 'east-thane-palghar',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Serving Mulund West LBS Marg, Panch Rasta, Vaishali Nagar, and Neelam Nagar near Yeoor foothills for monsoon ants, garden mosquitoes, termite inspection, and family apartment hygiene.',
    image: makeImageSpec(
      'locMulund',
      'all-in-one-pest-control-mulund-dedicated-page.jpg',
      'All In One Pest Control specialist servicing residential towers and plazas in Mulund',
      'Scheduled home and society visits across Mulund East & West.'
    ),
    localities: [
      { label: 'Mulund (Main Hub)', url: '/pest-control-mulund/' },
      ...(MICRO_LOCALITIES_BY_CITY.mulund || []),
    ],
  },
  {
    id: 'thane',
    number: '23',
    regionName: 'Thane',
    hubUrl: '/pest-control-thane/',
    group: 'east-thane-palghar',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Direct Ghodbunder Road access for scheduled visits across Hiranandani Estate, Majiwada, Vartak Nagar, and Naupada—protecting modular interiors, garden pergolas, and co-operative compounds.',
    image: makeImageSpec(
      'areaThaneCorridor',
      'all-in-one-pest-control-thane-dedicated-page.jpg',
      'All In One Pest Control technician inspecting wooden pergola base for termite signs in a Thane housing complex',
      'Pre-booked termite, cockroach, and garden mosquito control across Thane.'
    ),
    localities: [
      { label: 'Thane (Main Hub)', url: '/pest-control-thane/' },
      { label: 'Ghodbunder Road', url: '/pest-control-ghodbunder-road/' },
      ...(MICRO_LOCALITIES_BY_CITY.thane || []),
    ],
  },
  {
    id: 'palghar',
    number: '24',
    regionName: 'Palghar',
    hubUrl: '/pest-control-palghar/',
    group: 'east-thane-palghar',
    branchId: 'nalasopara',
    isSameDayLocal: false,
    summary:
      'Scheduled Western Corridor coverage spanning Palghar Town, Boisar MIDC edges, Kelve Road, and Manor Road for independent homes, ground-soil termite barriers, farms, and industrial godowns.',
    image: makeImageSpec(
      'areaPalgharHomes',
      'all-in-one-pest-control-palghar-dedicated-page.jpg',
      'All In One Pest Control technician checking an independent residential bungalow plinth in Palghar',
      'Planned residential and storage-unit pest inspections across Palghar & Boisar.'
    ),
    localities: [
      { label: 'Palghar (Main Hub)', url: '/pest-control-palghar/' },
      { label: 'Boisar & MIDC Belt', url: '/pest-control-boisar/' },
      ...(MICRO_LOCALITIES_BY_CITY.palghar || []),
    ],
  },
];
