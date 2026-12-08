// Page frame shown on every page: skip link, header with menu and language switch, footer.
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet, useLocation } from 'react-router';
import { Container } from '../components/Container';
import { Logo } from '../components/Logo';
import { ThemeToggle } from '../components/ThemeToggle';
import type { Language } from '../lib/i18n';
import { localizedPath, switchLanguagePath } from './paths';
import styles from './Layout.module.css';

const NAV = ['projects', 'team', 'history', 'sponsors'] as const;
const INSTAGRAM = 'https://www.instagram.com/turan.havacilik/';

export function Layout({ lang }: { lang: Language }) {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const other = lang === 'tr' ? 'en' : 'tr';

  useEffect(() => {
    if (i18n.language !== lang) void i18n.changeLanguage(lang);
  }, [lang, i18n]);

  return (
    <>
      <a className={styles.skip} href="#main">{t('skipToContent')}</a>
      <header className={styles.header}>
        <Container>
          <div className={styles.bar}>
            <Link className={styles.wordmark} to={localizedPath(lang, '/')} aria-label={t('homeLabel')}>
              <Logo className={styles.logo} />
            </Link>
            <nav className={styles.nav} aria-label="Primary">
              <ul>
                {NAV.map((key) => (
                  <li key={key}>
                    <NavLink to={localizedPath(lang, `/${key}`)}>{t(`nav.${key}`)}</NavLink>
                  </li>
                ))}
                <li>
                  <Link to={switchLanguagePath(pathname, other)} hrefLang={other} lang={other} aria-label={t('langSwitchLabel')}>
                    {t('langSwitch')}
                  </Link>
                </li>
                <li>
                  <ThemeToggle />
                </li>
              </ul>
            </nav>
          </div>
        </Container>
      </header>
      <main id="main" className={styles.main} tabIndex={-1}>
        <Container>
          <Outlet />
        </Container>
      </main>
      <footer className={styles.footer}>
        <Container>
          <div className={styles.footerRow}>
            <span>{t('footer.school')}</span>
            <a href={INSTAGRAM} rel="noopener noreferrer" target="_blank">{t('footer.instagram')}</a>
          </div>
        </Container>
      </footer>
    </>
  );
}
