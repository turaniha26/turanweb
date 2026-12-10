// EXPERIMENT (removable): a plane rolls down a runway, rotates and climbs away as you scroll (History page). Delete with its line in History.tsx.
import { useRef } from 'react';
import { useLang } from '../app/paths';
import { useScrollProgress } from './useScrollProgress';
import styles from './Takeoff.module.css';

export function Takeoff() {
  const ref = useRef<HTMLDivElement>(null);
  const en = useLang() === 'en';
  useScrollProgress(ref, 0.65);
  return (
    <div ref={ref} className={styles.stage} data-done="false">
      <svg viewBox="0 0 800 240" className={styles.svg} role="img" aria-label={en ? 'A plane taking off from a runway' : 'Pistten kalkan bir uçak'}>
        <line x1="0" y1="200" x2="800" y2="200" className={styles.ground} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={20 + i * 66} y="212" width="36" height="4" className={styles.dash} />)}
        {/* Standard take-off call-outs along the runway */}
        <text x="300" y="234" className={styles.call}>V1</text>
        <text x="400" y="234" className={styles.call}>VR</text>
        <text x="560" y="234" className={styles.call}>{en ? 'Positive climb' : 'Pozitif tırmanış'}</text>
        <g className={styles.plane}>
          <path d="M-88 -18 L-92 -48 L-78 -48 L-48 -20 L40 -22 Q62 -20 66 -12 Q60 -4 40 -2 L-88 -4 Z" className={styles.body} />
          <path d="M-20 -12 L20 -12 L26 -7 L-24 -7 Z" className={styles.wing} />
          <g className={styles.gear}><circle cx="30" cy="4" r="4" /><circle cx="-60" cy="2" r="4" /></g>
        </g>
      </svg>
    </div>
  );
}
