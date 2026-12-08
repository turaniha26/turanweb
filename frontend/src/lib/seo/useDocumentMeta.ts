// Search-engine info for each page: title, description, language and links to the other-language page.
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';
import { switchLanguagePath } from '../../app/paths';

export const SITE_URL = 'https://preview.turanteam.tr';
const SITE = 'TURAN';

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector<HTMLLinkElement>(selector);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (hreflang) el.hreflang = hreflang;
    document.head.append(el);
  }
  el.href = href;
}

function setMeta(name: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.name = name;
    document.head.append(el);
  }
  el.content = content;
}

/** Sets <title>, <html lang>, description, canonical and hreflang alternates. */
export function useDocumentMeta(title?: string, description?: string) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;
    document.documentElement.lang = i18n.language;
    setMeta('description', description ?? t('meta.description'));
    setLink('canonical', SITE_URL + pathname);
    setLink('alternate', SITE_URL + switchLanguagePath(pathname, 'tr'), 'tr');
    setLink('alternate', SITE_URL + switchLanguagePath(pathname, 'en'), 'en');
    setLink('alternate', SITE_URL + switchLanguagePath(pathname, 'tr'), 'x-default');
  }, [title, description, t, i18n.language, pathname]);
}
