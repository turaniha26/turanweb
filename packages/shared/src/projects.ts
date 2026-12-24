// Rules for one project entry in content/projects/index.json (fields, types, allowed status values).
import { z } from 'zod';
import { asset, slug, url } from './common.ts';

export const projectStatus = z.enum(['concept', 'prototype', 'flight-tested']);

export const project = z.object({
  slug,
  titleTr: z.string().min(1),
  titleEn: z.string().min(1),
  summaryTr: z.string().min(1),
  summaryEn: z.string().min(1),
  bodyTr: z.string().optional(),
  bodyEn: z.string().optional(),
  year: z.number().int().min(2000).max(2100).optional(),
  status: projectStatus.optional(),
  tags: z.array(z.string()).default([]),
  links: z.object({ youtube: url.optional(), github: url.optional(), pdf: url.optional() }).default({}),
  coverImage: asset.optional(),
  sort: z.number().int().default(0),
  published: z.boolean().default(true),
});
export type Project = z.infer<typeof project>;
