import { useEffect, useState } from 'react';

interface ProtectedEmailLinkProps {
  className?: string;
  label?: string;
}

const LOCAL_PART = 'pestcontrolallinone';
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
    const ssrText = label || `${LOCAL_PART} [at] ${DOMAIN_HOST} [dot] ${DOMAIN_TLD}`;
    return (
      <span className={className} data-protected-email="true">
        {ssrText}
      </span>
    );
  }

  const displayText = label || `${LOCAL_PART}@${DOMAIN_HOST}.${DOMAIN_TLD}`;

  return (
    <button
      type="button"
      data-protected-email="true"
      onClick={() => {
        window.location.href = buildObfuscatedEmailHref();
      }}
      title="Click to open email app"
      className={`${className} cursor-pointer bg-transparent p-0 text-left`}
    >
      {displayText}
    </button>
  );
}
