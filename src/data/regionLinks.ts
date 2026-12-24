/**
 * Lightweight link-only index of the 68 curated East/West & Priority Hub pages
 * so HomeView and ServiceRegions never pull the full locality content database
 * into the initial homepage JS bundle.
 */
export const REGION_LOCALITY_LINKS: Record<string, { label: string; url: string }[]> = {
  nalasopara: [
    { label: 'Nalasopara East', url: '/pest-control-nalasopara-east/' },
    { label: 'Nalasopara West', url: '/pest-control-nalasopara-west/' },
    { label: 'Yashvant Viva Township', url: '/pest-control-yashvant-viva/' },
  ],
  vasai: [
    { label: 'Vasai East', url: '/pest-control-vasai-east/' },
    { label: 'Vasai West', url: '/pest-control-vasai-west/' },
    { label: 'Evershine City', url: '/pest-control-evershine-city/' },
  ],
  virar: [
    { label: 'Virar East', url: '/pest-control-virar-east/' },
    { label: 'Virar West', url: '/pest-control-virar-west/' },
    { label: 'Global City Virar', url: '/pest-control-global-city-virar/' },
  ],
  naigaon: [
    { label: 'Naigaon East', url: '/pest-control-naigaon-east/' },
    { label: 'Naigaon West', url: '/pest-control-naigaon-west/' },
    { label: 'Rashmi Star City', url: '/pest-control-rashmi-star-city/' },
  ],
  'mira-road': [
    { label: 'Mira Road East', url: '/pest-control-mira-road-east/' },
    { label: 'Mira Road West', url: '/pest-control-mira-road-west/' },
  ],
  bhayandar: [
    { label: 'Bhayandar East', url: '/pest-control-bhayandar-east/' },
    { label: 'Bhayandar West', url: '/pest-control-bhayandar-west/' },
  ],
  dahisar: [
    { label: 'Dahisar East', url: '/pest-control-dahisar-east/' },
    { label: 'Dahisar West', url: '/pest-control-dahisar-west/' },
  ],
  borivali: [
    { label: 'Borivali East', url: '/pest-control-borivali-east/' },
    { label: 'Borivali West', url: '/pest-control-borivali-west/' },
  ],
  kandivali: [
    { label: 'Kandivali East', url: '/pest-control-kandivali-east/' },
    { label: 'Kandivali West', url: '/pest-control-kandivali-west/' },
  ],
  malad: [
    { label: 'Malad East', url: '/pest-control-malad-east/' },
    { label: 'Malad West', url: '/pest-control-malad-west/' },
  ],
  goregaon: [
    { label: 'Goregaon East', url: '/pest-control-goregaon-east/' },
    { label: 'Goregaon West', url: '/pest-control-goregaon-west/' },
  ],
  jogeshwari: [
    { label: 'Jogeshwari East', url: '/pest-control-jogeshwari-east/' },
    { label: 'Jogeshwari West', url: '/pest-control-jogeshwari-west/' },
  ],
  andheri: [
    { label: 'Andheri East', url: '/pest-control-andheri-east/' },
    { label: 'Andheri West', url: '/pest-control-andheri-west/' },
  ],
  'vile-parle': [
    { label: 'Vile Parle East', url: '/pest-control-vile-parle-east/' },
    { label: 'Vile Parle West', url: '/pest-control-vile-parle-west/' },
  ],
  santacruz: [
    { label: 'Santacruz East', url: '/pest-control-santacruz-east/' },
    { label: 'Santacruz West', url: '/pest-control-santacruz-west/' },
  ],
  khar: [
    { label: 'Khar East', url: '/pest-control-khar-east/' },
    { label: 'Khar West', url: '/pest-control-khar-west/' },
  ],
  bandra: [
    { label: 'Bandra East', url: '/pest-control-bandra-east/' },
    { label: 'Bandra West', url: '/pest-control-bandra-west/' },
  ],
  ghatkopar: [
    { label: 'Ghatkopar East', url: '/pest-control-ghatkopar-east/' },
    { label: 'Ghatkopar West', url: '/pest-control-ghatkopar-west/' },
    { label: 'Vikhroli East', url: '/pest-control-vikhroli-east/' },
    { label: 'Vikhroli West', url: '/pest-control-vikhroli-west/' },
  ],
  kurla: [
    { label: 'Kurla East', url: '/pest-control-kurla-east/' },
    { label: 'Kurla West', url: '/pest-control-kurla-west/' },
  ],
  chembur: [
    { label: 'Chembur East', url: '/pest-control-chembur-east/' },
    { label: 'Chembur West', url: '/pest-control-chembur-west/' },
  ],
  mulund: [
    { label: 'Mulund East', url: '/pest-control-mulund-east/' },
    { label: 'Mulund West', url: '/pest-control-mulund-west/' },
    { label: 'Bhandup East', url: '/pest-control-bhandup-east/' },
    { label: 'Bhandup West', url: '/pest-control-bhandup-west/' },
  ],
  thane: [
    { label: 'Thane East', url: '/pest-control-thane-east/' },
    { label: 'Thane West', url: '/pest-control-thane-west/' },
  ],
  palghar: [
    { label: 'Palghar East', url: '/pest-control-palghar-east/' },
    { label: 'Palghar West', url: '/pest-control-palghar-west/' },
  ],
  'south-mumbai': [
    { label: 'Dadar East', url: '/pest-control-dadar-east/' },
    { label: 'Dadar West', url: '/pest-control-dadar-west/' },
    { label: 'Worli', url: '/pest-control-worli/' },
  ],
  'kalyan-dombivli': [
    { label: 'Kalyan East', url: '/pest-control-kalyan-east/' },
    { label: 'Kalyan West', url: '/pest-control-kalyan-west/' },
    { label: 'Dombivli East', url: '/pest-control-dombivli-east/' },
    { label: 'Dombivli West', url: '/pest-control-dombivli-west/' },
  ],
  'navi-mumbai': [
    { label: 'Vashi', url: '/pest-control-vashi/' },
    { label: 'Nerul East', url: '/pest-control-nerul-east/' },
    { label: 'Nerul West', url: '/pest-control-nerul-west/' },
    { label: 'Kharghar', url: '/pest-control-kharghar/' },
    { label: 'Panvel East', url: '/pest-control-panvel-east/' },
    { label: 'Panvel West', url: '/pest-control-panvel-west/' },
  ],
  pune: [
    { label: 'Pimpri-Chinchwad', url: '/pest-control-pimpri-chinchwad/' },
    { label: 'Hinjewadi', url: '/pest-control-hinjewadi/' },
  ],
  maharashtra: [
    { label: 'Chhatrapati Sambhajinagar', url: '/pest-control-chhatrapati-sambhajinagar/' },
    { label: 'Kolhapur', url: '/pest-control-kolhapur/' },
    { label: 'Solapur', url: '/pest-control-solapur/' },
    { label: 'Boisar & Tarapur', url: '/pest-control-boisar-tarapur/' },
  ],
};
