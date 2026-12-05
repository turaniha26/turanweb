import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const SITE = 'TURAN';

/** Sets <title> and <html lang>. Sitemap, OG and hreflang come in week 4. */
export function useDocumentMeta(title?: string) {
  const { i18n } = useTranslation();
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : SITE;
    document.documentElement.lang = i18n.language;
  }, [title, i18n.language]);
}
