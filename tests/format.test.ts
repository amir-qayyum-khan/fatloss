import { describe, expect, it } from 'vitest';
import { formatPrice, monthLabel, statusLabel } from '../src/lib/format';

describe('formatPrice', () => {
  it('formats a monthly range with an en dash and thousands separators', () => {
    expect(formatPrice({ minUsd: 200, maxUsd: 1350, unit: 'month', drivers: 'd' })).toBe('$200–1,350 / month');
  });
  it('says Free for free methods', () => {
    expect(formatPrice({ minUsd: 0, maxUsd: 0, unit: 'free', drivers: 'd' })).toBe('Free');
  });
  it('formats one-time costs', () => {
    expect(formatPrice({ minUsd: 9000, maxUsd: 25000, unit: 'one-time', drivers: 'd' })).toBe('$9,000–25,000 one-time');
  });
  it('shows a single value when min equals max', () => {
    expect(formatPrice({ minUsd: 60, maxUsd: 60, unit: 'year', drivers: 'd' })).toBe('$60 / year');
  });
  it('says Not priced yet when non-free min and max are 0', () => {
    expect(formatPrice({ minUsd: 0, maxUsd: 0, unit: 'month', drivers: 'd' })).toBe('Not priced yet');
  });
  it('formats zero-to-max ranges cleanly', () => {
    expect(formatPrice({ minUsd: 0, maxUsd: 10000, unit: 'one-time', drivers: 'd' })).toBe('Up to $10,000 one-time');
  });
});

describe('statusLabel', () => {
  it('uses the most advanced of FDA and EMA', () => {
    expect(statusLabel({ fda: 'trials', ema: 'approved', checked: '2026-11' })).toEqual({
      label: 'Approved',
      detail: 'FDA: in trials · EMA: approved (checked 2026-11)',
    });
  });
  it('maps each level', () => {
    expect(statusLabel({ fda: 'experimental', ema: 'not-approved', checked: '2026-11' }).label).toBe('Experimental');
    expect(statusLabel({ fda: 'not-approved', ema: 'not-approved', checked: '2026-11' }).label).toBe('Not approved');
    expect(statusLabel({ fda: 'not-applicable', ema: 'not-applicable', checked: '2026-11' }).label).toBe('N/A');
    expect(statusLabel({ fda: 'not-applicable', ema: 'trials', checked: '2026-11' }).label).toBe('In trials');
  });
});

describe('monthLabel', () => {
  it('spells out the month', () => {
    expect(monthLabel('2026-11')).toBe('November 2026');
    expect(monthLabel('2027-01')).toBe('January 2027');
  });
});
