// Temporary labelled box that marks where real content (video, image or text) will go. Remove each one when its content arrives.
import styles from './Slot.module.css';

type Kind = 'video' | 'image' | 'text';
const TAG: Record<Kind, string> = { video: 'VİDEO', image: 'GÖRSEL', text: 'METİN' };

export function Slot({ kind, label, note, ratio }: { kind: Kind; label: string; note?: string; ratio?: string }) {
  return (
    <div className={`${styles.slot} ${styles[kind]}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <span className={styles.tag}>{TAG[kind]}</span>
      <span className={styles.label}>{label}</span>
      {note && <span className={styles.note}>{note}</span>}
    </div>
  );
}
