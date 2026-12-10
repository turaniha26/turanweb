// EXPERIMENT (removable): logo stickers fly in and stick onto an aircraft as you scroll (Sponsors page). Delete with its line in Sponsors.tsx.
import { useRef } from 'react';
import { useLang } from '../app/paths';
import { useScrollProgress } from './useScrollProgress';
import styles from './LiveryStickers.module.css';

// Where each sticker lands (x, y, w, h) and where it starts (dx, dy, r)
const STICKERS = [
  // Sized to stay inside the fuselage (y 112–148) and the fin (checked against the outline below)
  { x: 210, y: 119, w: 110, h: 22, dx: -260, dy: -140, r: -30 },
  { x: 350, y: 119, w: 110, h: 22, dx: 260, dy: -160, r: 25 },
  { x: 95, y: 74, w: 40, h: 18, dx: -200, dy: 140, r: 40, small: true },
];

export function LiveryStickers() {
  const ref = useRef<HTMLDivElement>(null);
  const en = useLang() === 'en';
  useScrollProgress(ref, 0.5, true);
  return (
    <div ref={ref} className={styles.stage} data-done="false">
      <svg viewBox="0 0 640 220" className={styles.svg} role="img" aria-label={en ? 'Logo stickers landing on an aircraft' : 'Bir uçağa yapışan logo etiketleri'}>
        <path d="M100 130 L80 50 L120 50 L170 112 L520 110 Q580 114 592 128 Q580 144 520 148 L110 150 Z" className={styles.body} />
        <path d="M280 150 L400 150 L420 162 L268 162 Z" className={styles.body} />
        {STICKERS.map((s, k) => (
          <g key={k} className={styles.sticker} style={{ '--dx': s.dx, '--dy': s.dy, '--r': s.r, '--k': k, '--cx': `${s.x + s.w / 2}px`, '--cy': `${s.y + s.h / 2}px` } as React.CSSProperties}>
            <rect x={s.x} y={s.y} width={s.w} height={s.h} className={styles.label} />
            <text x={s.x + s.w / 2} y={s.y + s.h / 2 + 4} className={styles.text} style={'small' in s ? { fontSize: 10 } : undefined}>{en ? 'Logo' : 'Logo'}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
