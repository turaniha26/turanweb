// TR / EN switch. A red block slides from the old language to the new one after the page changes language.
import { useLayoutEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router';
import { switchLanguagePath } from '../app/paths';
import type { Language } from '../lib/i18n';
import styles from './LangToggle.module.css';

const KEY = 'lang-prev';

export function LangToggle({ lang }: { lang: Language }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const other: Language = lang === 'tr' ? 'en' : 'tr';
  // Start the indicator on the previous language (if we just switched), then let it slide to the current one.
  const [pos, setPos] = useState<Language>(() => {
    try { return (sessionStorage.getItem(KEY) as Language | null) ?? lang; } catch { return lang; }
  });
  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => setPos(lang));
    try { sessionStorage.setItem(KEY, lang); } catch { /* ignore */ }
    return () => cancelAnimationFrame(id);
  }, [lang]);

  return (
    <Link className={styles.toggle} data-pos={pos} to={switchLanguagePath(pathname, other)} hrefLang={other} aria-label={`TR EN: ${t('langSwitchLabel')}`}>
      <span className={styles.thumb} aria-hidden="true" />
      <span className={styles.opt} data-active={lang === 'tr'} lang="tr" aria-hidden="true">TR</span>
      {/* A real space so the visible text reads "TR EN", matching the start of the accessible name */}{' '}
      <span className={styles.opt} data-active={lang === 'en'} lang="en" aria-hidden="true">EN</span>
    </Link>
  );
}
