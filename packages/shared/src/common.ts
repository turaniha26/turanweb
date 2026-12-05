// Small building blocks reused by every schema: slug, url, asset path, language.
import { z } from 'zod';

export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'kebab-case slug');
export const url = z.url();
/** Relative asset path under frontend/public or an absolute URL. */
export const asset = z.string().min(1);
export const lang = z.enum(['tr', 'en']);
export type Lang = z.infer<typeof lang>;
