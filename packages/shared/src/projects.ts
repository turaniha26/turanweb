// Rules for one project entry in content/projects/index.json (fields, types, allowed status values).
import { z } from 'zod';
import { asset, slug, url } from './common.ts';

export const projectStatus = z.enum(['concept', 'prototype', 'flight-tested']);

/** One row of the specification table, for example Gövde / Airframe: Ahşap / Wood. */
export const spec = z.strictObject({ labelTr: z.string().min(1), labelEn: z.string().min(1), valueTr: z.string().min(1), valueEn: z.string().min(1) });

export const project = z
  .object({
    slug,
    titleTr: z.string().min(1),
    titleEn: z.string().min(1),
    summaryTr: z.string().min(1),
    summaryEn: z.string().min(1),
    bodyTr: z.string().optional(),
    bodyEn: z.string().optional(),
    year: z.number().int().min(2000).max(2100).optional(),
    status: projectStatus.optional(),
    /** Only confirmed values. Leave unknown rows out instead of writing "—". */
    specs: z.array(spec).default([]),
    /** Not shown on the site yet: they exist only in Turkish. */
    tags: z.array(z.string()).default([]),
    links: z.strictObject({ youtube: url.optional(), github: url.optional(), pdf: url.optional() }).default({}),
    coverImage: asset.optional(),
    /** What the photo shows, for people who cannot see it. */
    coverAltTr: z.string().min(1).optional(),
    coverAltEn: z.string().min(1).optional(),
    /** true: also shown under "Hava araçları" on the Home page. */
    featured: z.boolean().default(false),
    sort: z.number().int().default(0),
    published: z.boolean().default(true),
  })
  .refine((p) => !p.coverImage || (p.coverAltTr && p.coverAltEn), { path: ['coverAltTr'], error: 'coverImage yazdıysan coverAltTr ve coverAltEn de gerekli (fotoğrafta ne görünüyor?)' })
  .refine((p) => !p.featured || p.coverImage, { path: ['featured'], error: 'featured için fotoğraf gerekli (coverImage)' });
export type Project = z.infer<typeof project>;
/** What may be written in the JSON file: fields with a default can be left out. */
export type ProjectInput = z.input<typeof project>;
