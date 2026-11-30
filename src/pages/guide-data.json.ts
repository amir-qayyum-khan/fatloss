import { getCollection } from 'astro:content';
import type { GuideMethod } from '../lib/guide';

export async function GET() {
  const ms = await getCollection('methods');
  const data: GuideMethod[] = ms.map(({ id, data: m }) => ({
    slug: id, name: m.name, category: m.category, summary: m.summary, audience: m.audience,
    conditions: m.conditions, price: m.price, safety: m.safety, isNew: m.isNew,
  }));
  return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } });
}
