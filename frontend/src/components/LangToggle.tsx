// TR / EN switch: a link to the same page in the other language. The red block slides to the active one.
import { Link, useLocation } from 'react-router';
import { switchLanguagePath } from '../app/paths';
import type { Language } from '../lib/i18n';
import { useT } from '../lib/i18n/useT';
import styles from './LangToggle.module.css';

export function LangToggle({ lang }: { lang: Language }) {
  const t = useT();
  const { pathname } = useLocation();
  const other: Language = lang === 'tr' ? 'en' : 'tr';
  // The label is written in the other language (for people who need it), so the link says so with lang.
  return (
    <Link className={styles.toggle} data-lang={lang} to={switchLanguagePath(pathname, other)} preventScrollReset lang={other} hrefLang={other} aria-label={`TR EN: ${t('langSwitchLabel')}`}>
      <span className={styles.thumb} aria-hidden="true" />
      <span className={styles.opt} data-active={lang === 'tr'} aria-hidden="true">TR</span>
      {/* A real space so the visible text reads "TR EN", matching the start of the accessible name */}{' '}
      <span className={styles.opt} data-active={lang === 'en'} aria-hidden="true">EN</span>
    </Link>
  );
}
