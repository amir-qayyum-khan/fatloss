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
