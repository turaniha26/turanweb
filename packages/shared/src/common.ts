// Small building blocks reused by every schema: slug, web address, file path. The error messages of all schemas are in Turkish: the content editors read them.
import { z } from 'zod';

export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'sadece küçük harf, rakam ve "-" olabilir; boşluk ve Türkçe karakter olmaz (örnek: turan-1)');
/** A web address. Only http(s): a "javascript:" address in a link would run code. */
export const url = z.url({ protocol: /^https?$/, error: '"https://" ile başlayan tam bir adres yaz' });
/** A file in frontend/public, written from the site root ("/images/projects/turan-1.avif"), or a full https address. */
export const asset = z.string().regex(/^(?:\/[a-z0-9/._-]+|https:\/\/\S+)$/, '"/" ile başlamalı (örnek: /images/projects/turan-1.avif) ya da "https://" ile; küçük harf yaz, boşluk ve Türkçe karakter olmaz');
