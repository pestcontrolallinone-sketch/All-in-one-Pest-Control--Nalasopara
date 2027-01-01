import { useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BRANCHES } from '../data/business';

interface SiteHeaderProps {
  currentPath: string;
  onNavigate: (url: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', url: '/' },
  { label: 'About Us', url: '/about-us/' },
  { label: 'Services', url: '/pest-control-services/' },
  { label: 'Service Areas', url: '/service-areas/' },
  { label: 'Branches', url: '/branches/' },
  { label: 'Gallery', url: '/gallery/' },
  { label: 'Blog', url: '/blog/' },
  { label: 'FAQs', url: '/faqs/' },
  { label: 'Contact', url: '/contact-us/' },
];

const MOBILE_EXTRA_ITEMS: { label: string; url: string }[] = [];

export default function SiteHeader({ currentPath, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, url: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(url);
  };

  return (
    <header className="site-header sticky top-0 z-40 border-b border-slate-200/90 bg-[#fbfaf7]/94 backdrop-blur-md">
      <div aria-hidden="true" className="premium-hairline-top w-full" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500 sm:text-lg"
        >
          All In One Pest Control
        </a>

        {/* Zone 2: Recommended 9 single-line navigation links */}
        <nav aria-label="Primary navigation" className="site-desktop-nav hidden xl:flex items-center gap-4 2xl:gap-5">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.url;
            return (
              <a
                key={item.url}
                href={item.url}
                onClick={(e) => handleLinkClick(e, item.url)}
                className={`text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-teal-700 hover:underline decoration-gold-400 underline-offset-4 ${
                  active ? 'text-teal-800 underline decoration-gold-500 font-semibold' : 'text-slate-600'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + mobile/tablet menu button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={`tel:${BRANCHES.nalasopara.phoneDigits}`}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-lg border border-gold-400/40 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-teal-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
          >
            <Phone className="h-3.5 w-3.5 text-gold-300" />
            Call Now
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="site-mobile-btn inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-[#fbfaf7] px-4 py-4 xl:hidden">
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {[...NAV_ITEMS, ...MOBILE_EXTRA_ITEMS].map((item) => {
              const active = currentPath === item.url;
              return (
                <a
                  key={item.url}
                  href={item.url}
                  onClick={(e) => handleLinkClick(e, item.url)}
                  className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium ${
                    active ? 'bg-teal-50 font-semibold text-teal-900' : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-200 pt-3 sm:grid-cols-2">
            <a
              href={`tel:${BRANCHES.nalasopara.phoneDigits}`}
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-gold-400/40 bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-teal-900 tabular-nums"
            >
              <Phone className="h-4 w-4 text-gold-300" />
              Call Now (+91 7250384494)
            </a>
            <a
              href={BRANCHES.nalasopara.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4 text-teal-700" />
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
