import { z } from 'astro/zod';

const url = z.url({ protocol: /^https?$/ });
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM');
const text = z.string().min(1);
const link = z.object({ title: text, url });

export const fitSchema = z.enum(['best', 'careful', 'avoid']);
export const categorySchema = z.enum([
  'diet', 'exercise', 'behavior', 'medication', 'surgery', 'endoscopic-device', 'supplement', 'fad',
]);
export const approvalSchema = z.enum(['approved', 'trials', 'experimental', 'not-approved', 'not-applicable']);

const fitNote = z.object({ fit: fitSchema, note: text });

export const methodSchema = z
  .object({
    name: text,
    aka: z.array(text),
    category: categorySchema,
    summary: text.max(200),
    howItWorks: z.array(text).min(1).max(3),
    isNew: z.boolean(),
    status: z.object({ fda: approvalSchema, ema: approvalSchema, checked: month }),
    effect: z.object({ avgLossPct: z.number().nullable(), range: text, timeframe: text }),
    safety: z.object({ score: z.number().int().min(1).max(5), reason: text, source: url }),
    price: z
      .object({
        minUsd: z.number().min(0),
        maxUsd: z.number().min(0),
        unit: z.enum(['free', 'one-time', 'month', 'year']),
        drivers: text,
      })
      .refine((p) => p.maxUsd >= p.minUsd, { message: 'maxUsd must be >= minUsd', path: ['maxUsd'] }),
    audience: z.object({
      women: fitNote,
      men: fitNote,
      kids: fitNote.extend({ minAge: z.number().int().min(0).max(17).optional() }),
    }),
    conditions: z.record(z.string(), z.object({ fit: fitSchema, reason: text, source: url })),
    reviews: z.object({
      likes: z.array(text),
      complaints: z.array(text),
      sentiment: z.enum(['positive', 'mixed', 'negative']),
      sources: z.array(link).min(1),
    }),
    cautions: z.array(text).min(1),
    sideEffects: z.object({ common: z.array(text), serious: z.array(text) }),
    research: z.array(z.object({ title: text, year: z.number().int(), finding: text, url })).min(1),
    media: z.object({
      image: z.object({ src: text, alt: text, credit: text, license: text, sourceUrl: url }).optional(),
      diagram: text.optional(),
      videos: z.array(z.object({ youtubeId: text, title: text })),
    }),
    compare: z.array(z.string()),
    lastChecked: month,
  })
  .superRefine((m, ctx) => {
    if (m.category !== 'medication' && m.category !== 'surgery') return;
    const kids = m.audience.kids;
    if (kids.fit === 'best') {
      ctx.addIssue({ code: 'custom', path: ['audience', 'kids', 'fit'], message: 'Medication and surgery are never best for kids' });
    }
    const floor = m.category === 'medication' ? 12 : 13;
    if (kids.fit === 'careful' && (kids.minAge === undefined || kids.minAge < floor)) {
      ctx.addIssue({ code: 'custom', path: ['audience', 'kids', 'minAge'], message: `minAge of at least ${floor} is required when kids fit is careful` });
    }
  });

export const conditionSchema = z.object({
  name: text,
  summary: text,
  whatHelps: z.array(text).min(1),
  watchOut: z.array(text).min(1),
  sources: z.array(link).min(1),
});

export const newsItemSchema = z.object({ title: text, url, source: text, date: z.iso.datetime({ offset: true }).or(z.iso.date()) });

export type Fit = z.infer<typeof fitSchema>;
export type Category = z.infer<typeof categorySchema>;
export type Approval = z.infer<typeof approvalSchema>;
export type Method = z.infer<typeof methodSchema>;
export type Condition = z.infer<typeof conditionSchema>;
export type NewsItem = z.infer<typeof newsItemSchema>;
