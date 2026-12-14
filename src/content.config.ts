// Content collections: business facts and copy live in src/data/*.json, not in components.
// Add one collection per repeating section (services, reviews, gallery...), e.g.:
//   const services = defineCollection({ loader: file('src/data/services.json'), schema: z.object({ ... }) });
// https://docs.astro.build/en/guides/content-collections/
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Real facts from PRODUCT.md, used exactly. Empty string = the client has none; hide that link. */
const site = defineCollection({
  loader: file('src/data/site.json', { parser: (text) => [{ id: 'site', ...JSON.parse(text) }] }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
      image: z.string().default(''), // share image, e.g. /og.jpg (set at launch)
      favicon: z.string().default(''), // e.g. /icon-192.png (set at launch)
    }),
    phone: z.string(),
    email: z.string(),
    address: z.string(),
    facebook: z.string(),
    messenger: z.string(),
    instagram: z.string(),
    whatsapp: z.string(),
    // false for every demo (noindex, robots blocks crawling). The seo-launch skill sets it true.
    launch: z.boolean().default(false),
    // Alipato analytics site key; the tracker only prints on a launched production build.
    analyticsKey: z.string().default(''),
  }),
});

export const collections = { site };
