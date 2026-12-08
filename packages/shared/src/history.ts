// Rules for one history event in content/history/index.json, including the "source" of the fact.
import { z } from 'zod';
import { asset } from './common.ts';

export const historyEvent = z.object({
  id: z.string().min(1),
  date: z.iso.date(),
  titleTr: z.string().min(1),
  titleEn: z.string().min(1),
  bodyTr: z.string().optional(),
  bodyEn: z.string().optional(),
  imageUrl: asset.optional(),
  /** Where the fact can be verified (three facts rule). */
  source: z.string().optional(),
  sort: z.number().int().default(0),
});
export type HistoryEvent = z.infer<typeof historyEvent>;
