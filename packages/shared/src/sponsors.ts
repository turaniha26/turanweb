// Rules for one sponsor in content/sponsors/index.json, including the tier.
import { z } from 'zod';
import { asset, slug, url } from './common.ts';

export const sponsorTier = z.enum(['platinum', 'gold', 'silver', 'supporter']);

export const sponsor = z.object({
  id: slug,
  name: z.string().min(1),
  logoUrl: asset,
  /** The background the logo file was drawn for: "dark" for a white logo, otherwise it cannot be seen on the light theme. */
  logoGround: z.enum(['light', 'dark']).default('light'),
  url: url.optional(),
  /** Only for the team: since 2026-12-29 all sponsors are in one strip, in the order of "sort". */
  tier: sponsorTier,
  sort: z.number().int().default(0),
});
export type Sponsor = z.infer<typeof sponsor>;
export type SponsorInput = z.input<typeof sponsor>;
