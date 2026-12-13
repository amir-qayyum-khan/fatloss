import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  SITE_NAME,
  SITE_URL,
  absUrl,
  breadcrumbJsonLd,
  collectionPageJsonLd,
  medicalPageJsonLd,
  serializeJsonLd,
  websiteJsonLd,
} from '../src/lib/seo';

const root = path.resolve(import.meta.dirname, '..');

describe('fatloss SEO & GEO helpers', () => {
  it('builds absolute canonical URLs', () => {
    expect(absUrl('/methods/semaglutide/')).toBe(`${SITE_URL}/methods/semaglutide/`);
    expect(absUrl('/')).toBe(`${SITE_URL}/`);
  });

  it('produces valid WebSite JSON-LD', () => {
    const doc = websiteJsonLd();
    expect(doc['@context']).toBe('https://schema.org');
    expect(doc['@type']).toBe('WebSite');
    expect(doc.name).toBe(SITE_NAME);
    expect(doc.url).toBe(`${SITE_URL}/`);
  });

  it('produces valid BreadcrumbList JSON-LD with sequential positions', () => {
    const doc = breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Methods', path: '/methods/' },
      { name: 'Semaglutide', path: '/methods/semaglutide/' },
    ]);
    expect(doc['@type']).toBe('BreadcrumbList');
    const items = doc.itemListElement as Array<{ position: number; name: string; item: string }>;
    expect(items).toHaveLength(3);
    expect(items.map((i) => i.position)).toEqual([1, 2, 3]);
    expect(items[2].item).toBe(`${SITE_URL}/methods/semaglutide/`);
  });

  it('produces valid MedicalWebPage and CollectionPage JSON-LD', () => {
    const med = medicalPageJsonLd({
      title: 'Semaglutide: how it works',
      description: 'Weekly GLP-1 injection.',
      path: '/methods/semaglutide/',
      aboutName: 'Semaglutide',
      dateModified: '2026-04',
    });
    expect(med['@type']).toBe('MedicalWebPage');
    expect(med.dateModified).toBe('2026-04');
    expect((med.about as { name: string }).name).toBe('Semaglutide');

    const col = collectionPageJsonLd({
      title: 'All weight-loss methods',
      description: 'Compare methods.',
      path: '/methods/',
    });
    expect(col['@type']).toBe('CollectionPage');
    expect(col.url).toBe(`${SITE_URL}/methods/`);
  });

  it('escapes closing script tags in serialized JSON-LD', () => {
    const out = serializeJsonLd({ note: '</script><script>alert(1)</script>' });
    expect(out).not.toContain('</script>');
    expect(out).toContain('\\u003c/script>');
  });

  it('serves robots.txt allowing AI crawlers and pointing to sitemap-index.xml', () => {
    const robots = readFileSync(path.join(root, 'public/robots.txt'), 'utf8');
    expect(robots).toContain('User-agent: *');
    expect(robots).toContain('User-agent: GPTBot');
    expect(robots).toContain('User-agent: ClaudeBot');
    expect(robots).toContain('User-agent: PerplexityBot');
    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap-index.xml`);
  });
});
