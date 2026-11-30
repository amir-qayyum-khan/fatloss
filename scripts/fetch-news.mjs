import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { XMLParser } from 'fast-xml-parser';

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_', processEntities: true });
const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
const str = (x) => (typeof x === 'object' && x !== null ? (x['#text'] ?? '') : String(x ?? ''));
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
// shortcut: regex tag strip, fine for feed titles; use a real sanitizer if summaries are ever stored.
const clean = (s) => decode(str(s).replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();

export function parseFeed(xml, source) {
  let doc;
  try {
    doc = parser.parse(xml);
  } catch {
    return [];
  }
  const rows = [
    ...arr(doc?.rss?.channel?.item ?? doc?.['rdf:RDF']?.item).map((i) => ({ title: i.title, link: str(i.link), date: i.pubDate ?? i['dc:date'] })),
    ...arr(doc?.feed?.entry).map((e) => {
      const links = arr(e.link);
      const l = links.find((x) => !x['@_rel'] || x['@_rel'] === 'alternate') ?? links[0];
      return { title: e.title, link: l?.['@_href'] ?? str(l), date: e.published ?? e.updated };
    }),
  ];
  const out = [];
  for (const r of rows) {
    const title = clean(r.title);
    const url = r.link.trim();
    const t = new Date(str(r.date)).getTime();
    if (!title || !/^https?:\/\//.test(url) || Number.isNaN(t)) continue;
    out.push({ title, url, source, date: new Date(t).toISOString() });
  }
  return out;
}

export function filterItems(items, keywords) {
  const ks = keywords.map((k) => k.toLowerCase());
  return items.filter((i) => ks.some((k) => i.title.toLowerCase().includes(k)));
}

export function mergeNews(existing, fresh, cap = 200, keywords = null, filteredSources = null) {
  const cleanedExisting = existing.map((i) => ({ ...i, title: clean(i.title) }));
  const keptExisting = keywords
    ? cleanedExisting.filter((i) => (filteredSources && !filteredSources.has(i.source)) || filterItems([i], keywords).length > 0)
    : cleanedExisting;
  const seen = new Set(keptExisting.map((i) => i.url));
  const all = [...keptExisting, ...fresh.filter((i) => !seen.has(i.url) && seen.add(i.url))];
  return all.sort((a, b) => b.date.localeCompare(a.date)).slice(0, cap);
}

export async function main() {
  const cfgUrl = new URL('./feeds.json', import.meta.url);
  const outUrl = new URL('../src/data/news.json', import.meta.url);
  const { keywords, feeds } = JSON.parse(readFileSync(cfgUrl, 'utf8'));
  const filteredSources = new Set(feeds.filter((f) => f.filter).map((f) => f.source));
  let existing = [];
  try { existing = JSON.parse(readFileSync(outUrl, 'utf8')); } catch {}
  let fresh = [];
  for (const f of feeds) {
    try {
      const res = await fetch(f.url, { headers: { 'User-Agent': 'fatloss-news-bot/1.0' }, signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      let items = parseFeed(await res.text(), f.source);
      if (f.filter) items = filterItems(items, keywords);
      console.log(`${f.source}: ${items.length} items`);
      fresh = fresh.concat(items);
    } catch (e) {
      console.error(`${f.source} (${f.url}) failed: ${e.message}`);
    }
  }
  const merged = mergeNews(existing, fresh, 200, keywords, filteredSources);
  if (JSON.stringify(merged) !== JSON.stringify(existing)) {
    writeFileSync(outUrl, JSON.stringify(merged, null, 2) + '\n');
    console.log(`wrote ${merged.length} items`);
  } else console.log('no change');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
