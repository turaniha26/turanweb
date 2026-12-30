// Rules for one history event in content/history/index.json, including the "source" of the fact.
import { z } from 'zod';
import { asset, slug } from './common.ts';

export const historyEvent = z
  .object({
    id: slug,
    /** A day (2024-05-18), a month (2024-05) or only a year (2021). Never write a day that nobody knows. */
    date: z.union([z.iso.date(), z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/)], { error: 'gün (2024-05-18), ay (2024-05) ya da sadece yıl (2021) yaz' }),
    titleTr: z.string().min(1),
    titleEn: z.string().min(1),
    bodyTr: z.string().optional(),
    bodyEn: z.string().optional(),
    imageUrl: asset.optional(),
    /** What the photo shows, for people who cannot see it. */
    imageAltTr: z.string().min(1).optional(),
    imageAltEn: z.string().min(1).optional(),
    /** Where the fact can be verified (three facts rule). A web address is shown as a link, other text stays in this file. */
    source: z.string().optional(),
    sort: z.number().int().default(0),
  })
  .refine((e) => !e.imageUrl || (e.imageAltTr && e.imageAltEn), { path: ['imageAltTr'], error: 'imageUrl yazdıysan imageAltTr ve imageAltEn de gerekli (fotoğrafta ne görünüyor?)' });
export type HistoryEvent = z.infer<typeof historyEvent>;
export type HistoryEventInput = z.input<typeof historyEvent>;
