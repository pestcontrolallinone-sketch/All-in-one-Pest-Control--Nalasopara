import { useState } from 'react';
import { ExternalLink, Globe, MapPin, Star } from 'lucide-react';
import { SOCIAL_PROFILES } from '../data/business';
import { SocialProfile } from '../types/seo';

interface SocialProfilesSectionProps {
  compact?: boolean;
}

function PlatformIcon({ id }: { id: SocialProfile['id'] }) {
  switch (id) {
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-[#1877F2]" fill="currentColor" aria-hidden="true">
          <path d="M22 12.07C22 6.505 17.523 2 12 2S2 6.505 2 12.07c0 5.027 3.657 9.193 8.438 9.93v-7.024H7.898v-2.906h2.54V9.855c0-2.52 1.492-3.913 3.777-3.913 1.094 0 2.238.196 2.238.196v2.476h-1.26c-1.243 0-1.63.775-1.63 1.57v1.886h2.773l-.443 2.906h-2.33V22c4.78-.737 8.437-4.903 8.437-9.93Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-[#E4405F]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-slate-900" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-2.3 5.2" />
          <path d="M15.5 11.8c0 2.1-1.3 3.4-3.3 3.4-1.7 0-2.8-1-2.8-2.4 0-1.5 1.2-2.4 3.1-2.4 1.1 0 2 .2 2.9.6-.2-2-.9-3-2.5-3-1.2 0-2.1.5-2.6 1.2" />
          <path d="M15.4 11c.5 2.3.1 4.2-1.1 5.3" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-[#FF0000]" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a2.999 2.999 0 0 0-2.111-2.125C19.524 3.55 12 3.55 12 3.55s-7.524 0-9.387.511A2.999 2.999 0 0 0 .502 6.186C0 8.062 0 12 0 12s0 3.938.502 5.814a2.999 2.999 0 0 0 2.111 2.125C4.476 20.45 12 20.45 12 20.45s7.524 0 9.387-.511a2.999 2.999 0 0 0 2.111-2.125C24 15.938 24 12 24 12s0-3.938-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-[#0A66C2]" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-slate-900" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-[#16A34A]" fill="currentColor" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.313-4.984-4.359-5.141-4.563-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438Z" />
        </svg>
      );
    case 'google_maps':
    case 'google_maps_virar':
    case 'google_maps_naigaon':
      return <MapPin className="h-5 w-5 shrink-0 text-[#EA4335]" aria-hidden="true" />;
    case 'google_reviews':
      return <Star className="h-5 w-5 shrink-0 fill-[#FBBC05] text-[#FBBC05]" aria-hidden="true" />;
    case 'justdial':
      return (
        <span
          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#FF6B00] text-[10px] font-extrabold tracking-tight text-white"
          aria-hidden="true"
        >
          Jd
        </span>
      );
    case 'indiamart':
      return (
        <span
          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#2E3192] text-[10px] font-extrabold tracking-tight text-white"
          aria-hidden="true"
        >
          IM
        </span>
      );
    case 'tradeindia':
      return (
        <span
          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#DC2626] text-[10px] font-extrabold tracking-tight text-white"
          aria-hidden="true"
        >
          TI
        </span>
      );
    case 'indianyellowpages':
      return (
        <span
          className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#D97706] text-[10px] font-extrabold tracking-tight text-white"
          aria-hidden="true"
        >
          YP
        </span>
      );
    case 'localo':
      return <Globe className="h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />;
  }
}

export default function SocialProfilesSection({ compact = false }: SocialProfilesSectionProps) {
  const [expanded, setExpanded] = useState(!compact);
  const allDirectories = SOCIAL_PROFILES.filter((p) => p.category === 'directory');
  const allSocials = SOCIAL_PROFILES.filter((p) => p.category === 'social');
  const directories = expanded ? allDirectories : allDirectories.slice(0, 4);
  const socials = expanded ? allSocials : allSocials.slice(0, 4);

  return (
    <div
      className={
        compact
          ? 'border-t border-slate-200 pt-6 space-y-6'
          : 'rounded-xl border border-slate-200 bg-white p-6 space-y-6'
      }
    >
      {/* Verified Business Directories & Google Profiles */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Verified Business Listings &amp; Google Profiles
          </h3>
          <span className="text-xs text-slate-500">
            Google Profiles (Nalasopara · Virar · Naigaon) · Justdial · IndiaMART · TradeIndia
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {directories.map((profile) => (
            <ProfileLinkCard key={profile.id} profile={profile} />
          ))}
        </div>
      </div>

      {/* Official Social Media Profiles */}
      <div className="border-t border-slate-200 pt-5 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-sm font-bold text-slate-900">
            Official Social Media Profiles
          </h3>
          <span className="text-xs text-slate-500">
            Facebook · Instagram · Threads · YouTube · LinkedIn · X · WhatsApp
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((profile) => (
            <ProfileLinkCard key={profile.id} profile={profile} />
          ))}
        </div>

        {compact && (
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-xs font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-800 cursor-pointer"
            >
              {expanded
                ? 'Show Key Profiles Only'
                : `Show All ${SOCIAL_PROFILES.length} Verified Directories & Social Profiles`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function ProfileLinkCard({ profile }: { profile: SocialProfile }) {
  return (
    <a
      href={profile.url}
      target="_blank"
      rel="noopener noreferrer me"
      aria-label={`${profile.name} (${profile.handle})`}
      className="group flex items-center justify-between gap-2.5 rounded-lg border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 transition-colors duration-150 hover:border-teal-600 hover:bg-white"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <PlatformIcon id={profile.id} />
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-slate-900 group-hover:text-teal-700">
            {profile.name}
          </p>
          <p className="truncate text-[11px] text-slate-500">{profile.handle}</p>
        </div>
      </div>
      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-teal-700" />
    </a>
  );
}
