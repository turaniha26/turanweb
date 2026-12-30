// Light / dark switch. Remembers the choice in localStorage; before any choice the system setting is used.
// Both states are in the HTML and CSS shows the right one (tokens.css), so the button is correct before any script runs.
import { useT } from '../lib/i18n/useT';
import styles from './ThemeToggle.module.css';

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  const next = dark ? 'light' : 'dark';
  root.dataset.theme = next;
  // The browser's own bar follows the page
  const bg = getComputedStyle(root).getPropertyValue('--color-bg').trim();
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', bg));
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
}

export function ThemeToggle() {
  const t = useT();
  return (
    <button type="button" className={styles.toggle} onClick={toggleTheme}>
      <span className={styles.toDark}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z" />
        </svg>
        <span className={styles.label} aria-hidden="true">{t('theme.label.dark')}</span>
        <span className={styles.name}>{t('theme.to.dark')}</span>
      </span>
      <span className={styles.toLight}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path fill="currentColor" d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5h0v3m0 14v3M4.2 4.2l2.1 2.1m11.4 11.4 2.1 2.1M2 12h3m14 0h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className={styles.label} aria-hidden="true">{t('theme.label.light')}</span>
        <span className={styles.name}>{t('theme.to.light')}</span>
      </span>
    </button>
  );
}
