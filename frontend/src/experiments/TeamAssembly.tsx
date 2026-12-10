// EXPERIMENT (removable): five department parts fly in as you scroll and snap into one UAV. Delete this folder and its one line in Home.tsx to remove it.
import { useEffect, useRef } from 'react';
import { useLang } from '../app/paths';
import styles from './TeamAssembly.module.css';

// Each part starts scattered (dx, dy in viewBox units, r in degrees) and ends at 0,0,0
const PARTS = [
  { key: 'mech', tr: 'Mekanik', en: 'Mechanics', dx: -260, dy: -90, r: -25 },
  { key: 'wingL', tr: '', en: '', dx: 120, dy: -190, r: 25 },
  { key: 'wingR', tr: '', en: '', dx: -60, dy: 200, r: -30 },
  { key: 'elec', tr: 'Elektronik', en: 'Electronics', dx: 40, dy: 150, r: 40 },
  { key: 'soft', tr: 'Yazılım', en: 'Software', dx: 250, dy: -110, r: 30 },
  { key: 'design', tr: 'Tasarım', en: 'Design', dx: -220, dy: 130, r: 35 },
  { key: 'pr', tr: 'PR', en: 'PR', dx: 280, dy: 90, r: -40 },
] as const;

export function TeamAssembly() {
  const ref = useRef<HTMLDivElement>(null);
  const lang = useLang();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.setProperty('--p', '1'); el.dataset.done = 'true'; return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const b = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the box enters at the bottom, 1 when its centre reaches 45% of the screen height
      const p = Math.min(1, Math.max(0, (vh - b.top) / (vh * 0.55 + b.height / 2)));
      el.style.setProperty('--p', p.toFixed(3));
      el.dataset.done = String(p >= 0.999);
    };
    const on = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(frame); };
  }, []);
  const b = (tr: string, en: string) => (lang === 'en' ? en : tr);
  return (
    <div ref={ref} className={styles.stage} data-done="false">
      <svg viewBox="-60 -40 520 240" className={styles.svg} role="img"
        aria-label={b('Beş departmanın parçaları birleşip bir İHA oluşturuyor', 'Parts from five departments come together into one UAV')}>
        {PARTS.map((p) => (
          <g key={p.key} className={styles.part} style={{ '--dx': p.dx, '--dy': p.dy, '--r': p.r } as React.CSSProperties}>
            {p.key === 'mech' && (<>
              <rect x="70" y="88" width="270" height="24" rx="12" className={styles.body} />
            </>)}
            {/* Wings swept back (the nose points right): tips sit behind the root */}
            {p.key === 'wingL' && <path d="M190 92 L175 0 L205 0 L250 92 Z" className={styles.body} />}
            {p.key === 'wingR' && <path d="M190 108 L175 200 L205 200 L250 108 Z" className={styles.body} />}
            {p.key === 'elec' && (<>
              <rect x="255" y="93" width="40" height="14" className={styles.chip} />
              <circle cx="263" cy="100" r="2" className={styles.dot} /><circle cx="275" cy="100" r="2" className={styles.dot} /><circle cx="287" cy="100" r="2" className={styles.dot} />
            </>)}
            {p.key === 'soft' && (
              <text x="120" y="104" className={styles.code}>{'{ }'}</text>
            )}
            {p.key === 'design' && (
              <path d="M70 92 L40 50 L58 50 L95 92 Z M70 108 L40 150 L58 150 L95 108 Z" className={styles.body} />
            )}
            {p.key === 'pr' && (
              <><rect x="183" y="26" width="34" height="8" className={styles.signal} /><rect x="183" y="166" width="34" height="8" className={styles.signal} /></>
            )}
            <text x={p.key === 'mech' ? 200 : p.key === 'design' ? 50 : p.key === 'pr' ? 200 : p.key === 'elec' ? 275 : 130}
              y={p.key === 'mech' ? 222 : p.key === 'design' ? 175 : p.key === 'pr' ? 16 : p.key === 'elec' ? 130 : 75}
              className={styles.label}>{p.tr && b(p.tr, p.en)}</text>
          </g>
        ))}
        <g className={styles.prop}><rect x="338" y="70" width="6" height="60" rx="3" className={styles.body} /></g>
      </svg>
      <p className={styles.caption}>{b('5 departman, 1 uçak.', '5 departments, 1 aircraft.')}</p>
    </div>
  );
}
