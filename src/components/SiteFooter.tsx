import { BRANCHES, BUSINESS, SOCIAL_PROFILES } from '../data/business';
import { MAIN_PAGES } from '../data/mainPages';
import { SERVICE_PAGES } from '../data/servicePages';
import { LOCATION_PAGES } from '../data/locationPages';

interface SiteFooterProps {
  onNavigate: (url: string) => void;
}

export default function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    onNavigate(url);
  };

  const quickAreaLinks = LOCATION_PAGES.filter((loc) =>
    [
      '/pest-control-nalasopara/',
      '/pest-control-vasai/',
      '/pest-control-virar/',
      '/pest-control-naigaon/',
      '/pest-control-mira-road/',
      '/pest-control-borivali/',
      '/pest-control-andheri/',
      '/pest-control-thane/',
      '/pest-control-navi-mumbai/',
      '/pest-control-pune/',
      '/pest-control-mumbai/',
      '/pest-control-maharashtra/',
    ].includes(loc.url)
  );

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand, About Us, Owner & Verified Social/Google Links */}
          <div className="space-y-4">
            <p className="font-display text-lg font-bold text-white">{BUSINESS.brandName}</p>
            <p className="text-xs leading-relaxed text-slate-400">
              Established {BUSINESS.establishedYear} · {BUSINESS.ownershipNote}. Careful home, housing society, and shop pest control across Vasai-Virar, Nalasopara, Naigaon, Palghar, Thane, Mumbai &amp; Maharashtra.
            </p>
            <div className="space-y-1 text-xs text-slate-400">
              <p>
                Sole Owner: <span className="text-slate-200">{BUSINESS.ownerName}</span>
              </p>
              <p>
                Udyam (MSME):{' '}
                <span className="font-mono text-slate-200">{BUSINESS.udyamRegistration}</span>
              </p>
              <p>
                Email:{' '}
                <a href={`mailto:${BUSINESS.email}`} className="text-slate-200 hover:text-teal-400">
                  {BUSINESS.email}
                </a>
              </p>
              <p>Hours: {BUSINESS.serviceHours}</p>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-semibold text-white">
                Google Business Profile &amp; Social Links
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs">
                {SOCIAL_PROFILES.map((profile) => (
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
            <ul className="space-y-3 text-xs leading-relaxed text-slate-400">
              {Object.values(BRANCHES).map((b) => (
                <li key={b.id}>
                  <a
                    href={`/branches/${b.id}/`}
                    onClick={(e) => handleNav(e, `/branches/${b.id}/`)}
                    className="font-medium text-slate-200 hover:text-teal-400"
                  >
                    {b.name}
                  </a>
                  <p className="mt-0.5 tabular-nums">
                    <a href={`tel:${b.phoneDigits}`} className="text-teal-300 hover:text-white">
                      {b.phone}
                    </a>
                  </p>
                  <p className="mt-0.5 text-slate-500">{b.address}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Key Service Areas */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-white">Main Services</h2>
              <ul className="grid grid-cols-1 gap-1.5 text-xs">
                {SERVICE_PAGES.map((svc) => (
                  <li key={svc.url}>
                    <a
                      href={svc.url}
                      onClick={(e) => handleNav(e, svc.url)}
                      className="text-slate-400 transition-colors hover:text-teal-400"
                    >
                      {svc.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 border-t border-slate-800 pt-4">
              <h2 className="text-sm font-semibold text-white">Service Areas</h2>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs">
                {quickAreaLinks.map((loc) => (
                  <a
                    key={loc.url}
                    href={loc.url}
                    onClick={(e) => handleNav(e, loc.url)}
                    className="text-slate-400 hover:text-teal-400"
                  >
                    {loc.locationMeta?.cityOrArea}
                  </a>
                ))}
                <a
                  href="/service-areas/"
                  onClick={(e) => handleNav(e, '/service-areas/')}
                  className="font-medium text-teal-400 hover:underline"
                >
                  All {LOCATION_PAGES.length} Areas
                </a>
              </div>
            </div>
          </div>

          {/* Complete Company Pages, Policies & Sitemap */}
          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-white">Company, Guides &amp; Legal</h2>
            <ul className="grid grid-cols-1 gap-1.5 text-xs">
              {MAIN_PAGES.map((p) => (
                <li key={p.url}>
                  <a
                    href={p.url}
                    onClick={(e) => handleNav(e, p.url)}
                    className="text-slate-400 transition-colors hover:text-teal-400"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {BUSINESS.brandName}. All Rights Reserved.</p>
          <p className="text-slate-400">Developed &amp; Managed by All In One – Digital Marketing</p>
        </div>
      </div>
    </footer>
  );
}
