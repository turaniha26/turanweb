// EXPERIMENT (removable): a roller hangar door over the team photo; it rolls up slat by slat as you scroll. Delete with its line in Team.tsx.
import { useRef, type ReactNode } from 'react';
import { useScrollProgress } from './useScrollProgress';
import styles from './HangarDoor.module.css';

const SLATS = 9;

export function HangarDoor({ children, word }: { children: ReactNode; word: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollProgress(ref, 0.4, true);
  return (
    <div ref={ref} className={styles.frame} data-done="false">
      {children}
      <div className={styles.door} aria-hidden="true">
        {Array.from({ length: SLATS }, (_, i) => (
          // Bottom slat leaves first; each slat clips its own strip of the painted word
          <div key={i} className={styles.slat} style={{ '--i': SLATS - 1 - i, '--n': SLATS, '--row': i } as React.CSSProperties}>
            <span className={styles.word}>{word}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
