// Rules for one sponsor in content/sponsors/index.json, including the tier.
import { z } from 'zod';
import { asset, url } from './common.ts';

export const sponsorTier = z.enum(['platinum', 'gold', 'silver', 'supporter']);

export const sponsor = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  logoUrl: asset,
  url: url.optional(),
  tier: sponsorTier,
  sort: z.number().int().default(0),
});
export type Sponsor = z.infer<typeof sponsor>;
