// Week 2 layout plan shown under a page's real data: labelled Slot boxes that mark what is still to be added. Remove per page as content arrives.
import { Slot } from './Slot';
import styles from './PagePlan.module.css';
import { useBi } from '../lib/i18n/useBi';

type Item = { kind: 'video' | 'image' | 'text'; label: string; note?: string; ratio?: string; wide?: boolean };

export function PagePlan({ items }: { items: Item[] }) {
  const b = useBi();
  return (
    <section className={styles.plan} aria-label={b('Sayfa planı (geçici)', 'Page plan (temporary)')}>
      <p className={styles.head}>{b('Sayfa planı · içerik bekleniyor', 'Page plan · content pending')}</p>
      <div className={styles.grid}>
        {items.map((i) => (
          <div key={i.label} className={i.wide ? styles.wide : undefined}>
            <Slot kind={i.kind} label={i.label} note={i.note} ratio={i.ratio} />
          </div>
        ))}
      </div>
    </section>
  );
}
