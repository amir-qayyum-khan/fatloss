import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CATEGORY_LABELS, formatPrice } from '../lib/format';
import { SITE_NAME, SITE_URL } from '../lib/seo';

export const GET: APIRoute = async () => {
  const methods = (await getCollection('methods')).sort((a, b) => a.data.name.localeCompare(b.data.name));
  const conditions = (await getCollection('conditions')).sort((a, b) => a.data.name.localeCompare(b.data.name));

  const lines: string[] = [
    `# ${SITE_NAME} — Complete Reference`,
    '',
    `Source: ${SITE_URL}/`,
    'Educational resource only — not medical advice. Always consult a qualified clinician before starting or changing any weight-loss method.',
    '',
    `## Weight-Loss Methods (${methods.length})`,
    '',
  ];

  for (const entry of methods) {
    const m = entry.data;
    const condSummary = Object.entries(m.conditions)
      .map(([slug, c]) => `${slug}: ${c.fit} (${c.reason})`)
      .join('; ');
    lines.push(
      `### ${m.name}`,
      `- URL: ${SITE_URL}/methods/${entry.id}/`,
      `- Category: ${CATEGORY_LABELS[m.category]} | FDA: ${m.status.fda} | EMA: ${m.status.ema} | Last checked: ${m.lastChecked}`,
      `- Typical result: ${m.effect.range} (${m.effect.timeframe}) | Safety score: ${m.safety.score}/5 | Typical cost: ${formatPrice(m.price)}`,
      `- Summary: ${m.summary}`,
      `- Audience fit — Women: ${m.audience.women.fit} (${m.audience.women.note}) | Men: ${m.audience.men.fit} (${m.audience.men.note}) | Kids: ${m.audience.kids.fit}${m.audience.kids.minAge !== undefined ? ` (min age ${m.audience.kids.minAge})` : ''} (${m.audience.kids.note})`,
      `- Condition notes: ${condSummary}`,
      `- Key cautions: ${m.cautions.join(' | ')}`,
      '',
    );
  }

  lines.push(`## Health Conditions (${conditions.length})`, '');
  for (const entry of conditions) {
    const c = entry.data;
    lines.push(
      `### ${c.name}`,
      `- URL: ${SITE_URL}/conditions/${entry.id}/`,
      `- Summary: ${c.summary}`,
      `- What helps: ${c.whatHelps.join(' | ')}`,
      `- Watch out: ${c.watchOut.join(' | ')}`,
      '',
    );
  }

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
