import { describe, it, expect } from 'vitest';
// @ts-expect-error plain .mjs script
import { parseFeed, filterItems, mergeNews } from '../scripts/fetch-news.mjs';
import { newsItemSchema } from '../src/lib/schema';

const rss = `<rss version="2.0"><channel>
<item><title>New &lt;b&gt;GLP-1&lt;/b&gt; trial</title><link>https://a.test/1</link><pubDate>Mon, 02 Mar 2026 10:00:00 GMT</pubDate></item>
<item><title>No date</title><link>https://a.test/2</link></item>
</channel></rss>`;
const atom = `<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Atom one</title>
<link rel="alternate" href="https://b.test/1"/><updated>2026-03-03T10:00:00Z</updated></entry></feed>`;

describe('news', () => {
  it('parseFeed reads RSS 2.0 items (title, link, pubDate→ISO)', () => {
    expect(parseFeed(rss, 'A')).toEqual([{ title: 'New GLP-1 trial', url: 'https://a.test/1', source: 'A', date: '2026-03-02T10:00:00.000Z' }]);
  });
  it('parseFeed reads Atom entries', () => {
    expect(parseFeed(atom, 'B')).toEqual([{ title: 'Atom one', url: 'https://b.test/1', source: 'B', date: '2026-03-03T10:00:00.000Z' }]);
  });
  it('parseFeed returns [] for malformed XML', () => {
    expect(parseFeed('<rss><channel><item>', 'X')).toEqual([]);
    expect(parseFeed('not xml', 'X')).toEqual([]);
  });
  it('parsed items validate against newsItemSchema', () => {
    for (const i of [...parseFeed(rss, 'A'), ...parseFeed(atom, 'B')]) expect(newsItemSchema.safeParse(i).success).toBe(true);
  });
  it('mergeNews dedupes by url keeping existing, sorts newest first, caps at 200', () => {
    const mk = (n: number, title = 't') => ({ title, url: `https://x.test/${n}`, source: 's', date: new Date(2026, 0, 1 + (n % 300)).toISOString() });
    const existing = [mk(1, 'old')];
    const merged = mergeNews(existing, [mk(1, 'new'), mk(2), mk(3)]);
    expect(merged.find((i: any) => i.url.endsWith('/1')).title).toBe('old');
    expect(merged.map((i: any) => i.date)).toEqual([...merged.map((i: any) => i.date)].sort().reverse());
    expect(mergeNews([], Array.from({ length: 250 }, (_, n) => mk(n))).length).toBe(200);
  });
  it('parseFeed decodes HTML entities in titles', () => {
    const ent = `<rss version="2.0"><channel><item><title>Why don&#039;t GLP-1s &amp; diets work?</title><link>https://a.test/3</link><pubDate>Mon, 02 Mar 2026 10:00:00 GMT</pubDate></item></channel></rss>`;
    expect(parseFeed(ent, 'A')[0].title).toBe("Why don't GLP-1s & diets work?");
  });
  it('filterItems keeps "New GLP-1 trial" and drops "Hospital parking update"', () => {
    const items = [{ title: 'New GLP-1 trial' }, { title: 'Hospital parking update' }];
    expect(filterItems(items, ['glp-1', 'obes'])).toEqual([items[0]]);
  });
});
