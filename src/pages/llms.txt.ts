import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_NAME, SITE_URL } from '../lib/seo';

export const GET: APIRoute = async () => {
  const methods = (await getCollection('methods')).sort((a, b) => a.data.name.localeCompare(b.data.name));
  const conditions = (await getCollection('conditions')).sort((a, b) => a.data.name.localeCompare(b.data.name));

  const lines: string[] = [
    `# ${SITE_NAME}`,
    '',
    '> Evidence-based, plain-language guide to weight-loss methods, expected results, safety, cost, regulatory approval (FDA/EMA), life-stage suitability, and medical condition fit.',
    '',
    `Full single-file reference: ${SITE_URL}/llms-full.txt`,
    `Sitemap: ${SITE_URL}/sitemap-index.xml`,
    '',
    '## Main Guides',
    '',
    `- [Personal Fit Guide](${SITE_URL}/): Interactive questionnaire matching weight-loss methods to sex, age, budget, and health conditions.`,
    `- [All Weight-Loss Methods](${SITE_URL}/methods/): Searchable comparison of ${methods.length} weight-loss diets, exercises, medications, surgeries, devices, supplements, and fads.`,
    `- [New & Emerging Methods](${SITE_URL}/emerging/): Recently approved and investigational GLP-1/amylin therapies, surgeries, and devices.`,
    `- [Health Conditions](${SITE_URL}/conditions/): Method fit across ${conditions.length} common health conditions.`,
    `- [For Women](${SITE_URL}/women/): Guidance covering PCOS, pregnancy, menopause, and fertility considerations.`,
    `- [For Men](${SITE_URL}/men/): Waist-size, metabolic risk, and method suitability for men.`,
    `- [For Kids & Teens](${SITE_URL}/kids/): Family-based, doctor-led guidance aligned with AAP 2023 recommendations.`,
    `- [Obesity & Weight-Loss News](${SITE_URL}/news/): Recent headlines from public-health and clinical sources.`,
    '',
    `## Methods (${methods.length})`,
    '',
    ...methods.map((m) => `- [${m.data.name}](${SITE_URL}/methods/${m.id}/): ${m.data.summary}`),
    '',
    `## Health Conditions (${conditions.length})`,
    '',
    ...conditions.map((c) => `- [${c.data.name}](${SITE_URL}/conditions/${c.id}/): ${c.data.summary}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
