// Centred, width-limited box that keeps content from stretching across wide screens.
import type { ReactNode } from 'react';
import styles from './Container.module.css';

export function Container({ children }: { children: ReactNode }) {
  return <div className={styles.container}>{children}</div>;
}
