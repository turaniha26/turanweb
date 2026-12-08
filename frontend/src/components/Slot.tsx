// Temporary labelled box that marks where real content (video, image or text) will go. Remove each one when its content arrives.
import { useBi } from '../lib/i18n/useBi';
import styles from './Slot.module.css';

type Kind = 'video' | 'image' | 'text';
const TAG: Record<Kind, [string, string]> = { video: ['VİDEO', 'VIDEO'], image: ['GÖRSEL', 'IMAGE'], text: ['METİN', 'TEXT'] };

export function Slot({ kind, label, note, ratio }: { kind: Kind; label: string; note?: string; ratio?: string }) {
  const b = useBi();
  return (
    <div className={`${styles.slot} ${styles[kind]}`} style={ratio ? { aspectRatio: ratio, height: 'auto', minHeight: 0 } : undefined}>
      <span className={styles.tag}>{b(...TAG[kind])}</span>
      <span className={styles.label}>{label}</span>
      {note && <span className={styles.note}>{note}</span>}
    </div>
  );
}
