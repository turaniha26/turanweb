// EXPERIMENT (removable): a UAV technical drawing draws itself line by line as you scroll (Projects page). Delete with its line in Projects.tsx.
import { useRef } from 'react';
import { useLang } from '../app/paths';
import { useScrollProgress } from './useScrollProgress';
import styles from './BlueprintDraw.module.css';

// Top view, nose to the right. Each line draws in turn (--k); no real dimensions are known yet, so the labels show "—".
type Line = { d: string; kind: 'axis' | 'line' | 'dim'; label?: { x: number; y: number; tr: string; en: string; anchor?: 'start' | 'middle' } };
const LINES: Line[] = [
  { d: 'M60 150 H580', kind: 'axis' }, // centre line
  { d: 'M120 138 Q110 150 120 162 L520 160 Q560 150 520 140 Z', kind: 'line' }, // fuselage
  // Wings: straight trailing edge (perpendicular to the fuselage), leading edge swept back, tapered tip; nose is to the right
  { d: 'M290 140 L290 30 L330 30 L360 140 Z', kind: 'line' },
  { d: 'M290 160 L290 270 L330 270 L360 160 Z', kind: 'line' },
  { d: 'M120 142 L95 100 L115 100 L150 142 Z M120 158 L95 200 L115 200 L150 158 Z', kind: 'line' }, // tail
  { d: 'M560 125 V175', kind: 'line' }, // propeller
  // Dimensions (values unknown: "—"); each label appears with its own red line
  { d: 'M330 30 H398 M330 270 H398 M390 30 V270 M385 36 L390 30 L395 36 M385 264 L390 270 L395 264', kind: 'dim',
    label: { x: 402, y: 46, tr: 'Kanat açıklığı: —', en: 'Wingspan: —' } },
  { d: 'M95 205 V312 M560 180 V312 M95 305 H560 M101 300 L95 305 L101 310 M554 300 L560 305 L554 310', kind: 'dim',
    label: { x: 328, y: 330, tr: 'Uzunluk: —', en: 'Length: —', anchor: 'middle' } },
  { d: 'M95 100 H62 M95 200 H62 M70 100 V200 M65 106 L70 100 L75 106 M65 194 L70 200 L75 194', kind: 'dim',
    label: { x: 70, y: 90, tr: 'Kuyruk açıklığı: —', en: 'Tail span: —', anchor: 'middle' } },
];

export function BlueprintDraw() {
  const ref = useRef<HTMLDivElement>(null);
  const en = useLang() === 'en';
  useScrollProgress(ref, 0.5);
  return (
    <div ref={ref} className={styles.sheet} data-done="false">
      <svg viewBox="0 0 640 340" className={styles.svg} role="img" aria-label={en ? 'A UAV drawing that draws itself' : 'Kendi kendini çizen bir İHA çizimi'}>
        {LINES.map((l, k) => {
          const vars = { '--k': k, '--n': LINES.length } as React.CSSProperties;
          return (
            <g key={k}>
              <path d={l.d} pathLength={1} className={styles[l.kind]} style={vars} />
              {l.label && (
                <text x={l.label.x} y={l.label.y} className={styles.label} style={{ ...vars, textAnchor: l.label.anchor ?? 'start' }}>
                  {en ? l.label.en : l.label.tr}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <p className={styles.stamp}>{en ? 'Drawing no. 001 · to be confirmed' : 'Çizim no. 001 · ölçüler gelecek'}</p>
    </div>
  );
}
