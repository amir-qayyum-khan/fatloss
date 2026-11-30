import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { conditionSchema, methodSchema } from '../src/lib/schema';

const load = (path: string) => parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const semaglutide = () => load('src/data/methods/semaglutide.yaml');

describe('methodSchema', () => {
  it('accepts semaglutide.yaml', () => {
    expect(() => methodSchema.parse(semaglutide())).not.toThrow();
  });

  it('rejects kids best for medication', () => {
    const m = semaglutide();
    m.audience.kids.fit = 'best';
    expect(methodSchema.safeParse(m).success).toBe(false);
  });

  it('rejects kids careful for medication without minAge', () => {
    const m = semaglutide();
    delete m.audience.kids.minAge;
    expect(methodSchema.safeParse(m).success).toBe(false);
  });

  it('rejects medication kids minAge 5', () => {
    const m = semaglutide();
    m.audience.kids.minAge = 5;
    expect(methodSchema.safeParse(m).success).toBe(false);
  });

  it('rejects surgery kids minAge 12', () => {
    const m = semaglutide();
    m.category = 'surgery';
    m.audience.kids.minAge = 12;
    expect(methodSchema.safeParse(m).success).toBe(false);
  });

  it('accepts surgery kids minAge 13', () => {
    const m = semaglutide();
    m.category = 'surgery';
    m.audience.kids.minAge = 13;
    expect(methodSchema.safeParse(m).success).toBe(true);
  });

  it('every method YAML passes methodSchema and has valid compare slugs', () => {
    const files = readdirSync(new URL('../src/data/methods', import.meta.url)).filter((f) => f.endsWith('.yaml'));
    const slugs = new Set(files.map((f) => f.replace(/\.yaml$/, '')));
    expect(slugs.size).toBeGreaterThanOrEqual(60);
    for (const f of files) {
      const m = methodSchema.parse(load(`src/data/methods/${f}`));
      for (const c of m.compare) {
        expect(slugs.has(c), `${f}: unknown compare slug ${c}`).toBe(true);
      }
    }
  });

  it('every method condition key is a known condition slug', () => {
    const known = readdirSync(new URL('../src/data/conditions', import.meta.url)).map((f) => f.replace(/\.yaml$/, ''));
    const files = readdirSync(new URL('../src/data/methods', import.meta.url)).filter((f) => f.endsWith('.yaml'));
    expect(files.length).toBeGreaterThan(0);
    for (const f of files) {
      for (const key of Object.keys(load(`src/data/methods/${f}`).conditions)) {
        expect(known, `${f}: ${key}`).toContain(key);
      }
    }
  });

  it('rejects condition rule without source', () => {
    const m = semaglutide();
    delete m.conditions['type-2-diabetes'].source;
    expect(methodSchema.safeParse(m).success).toBe(false);
  });

  it('rejects maxUsd below minUsd', () => {
    const m = semaglutide();
    m.price.maxUsd = m.price.minUsd - 1;
    expect(methodSchema.safeParse(m).success).toBe(false);
  });

  it('accepts method with no image and no videos', () => {
    const m = load('src/data/methods/walking.yaml');
    expect(m.media.image).toBeUndefined();
    expect(m.media.videos).toEqual([]);
    expect(() => methodSchema.parse(m)).not.toThrow();
  });
});

describe('conditionSchema', () => {
  const slugs = ['type-2-diabetes', 'type-1-diabetes', 'hernia', 'kidney-stones', 'gallstones', 'pcos',
    'thyroid', 'heart-disease', 'high-blood-pressure', 'pregnancy', 'joint-problems'];

  it('has a valid file for every required condition', () => {
    const files = readdirSync(new URL('../src/data/conditions', import.meta.url));
    for (const slug of slugs) {
      expect(files).toContain(`${slug}.yaml`);
      expect(() => conditionSchema.parse(load(`src/data/conditions/${slug}.yaml`))).not.toThrow();
    }
  });
});
