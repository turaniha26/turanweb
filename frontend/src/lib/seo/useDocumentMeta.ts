// Search-engine and share-card info for each page: title, description, language, address and the link to the other language. The build writes the same tags into the HTML (scripts/prerender.ts).
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { SITE_URL } from '../../app/links';
import { switchLanguagePath, useLang } from '../../app/paths';
import type { Language } from '../i18n';
import { useT } from '../i18n/useT';

type Page = { title: string; club: string; description: string; lang: Language; pathname: string; noindex: boolean };
type Tag = { el: 'meta' | 'link'; id: Record<string, string>; attr: 'content' | 'href'; value: string };
export type PageMeta = { title: string; lang: Language; tags: Tag[] };

/** Build time only: the meta of the page that was just rendered. entry-server.tsx reads it, because effects do not run there. */
export const rendered: { meta?: PageMeta } = {};
const remember = (meta: PageMeta) => { rendered.meta = meta; };

function pageMeta({ title, club, description, lang, pathname, noindex }: Page): PageMeta {
  const url = (to: Language) => SITE_URL + switchLanguagePath(pathname, to);
  const meta = (key: 'name' | 'property', name: string, value: string): Tag => ({ el: 'meta', id: { [key]: name }, attr: 'content', value });
  const link = (id: Record<string, string>, value: string): Tag => ({ el: 'link', id, attr: 'href', value });
  return {
    title,
    lang,
    tags: [
      meta('name', 'description', description),
      meta('name', 'robots', noindex ? 'noindex' : 'index, follow'),
      link({ rel: 'canonical' }, url(lang)),
      link({ rel: 'alternate', hreflang: 'tr' }, url('tr')),
      link({ rel: 'alternate', hreflang: 'en' }, url('en')),
      link({ rel: 'alternate', hreflang: 'x-default' }, url('tr')),
      meta('property', 'og:type', 'website'),
      meta('property', 'og:site_name', club),
      meta('property', 'og:title', title),
      meta('property', 'og:description', description),
      meta('property', 'og:url', url(lang)),
      meta('property', 'og:locale', lang === 'tr' ? 'tr_TR' : 'en_GB'),
      meta('property', 'og:image', `${SITE_URL}/og/home.jpg`),
      meta('property', 'og:image:width', '1200'),
      meta('property', 'og:image:height', '630'),
      meta('name', 'twitter:card', 'summary_large_image'),
    ],
  };
}

function apply({ title, lang, tags }: PageMeta) {
  document.title = title;
  document.documentElement.lang = lang;
  for (const { el, id, attr, value } of tags) {
    let node = document.head.querySelector(el + Object.entries(id).map(([k, v]) => `[${k}="${v}"]`).join(''));
    if (!node) {
      node = document.createElement(el);
      for (const [k, v] of Object.entries(id)) node.setAttribute(k, v);
      document.head.append(node);
    }
    node.setAttribute(attr, value);
  }
}

/**
 * Call once per page. The club's full name follows every title; Home has no title of its own and names the school instead,
 * because another school's team has a similar name. `noindex` keeps "page not found" out of search results.
 */
export function useDocumentMeta({ title, description, noindex = false }: { title?: string; description: string; noindex?: boolean }) {
  const t = useT();
  const lang = useLang();
  const { pathname } = useLocation();
  const club = t('club');
  const fullTitle = title ? `${title} | ${club}` : `${club} | ${t('school')}`;
  if (import.meta.env.SSR) remember(pageMeta({ title: fullTitle, club, description, lang, pathname, noindex }));
  useEffect(() => apply(pageMeta({ title: fullTitle, club, description, lang, pathname, noindex })), [fullTitle, club, description, lang, pathname, noindex]);
}
