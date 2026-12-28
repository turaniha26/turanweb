// Page frame shown on every page: skip link, header with menu and language switch, footer.
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, Outlet } from 'react-router';
import { Container } from '../components/Container';
import { LangToggle } from '../components/LangToggle';
import { Logo } from '../components/Logo';
import { ThemeToggle } from '../components/ThemeToggle';
import type { Language } from '../lib/i18n';
import { LINKS } from './links';
import { localizedPath } from './paths';
import styles from './Layout.module.css';

const NAV = ['', 'projects', 'team', 'history', 'sponsors'] as const;

export function Layout({ lang }: { lang: Language }) {
  const { t, i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language !== lang) void i18n.changeLanguage(lang);
  }, [lang, i18n]);

  return (
    <>
      <a className={styles.skip} href="#main">{t('skipToContent')}</a>
      <header className={styles.header}>
        {/* Full width (not the page container): logo and switches sit near the screen edges on wide screens */}
        <div className={styles.headerInner}>
          <div className={styles.bar}>
            <Link className={styles.wordmark} to={localizedPath(lang, '/')} aria-label={t('homeLabel')}>
              <Logo className={styles.logo} />
            </Link>
            <nav className={styles.nav} aria-label="Primary">
              <ul>
                {NAV.map((key) => (
                  <li key={key || 'home'}>
                    <NavLink to={localizedPath(lang, `/${key}`)} end={key === ''}>{t(`nav.${key || 'home'}`)}</NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            {/* Controls keep a fixed place: they never sit in the wrapping menu, so switching language moves nothing */}
            <div className={styles.controls}>
              <LangToggle lang={lang} />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>
      <main id="main" className={styles.main} tabIndex={-1}>
        <Container>
          <Outlet />
        </Container>
      </main>
      <footer className={styles.footer}>
        <Container>
          <div className={styles.footerGrid}>
            <p className={styles.footerSchool}>{t('footer.school')}</p>
            <div>
              <h2 className={styles.footerHead}>{t('footer.follow')}</h2>
              <ul className={styles.footerList}>
                <li><a href={LINKS.instagram} rel="noopener noreferrer" target="_blank">{t('footer.instagram')} <span aria-hidden="true">↗</span></a></li>
              </ul>
            </div>
            <div>
              <h2 className={styles.footerHead}>{t('footer.tools')}</h2>
              <ul className={styles.footerList}>
                <li>
                  <a href={LINKS.git} rel="noopener noreferrer" target="_blank">Git <span aria-hidden="true">↗</span></a>
                  <span className={styles.footerNote}>{t('footer.gitNote')}</span>
                </li>
                <li>
                  <a href={LINKS.planka} rel="noopener noreferrer" target="_blank">Planka <span aria-hidden="true">↗</span></a>
                  <span className={styles.footerNote}>{t('footer.plankaNote')}</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </footer>
    </>
  );
}
