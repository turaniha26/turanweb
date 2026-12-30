// Page frame shown on every page: skip link, header with menu and language switch, footer.
import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router';
import { ArrowText } from '../components/ArrowText';
import { Container } from '../components/Container';
import { LangToggle } from '../components/LangToggle';
import { Logo } from '../components/Logo';
import { ThemeToggle } from '../components/ThemeToggle';
import type { Language } from '../lib/i18n';
import { useT } from '../lib/i18n/useT';
import { LINKS } from './links';
import { localizedPath, switchLanguagePath } from './paths';
import styles from './Layout.module.css';

const NAV = ['', 'projects', 'team', 'history', 'sponsors'] as const;

export function Layout({ lang }: { lang: Language }) {
  const t = useT();
  const { pathname, hash, key } = useLocation();
  const main = useRef<HTMLElement>(null);
  // After moving to another page or section, keyboard and screen-reader users continue at the new content instead of the old link.
  // Switching the language is the same page: the focus stays on the switch.
  const page = switchLanguagePath(pathname, 'tr');
  const last = useRef({ page, key });
  useEffect(() => {
    if (last.current.key === key) return;
    const samePage = last.current.page === page;
    last.current = { page, key };
    if (samePage && !hash) return;
    const target = document.getElementById(hash.slice(1)) ?? main.current;
    if (!target) return;
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }, [page, hash, key]);

  return (
    <>
      <a className={styles.skip} href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }}>{t('skipToContent')}</a>
      <header className={styles.header}>
        {/* Full width (not the page container): logo and switches sit near the screen edges on wide screens */}
        <div className={styles.headerInner}>
          <div className={styles.bar}>
            <Link className={styles.wordmark} to={localizedPath(lang, '')} aria-label={t('homeLabel')}>
              <Logo className={styles.logo} />
            </Link>
            <nav className={styles.nav} aria-label={t('nav.label')}>
              <ul>
                {NAV.map((key) => (
                  <li key={key || 'home'}>
                    <NavLink to={localizedPath(lang, key)} end={key === ''}>{t(`nav.${key || 'home'}`)}</NavLink>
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
      <main id="main" ref={main} className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <Container>
          <div className={styles.footerGrid}>
            <p className={styles.footerName}><strong>{t('club')}</strong><br />{t('school')}</p>
            <div>
              <h2 className={styles.footerHead}>{t('footer.follow')}</h2>
              <ul className={styles.footerList}>
                <li><a href={LINKS.instagram} rel="noopener noreferrer" target="_blank"><ArrowText text={t('footer.instagram')} to="out" /></a></li>
              </ul>
            </div>
            <div>
              <h2 className={styles.footerHead}>{t('footer.members')}</h2>
              <ul className={styles.footerList}>
                <li>
                  <a href={LINKS.git} rel="noopener noreferrer" target="_blank"><ArrowText text={t('footer.git')} to="out" /></a>
                  <span className={styles.footerNote}>{t('footer.signIn')}</span>
                </li>
                <li>
                  <a href={LINKS.planka} rel="noopener noreferrer" target="_blank"><ArrowText text={t('footer.planka')} to="out" /></a>
                  <span className={styles.footerNote}>{t('footer.signIn')}</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </footer>
      {/* A new page opens at the top, a #link at its section; the back button returns to where the visitor was. Works only for <Link>: do not use <a href="#…"> */}
      <ScrollRestoration />
    </>
  );
}
