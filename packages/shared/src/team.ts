// Rules for one team member in content/team/index.json. No e-mail/phone fields on purpose: the repo is public.
import { z } from 'zod';
import { asset, slug, url } from './common.ts';

// The club's five departments.
export const department = z.enum(['mechanical', 'electronics', 'software', 'design', 'pr']);
export type Department = z.infer<typeof department>;

export const teamMember = z.object({
  slug,
  name: z.string().min(1),
  roleTr: z.string().min(1),
  roleEn: z.string().min(1),
  /** bio and links are not shown on the site yet. */
  bioTr: z.string().optional(),
  bioEn: z.string().optional(),
  photoUrl: asset.optional(),
  // No e-mail here: the repo is public.
  links: z.strictObject({ linkedin: url.optional(), github: url.optional() }).default({}),
  department: department.optional(),
  // Department or team lead: shown first in its department.
  lead: z.boolean().default(false),
  sort: z.number().int().default(0),
  // Alumni: active = false plus the graduation year.
  graduationYear: z.number().int().min(2000).max(2100).optional(),
  active: z.boolean().default(true),
});
export type TeamMember = z.infer<typeof teamMember>;
export type TeamMemberInput = z.input<typeof teamMember>;
