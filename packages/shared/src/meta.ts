// Rules for site summary info: last update time and item counts.
import { z } from 'zod';

export const meta = z.object({
  lastUpdated: z.iso.datetime(),
  counts: z.object({
    projects: z.number().int(),
    team: z.number().int(),
    history: z.number().int(),
    sponsors: z.number().int(),
  }),
});
export type Meta = z.infer<typeof meta>;
