import { describe, expect, it } from 'vitest';
import { bmi, evaluate, priceBand, worst, type GuideMethod, type Profile } from '../src/lib/guide';

const a = (fit: string, note = 'n') => ({ fit, note });
const src = 'https://example.com';
const ms = [
  {
    slug: 'semaglutide', name: 'Semaglutide', category: 'medication', summary: 's', isNew: true,
    audience: { women: a('best'), men: a('best'), kids: { ...a('careful'), minAge: 12 } },
    conditions: {}, price: { minUsd: 200, maxUsd: 1350, unit: 'month', drivers: 'd' },
    safety: { score: 3, reason: 'r', source: src },
  },
  {
    slug: 'crunches', name: 'Crunches', category: 'exercise', summary: 's', isNew: false,
    audience: { women: a('best'), men: a('best'), kids: a('best') },
    conditions: { hernia: { fit: 'avoid', reason: 'Strain worsens hernia', source: src } },
    price: { minUsd: 0, maxUsd: 0, unit: 'free', drivers: 'd' },
    safety: { score: 4, reason: 'r', source: src },
  },
  {
    slug: 'walking', name: 'Walking', category: 'exercise', summary: 's', isNew: false,
    audience: { women: a('best'), men: a('best'), kids: a('best') },
    conditions: {}, price: { minUsd: 0, maxUsd: 0, unit: 'free', drivers: 'd' },
    safety: { score: 5, reason: 'r', source: src },
  },
  {
    slug: 'vlcd', name: 'VLCD', category: 'diet', summary: 's', isNew: false,
    audience: { women: a('best'), men: a('best'), kids: a('avoid') },
    conditions: {
      t2diabetes: { fit: 'careful', reason: 'Needs medical supervision', source: src },
      hernia: { fit: 'best', reason: 'Fine', source: src },
    },
    price: { minUsd: 100, maxUsd: 900, unit: 'month', drivers: 'd' },
    safety: { score: 2, reason: 'r', source: src },
  },
] as unknown as GuideMethod[];

const p = (o: Partial<Profile> = {}): Profile => ({
  sex: 'woman', age: 30, heightCm: null, weightKg: null, conditions: [], prefs: [], budget: null, ...o,
});
const slugs = (g: { slug: string }[]) => g.map((x) => x.slug);

describe('evaluate', () => {
  it('child aged 10 picking medicine gets semaglutide in avoid', () => {
    const r = evaluate(p({ sex: 'child', age: 10, prefs: ['medication'] }), ms);
    expect(slugs(r.avoid)).toEqual(['semaglutide']);
    expect(r.avoid[0].reason).toBe('Not for under-12s');
  });
  it('child aged 14 gets semaglutide in careful, never best', () => {
    const r = evaluate(p({ sex: 'child', age: 14 }), ms);
    expect(slugs(r.careful)).toContain('semaglutide');
    expect(slugs(r.best)).not.toContain('semaglutide');
  });
  it('child with null age uses kids fit as-is', () => {
    const r = evaluate(p({ sex: 'child', age: null }), ms);
    expect(slugs(r.careful)).toContain('semaglutide');
  });
  it('hernia puts crunches in avoid with hernia reason', () => {
    const r = evaluate(p({ conditions: ['hernia'] }), ms);
    expect(slugs(r.avoid)).toEqual(['crunches']);
    expect(r.avoid[0].reason).toBe('Strain worsens hernia');
  });
  it('worst wins: method best for diabetes but avoid for hernia lands in avoid', () => {
    const m = [{ ...ms[1], conditions: { t2diabetes: { fit: 'best', reason: 'ok', source: src }, hernia: { fit: 'avoid', reason: 'bad', source: src } } }] as unknown as GuideMethod[];
    const r = evaluate(p({ conditions: ['t2diabetes', 'hernia'] }), m);
    expect(slugs(r.avoid)).toEqual(['crunches']);
  });
  it('no conditions and no prefs returns walking in best and caps medication without BMI', () => {
    const r = evaluate(p(), ms);
    expect(slugs(r.best)).toEqual(['walking', 'crunches', 'vlcd']);
    expect(slugs(r.careful)).toEqual(['semaglutide']);
    expect(r.careful[0].reason).toBe('Needs a doctor to check your BMI');
  });
  it('adult with BMI >= 30 gets semaglutide in best', () => {
    const r = evaluate(p({ heightCm: 170, weightKg: 95 }), ms);
    expect(slugs(r.best)).toContain('semaglutide');
  });
  it('adult with BMI below threshold gets semaglutide in careful', () => {
    const r = evaluate(p({ heightCm: 170, weightKg: 70 }), ms);
    expect(slugs(r.careful)).toContain('semaglutide');
    expect(r.careful.find((x) => x.slug === 'semaglutide')!.reason).toBe('Usually for BMI 30+; ask your doctor');
  });
  it('selected condition without entry caps a best method at careful', () => {
    const r = evaluate(p({ conditions: ['t2diabetes'] }), ms);
    expect(slugs(r.careful)).toContain('walking');
    expect(r.careful.find((x) => x.slug === 'walking')!.reason).toBe('No data for t2diabetes, ask your doctor');
    expect(slugs(r.careful)).toContain('vlcd');
    expect(slugs(r.other)).toEqual([]);
  });
  it('preserves matched condition reason when another condition has no data', () => {
    const m = [{ ...ms[2], conditions: { t2diabetes: { fit: 'best', reason: 'Helps blood sugar', source: src } } }] as unknown as GuideMethod[];
    const r = evaluate(p({ conditions: ['t2diabetes', 'hernia'] }), m);
    expect(slugs(r.careful)).toEqual(['walking']);
    expect(r.careful[0].reason).toBe('Helps blood sugar (No data for hernia — ask your doctor)');
  });
  it('budget $ moves a $$$ best method to other', () => {
    const r = evaluate(p({ budget: '$', heightCm: 170, weightKg: 95 }), ms);
    expect(slugs(r.other)).toContain('semaglutide');
    expect(r.other.find((x) => x.slug === 'semaglutide')!.reason).toBe('Over your budget');
    expect(slugs(r.best)).toContain('walking');
  });
  it("prefs ['exercise'] excludes semaglutide from every group", () => {
    const r = evaluate(p({ prefs: ['exercise'] }), ms);
    expect([...r.best, ...r.careful, ...r.avoid, ...r.other].map((x) => x.slug)).not.toContain('semaglutide');
  });
});

describe('helpers', () => {
  it('bmi', () => {
    expect(bmi(0, 70)).toBeNull();
    expect(bmi(170, 900)).toBeNull();
    expect(bmi(null, 70)).toBeNull();
    expect(bmi(170, 70)).toBe(24.2);
  });
  it('priceBand', () => {
    expect(priceBand({ unit: 'month', minUsd: 200, maxUsd: 1350, drivers: '' })).toBe('$$$');
    expect(priceBand({ unit: 'free', minUsd: 0, maxUsd: 0, drivers: '' })).toBe('$');
    expect(priceBand({ unit: 'year', minUsd: 0, maxUsd: 600, drivers: '' })).toBe('$');
    expect(priceBand({ unit: 'one-time', minUsd: 0, maxUsd: 5000, drivers: '' })).toBe('$$');
    expect(priceBand({ unit: 'one-time', minUsd: 0, maxUsd: 5001, drivers: '' })).toBe('$$$');
  });
  it('worst', () => {
    expect(worst('best', 'careful')).toBe('careful');
    expect(worst('avoid', 'careful')).toBe('avoid');
    expect(worst('best', 'best')).toBe('best');
  });
});
