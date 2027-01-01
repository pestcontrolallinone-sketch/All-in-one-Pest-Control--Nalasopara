import { BRANCHES, BUSINESS, SOCIAL_PROFILES } from '../data/business';
import ProtectedEmailLink from './ProtectedEmailLink';

interface SiteFooterProps {
  onNavigate: (url: string) => void;
}

const FOOTER_SERVICES = [
  { label: 'Residential Pest Control', url: '/residential-pest-control/' },
  { label: 'Commercial Pest Control', url: '/commercial-pest-control/' },
  { label: 'Hotel & Restaurant Control', url: '/restaurant-hotel-pest-control/' },
  { label: 'Housing Society Control', url: '/apartment-society-pest-control/' },
  { label: 'Office & Shop Pest Control', url: '/office-shop-pest-control/' },
  { label: 'Warehouse & Industrial', url: '/warehouse-industrial-pest-control/' },
  { label: 'Cockroach Pest Control', url: '/cockroach-pest-control/' },
  { label: 'Termite Control', url: '/termite-control/' },
  { label: 'Bed Bug Treatment', url: '/bed-bug-pest-control/' },
  { label: 'Rat & Rodent Control', url: '/rat-rodent-control/' },
  { label: 'Mosquito Control', url: '/mosquito-control/' },
  { label: 'Annual Maintenance (AMC)', url: '/annual-maintenance-contract/' },
];

const FOOTER_AREAS = [
  { label: 'Nalasopara', url: '/pest-control-nalasopara/' },
  { label: 'Vasai', url: '/pest-control-vasai/' },
  { label: 'Virar', url: '/pest-control-virar/' },
  { label: 'Naigaon', url: '/pest-control-naigaon/' },
  { label: 'Mira Road', url: '/pest-control-mira-road/' },
  { label: 'Borivali', url: '/pest-control-borivali/' },
  { label: 'Andheri', url: '/pest-control-andheri/' },
  { label: 'Thane', url: '/pest-control-thane/' },
  { label: 'Navi Mumbai', url: '/pest-control-navi-mumbai/' },
  { label: 'Mumbai', url: '/pest-control-mumbai/' },
];

const FOOTER_COMPANY_LINKS = [
  { label: 'Home', url: '/' },
  { label: 'About Us', url: '/about-us/' },
  { label: 'Owner: Vivek Kumar Jha', url: '/owner-vivek-kumar-jha/' },
  { label: 'Our 4 Branches', url: '/branches/' },
  { label: 'Work Gallery', url: '/gallery/' },
  { label: 'Hygiene Blog', url: '/blog/' },
  { label: 'FAQs & Safety Guides', url: '/faqs/' },
  { label: 'Customer Reviews', url: '/reviews/' },
  { label: 'Privacy Policy', url: '/privacy-policy/' },
  { label: 'Terms & Conditions', url: '/terms-and-conditions/' },
  { label: 'HTML Sitemap', url: '/sitemap/' },
  { label: 'Contact Us', url: '/contact-us/' },
];

const FOOTER_PROFILES = SOCIAL_PROFILES.filter((s) =>
  [
    'google_maps',
    'google_maps_vasai',
    'google_maps_virar',
    'google_maps_naigaon',
    'google_reviews',
    'justdial',
    'indiamart',
    'facebook',
    'instagram',
    'youtube',
    'linkedin',
  ].includes(s.id)
);

export default function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div aria-hidden="true" className="premium-hairline-top w-full" />
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-24 sm:px-6 sm:pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand, Owner, Protected Email & Key Profiles */}
          <div className="space-y-4">
            <p className="font-display text-lg font-bold tracking-tight text-white">{BUSINESS.brandName}</p>
            <p className="text-xs leading-relaxed text-slate-400">
              Established {BUSINESS.establishedYear} · {BUSINESS.ownershipNote}. Careful home, housing society, and commercial pest control across Vasai-Virar, Palghar, Thane &amp; Mumbai.
            </p>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p>
                Sole Owner: <span className="font-semibold text-white">{BUSINESS.ownerName}</span>
              </p>
              <p>
                Udyam (MSME):{' '}
                <span className="font-mono font-semibold text-white">{BUSINESS.udyamRegistration}</span>
              </p>
              <p>
                Pest Control License No:{' '}
                <span className="font-mono font-bold text-gold-300">{BUSINESS.pestControlLicense}</span>
              </p>
              <p>
                Email: <ProtectedEmailLink className="font-semibold text-white hover:text-teal-300" />
              </p>
              <p>
                Hours: <span className="font-semibold text-slate-200">{BUSINESS.serviceHours}</span>
              </p>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-semibold text-white">Verified Business Profiles</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
                {FOOTER_PROFILES.map((profile) => (
                  <a
                    key={profile.id}
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-teal-400 hover:underline underline-offset-2"
                  >
                    {profile.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Verified Branch Addresses & Direct Phone Numbers */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white">Verified Branches (4)</h2>
            <ul className="space-y-3.5 text-xs leading-relaxed text-slate-300">
              {Object.values(BRANCHES).map((b) => (
                <li key={b.id}>
                  <a
                    href={`/branches/${b.id}/`}
                    onClick={(e) => handleNav(e, `/branches/${b.id}/`)}
                    className="font-bold text-white hover:text-teal-300"
                  >
                    {b.name}
                  </a>{' '}
                  ·{' '}
                  <a
                    href={`tel:${b.phoneDigits}`}
                    className="font-bold tabular-nums text-teal-200 hover:text-white"
                  >
                    {b.phone}
                  </a>
                  <p className="mt-0.5 font-semibold text-slate-200 leading-snug">{b.address}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services & Key Service Areas */}
          <div className="space-y-5">
            <div className="space-y-2.5">
              <h2 className="text-sm font-semibold text-white">Main Services</h2>
              <ul className="space-y-1.5 text-xs">
                {FOOTER_SERVICES.map((svc) => (
                  <li key={svc.url}>
                    <a
                      href={svc.url}
                      onClick={(e) => handleNav(e, svc.url)}
                      className="text-slate-400 transition-colors hover:text-teal-400"
                    >
                      {svc.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/pest-control-services/"
                    onClick={(e) => handleNav(e, '/pest-control-services/')}
                    className="font-medium text-teal-400 hover:underline"
                  >
                    All 20 Services →
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2 border-t border-slate-800 pt-4">
              <h2 className="text-sm font-semibold text-white">Service Areas</h2>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                {FOOTER_AREAS.map((loc) => (
                  <a
                    key={loc.url}
                    href={loc.url}
                    onClick={(e) => handleNav(e, loc.url)}
                    className="text-slate-400 hover:text-teal-400"
                  >
                    {loc.label}
                  </a>
                ))}
                <a
                  href="/service-areas/"
                  onClick={(e) => handleNav(e, '/service-areas/')}
                  className="font-medium text-teal-400 hover:underline"
                >
                  All 32 Areas →
                </a>
              </div>
            </div>
          </div>

          {/* Company, Guides & Legal */}
          <div className="space-y-2.5">
            <h2 className="text-sm font-semibold text-white">Company, Guides &amp; Legal</h2>
            <ul className="space-y-1.5 text-xs">
              {FOOTER_COMPANY_LINKS.map((p) => (
                <li key={p.url}>
                  <a
                    href={p.url}
                    onClick={(e) => handleNav(e, p.url)}
                    className="text-slate-400 transition-colors hover:text-teal-400"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {BUSINESS.brandName}. All Rights Reserved.</p>
          <p className="text-slate-400">Developed &amp; Managed by All In One – Digital Marketing</p>
        </div>
      </div>
    </footer>
  );
}
