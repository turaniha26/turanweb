// The club logo. Shows the black version on the light theme and the white version on the dark theme (switched in CSS).
import styles from './Logo.module.css';

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`${styles.logo} ${className ?? ''}`}>
      <img className={styles.onLight} src="/brand/turan-dark.svg" alt="TURAN" width="508" height="144" />
      <img className={styles.onDark} src="/brand/turan-light.svg" alt="" aria-hidden="true" width="508" height="144" />
    </span>
  );
}
