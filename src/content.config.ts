import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { conditionSchema, methodSchema, newsItemSchema } from './lib/schema';

const methods = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/methods' }),
  schema: methodSchema,
});

const conditions = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/data/conditions' }),
  schema: conditionSchema,
});

// file() needs an id per entry; news items use their url.
const news = defineCollection({
  loader: file('src/data/news.json', {
    parser: (text) => (JSON.parse(text) as { url: string }[]).map((item) => ({ id: item.url, ...item })),
  }),
  schema: newsItemSchema,
});

export const collections = { methods, conditions, news };
