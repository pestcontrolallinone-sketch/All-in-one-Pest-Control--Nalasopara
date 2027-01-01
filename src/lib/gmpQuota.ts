export const GMP_ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
export const GMP_QUOTA_EVENT = 'gmp-quota-exceeded';

export function isGmpQuotaError(err: unknown): boolean {
  if (!err) return false;
  if (typeof err === 'object') {
    const rec = err as { status?: unknown; code?: unknown; message?: unknown; name?: unknown };
    const status = String(rec.status ?? '');
    const code = String(rec.code ?? '');
    if (status === '429' || code === '429') return true;
    if (status === 'RESOURCE_EXHAUSTED' || status === 'OVER_QUERY_LIMIT') return true;
    if (code === 'RESOURCE_EXHAUSTED' || code === 'OVER_QUERY_LIMIT') return true;
    const text = `${String(rec.name ?? '')} ${String(rec.message ?? '')}`;
    return /OverQuotaMapError|QuotaExceededError|RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|\b429\b/i.test(
      text
    );
  }
  const msg = String(err);
  return /OverQuotaMapError|QuotaExceededError|RESOURCE_EXHAUSTED|OVER_QUERY_LIMIT|\b429\b/i.test(
    msg
  );
}

export function notifyGmpQuotaExceeded(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(GMP_QUOTA_EVENT));
}
