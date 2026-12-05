// Rules for one team member in content/team/index.json. No e-mail/phone fields on purpose: the repo is public.
import { z } from 'zod';
import { asset, slug, url } from './common.ts';

export const teamMember = z.object({
  slug,
  name: z.string().min(1),
  roleTr: z.string().min(1),
  roleEn: z.string().min(1),
  bioTr: z.string().optional(),
  bioEn: z.string().optional(),
  photoUrl: asset.optional(),
  // No e-mail here: the repo is public.
  links: z.object({ linkedin: url.optional(), github: url.optional() }).default({}),
  sort: z.number().int().default(0),
  active: z.boolean().default(true),
});
export type TeamMember = z.infer<typeof teamMember>;
