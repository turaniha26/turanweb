// EXPERIMENT (removable): pre-flight checklist; as you scroll, each department ticks its item, then "ready for take-off". Delete with its line in Team.tsx.
import { useRef } from 'react';
import { useLang } from '../app/paths';
import { useScrollProgress } from './useScrollProgress';
import styles from './PreflightChecklist.module.css';

// Generic pre-flight items (no club facts), one per department
const ITEMS = [
  { tr: 'Gövde ve kanat bağlantıları', en: 'Airframe and wing joints', dept: ['Mekanik', 'Mechanics'] },
  { tr: 'Batarya, kablolama, alıcı', en: 'Battery, wiring, receiver', dept: ['Elektronik', 'Electronics'] },
  { tr: 'Otopilot ve görev planı', en: 'Autopilot and mission plan', dept: ['Yazılım', 'Software'] },
  { tr: 'Ağırlık merkezi', en: 'Centre of gravity', dept: ['Tasarım', 'Design'] },
  { tr: 'Kamera ve uçuş kaydı', en: 'Camera and flight log', dept: ['PR', 'PR'] },
] as const;

export function PreflightChecklist() {
  const ref = useRef<HTMLDivElement>(null);
  const lang = useLang();
  useScrollProgress(ref, 0.5);
  const en = lang === 'en';
  return (
    <div ref={ref} className={styles.list} data-done="false">
      <h2 className={styles.title}>{en ? 'Pre-flight check' : 'Uçuş öncesi kontrol'}</h2>
      <ol>
        {ITEMS.map((it, i) => (
          <li key={it.tr} className={styles.row} style={{ '--k': i } as React.CSSProperties}>
            <svg className={styles.box} viewBox="0 0 24 24" aria-hidden="true">
              <rect x="1.5" y="1.5" width="21" height="21" />
              <path d="M6 12.5 L10.5 17 L18.5 7" pathLength={1} className={styles.tick} />
            </svg>
            <span className={styles.item}>{en ? it.en : it.tr}</span>
            <span className={styles.dept}>{en ? it.dept[1] : it.dept[0]}</span>
          </li>
        ))}
      </ol>
      <p className={styles.go}>{en ? 'Ready for take-off.' : 'Kalkışa hazır.'}</p>
    </div>
  );
}
