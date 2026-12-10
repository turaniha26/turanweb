// EXPERIMENT (removable): a UAV technical drawing draws itself line by line as you scroll (Projects page). Delete with its line in Projects.tsx.
import { useRef } from 'react';
import { useLang } from '../app/paths';
import { useScrollProgress } from './useScrollProgress';
import styles from './BlueprintDraw.module.css';

// Top view, nose to the right. Each line draws in turn (--k); no real dimensions are known yet, so the labels show "—".
const LINES = [
  'M60 150 H560', // centre line
  'M120 138 Q110 150 120 162 L520 160 Q560 150 520 140 Z', // fuselage
  'M290 140 L290 30 L330 30 L360 140 Z', // left wing: straight trailing edge (perpendicular to the fuselage), leading edge swept back, tapered tip (nose is to the right)
  'M290 160 L290 270 L330 270 L360 160 Z', // right wing (mirror)
  'M120 142 L95 100 L115 100 L150 142 Z M120 158 L95 200 L115 200 L150 158 Z', // tail
  'M560 125 V175', // propeller
  'M290 20 H330 M290 280 H330', // span ticks
  'M390 30 V270 M385 30 H395 M385 270 H395', // span dimension
];

export function BlueprintDraw() {
  const ref = useRef<HTMLDivElement>(null);
  const en = useLang() === 'en';
  useScrollProgress(ref, 0.5);
  return (
    <div ref={ref} className={styles.sheet} data-done="false">
      <svg viewBox="0 0 640 300" className={styles.svg} role="img" aria-label={en ? 'A UAV drawing that draws itself' : 'Kendi kendini çizen bir İHA çizimi'}>
        {LINES.map((d, k) => (
          <path key={k} d={d} pathLength={1} className={k === 0 ? styles.axis : k > 5 ? styles.dim : styles.line} style={{ '--k': k, '--n': LINES.length } as React.CSSProperties} />
        ))}
        <text x="402" y="44" className={styles.label}>{en ? 'Wingspan: —' : 'Kanat açıklığı: —'}</text>
      </svg>
      <p className={styles.stamp}>{en ? 'Drawing no. 001 · to be confirmed' : 'Çizim no. 001 · ölçüler gelecek'}</p>
    </div>
  );
}
