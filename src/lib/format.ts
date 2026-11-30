import type { Approval, Method } from './schema';

const usd = (n: number) => n.toLocaleString('en-US');

export function formatPrice(price: Method['price']): string {
  const { minUsd, maxUsd, unit } = price;
  if (unit === 'free') return 'Free';
  if (minUsd === 0 && maxUsd === 0) return 'Not priced yet';
  if (minUsd === 0) {
    return unit === 'one-time' ? `Up to $${usd(maxUsd)} one-time` : `Up to $${usd(maxUsd)} / ${unit}`;
  }
  const range = minUsd === maxUsd ? `$${usd(minUsd)}` : `$${usd(minUsd)}–${usd(maxUsd)}`;
  return unit === 'one-time' ? `${range} one-time` : `${range} / ${unit}`;
}

export type StatusText = 'Approved' | 'In trials' | 'Experimental' | 'Not approved' | 'N/A';

// Most advanced first, so a lower index wins.
const ORDER: [Approval, StatusText, string][] = [
  ['approved', 'Approved', 'approved'],
  ['trials', 'In trials', 'in trials'],
  ['experimental', 'Experimental', 'experimental'],
  ['not-approved', 'Not approved', 'not approved'],
  ['not-applicable', 'N/A', 'not applicable'],
];
const rank = (a: Approval) => ORDER.findIndex(([k]) => k === a);

export function statusLabel(status: Method['status']): { label: StatusText; detail: string } {
  const word = (a: Approval) => ORDER[rank(a)][2];
  const label = ORDER[Math.min(rank(status.fda), rank(status.ema))][1];
  return { label, detail: `FDA: ${word(status.fda)} · EMA: ${word(status.ema)} (checked ${status.checked})` };
}

export const CATEGORY_LABELS: Record<Method['category'], string> = {
  diet: 'Diet',
  exercise: 'Exercise',
  behavior: 'Behavior & lifestyle',
  medication: 'Medication',
  surgery: 'Surgery',
  'endoscopic-device': 'Endoscopic & devices',
  supplement: 'Supplements',
  fad: 'Popular fads',
};

export const FIT_LABELS = { best: 'Good fit', careful: 'Use caution', avoid: 'Avoid' } as const;

/** "2026-11" -> "November 2026" */
export function monthLabel(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1)).toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
