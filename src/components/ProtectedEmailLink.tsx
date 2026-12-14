import { useEffect, useState } from 'react';
import { BUSINESS } from '../data/business';

interface ProtectedEmailLinkProps {
  className?: string;
  label?: string;
}

const LOCAL_PART = 'Pestcontrolallinone';
const DOMAIN_HOST = 'gmail';
const DOMAIN_TLD = 'com';

export function buildObfuscatedEmailHref(subject?: string, body?: string): string {
  const address = `${LOCAL_PART}@${DOMAIN_HOST}.${DOMAIN_TLD}`;
  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return params.length > 0 ? `mailto:${address}?${params.join('&')}` : `mailto:${address}`;
}

export default function ProtectedEmailLink({
  className = 'font-medium text-teal-700 hover:underline',
  label,
}: ProtectedEmailLinkProps) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return (
      <span className={className} data-protected-email="true">
        {label || `${LOCAL_PART} [at] ${DOMAIN_HOST} [dot] ${DOMAIN_TLD}`}
      </span>
    );
  }

  return (
    <a href={`mailto:${BUSINESS.email}`} className={className}>
      {label || BUSINESS.email}
    </a>
  );
}
