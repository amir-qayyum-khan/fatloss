// Pure guide engine: no DOM, no Astro. Types only from schema so zod stays out of the browser bundle.
import type { Category, Fit, Method } from './schema';

export type Profile = {
  sex: 'woman' | 'man' | 'child';
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  conditions: string[];
  prefs: Category[];
  budget: '$' | '$$' | '$$$' | null;
};
export type GuideMethod = Pick<Method, 'name' | 'category' | 'summary' | 'audience' | 'conditions' | 'price' | 'safety' | 'isNew'> & { slug: string };
export type Placed = { slug: string; name: string; reason: string };
type Band = '$' | '$$' | '$$$';

const RANK: Record<Fit, number> = { best: 0, careful: 1, avoid: 2 };
export const worst = (a: Fit, b: Fit): Fit => (RANK[a] >= RANK[b] ? a : b);

export function bmi(heightCm: number | null, weightKg: number | null): number | null {
  if (heightCm == null || weightKg == null) return null;
  if (!(heightCm >= 50 && heightCm <= 250 && weightKg >= 10 && weightKg <= 400)) return null;
  const m = heightCm / 100;
  return Math.round((weightKg / (m * m)) * 10) / 10;
}

const BANDS: Band[] = ['$', '$$', '$$$'];

export function priceBand(price: Method['price']): Band {
  const { unit, maxUsd } = price;
  if (unit === 'free') return '$';
  if (unit === 'one-time') return maxUsd <= 500 ? '$' : maxUsd <= 5000 ? '$$' : '$$$';
  const monthly = unit === 'year' ? maxUsd / 12 : maxUsd;
  return monthly <= 50 ? '$' : monthly <= 500 ? '$$' : '$$$';
}

export function evaluate(p: Profile, ms: GuideMethod[]) {
  const out = { best: [] as Placed[], careful: [] as Placed[], avoid: [] as Placed[], other: [] as Placed[] };
  const scores = new Map<string, number>();

  for (const m of ms) {
    if (p.prefs.length && !p.prefs.includes(m.category)) continue;
    const aud = m.audience[p.sex === 'child' ? 'kids' : p.sex === 'man' ? 'men' : 'women'];
    let fit: Fit = aud.fit;
    let reason = aud.note;
    if (p.sex === 'child') {
      const min = m.audience.kids.minAge;
      if (p.age != null && min !== undefined && p.age < min) {
        fit = 'avoid';
        reason = `Not for under-${min}s`;
      }
    }
    let missing: string | undefined;
    let matchedCondition = false;
    for (const c of p.conditions) {
      const e = m.conditions[c];
      if (!e) { missing ??= c; continue; }
      matchedCondition = true;
      const next = worst(fit, e.fit);
      // Only a condition that changes (or ties) the verdict supplies the reason; a milder one must not mask a worse one.
      if (RANK[e.fit] >= RANK[fit]) reason = e.reason;
      fit = next;
    }
    if (missing && fit === 'best') {
      fit = 'careful';
      reason = matchedCondition
        ? `${reason} (No data for ${missing} — ask your doctor)`
        : `No data for ${missing}, ask your doctor`;
    }
    if (fit === 'best' && (m.category === 'medication' || m.category === 'surgery' || m.category === 'endoscopic-device')) {
      const userBmi = bmi(p.heightCm, p.weightKg);
      const threshold = m.category === 'surgery'
        ? (p.conditions.includes('type-2-diabetes') ? 30 : 35)
        : (['type-2-diabetes', 'high-blood-pressure', 'heart-disease', 'pcos', 'joint-problems'].some((c) => p.conditions.includes(c)) ? 27 : 30);
      if (userBmi === null) {
        fit = 'careful';
        reason = 'Needs a doctor to check your BMI';
      } else if (userBmi < threshold) {
        fit = 'careful';
        reason = `Usually for BMI ${threshold}+; ask your doctor`;
      }
    }
    scores.set(m.slug, m.safety.score);
    let group: keyof typeof out = fit;
    if (fit === 'best' && p.budget && BANDS.indexOf(priceBand(m.price)) > BANDS.indexOf(p.budget)) {
      group = 'other';
      reason = 'Over your budget';
    }
    out[group].push({ slug: m.slug, name: m.name, reason });
  }

  for (const g of Object.values(out)) {
    g.sort((a, b) => scores.get(b.slug)! - scores.get(a.slug)! || a.name.localeCompare(b.name));
  }
  return out;
}
