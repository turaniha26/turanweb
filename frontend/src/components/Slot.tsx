// Temporary box that marks where a real photo or video will go, with a label that visitors can understand. Remove each one when its content arrives.
import { useT } from '../lib/i18n/useT';
import styles from './Slot.module.css';

/** `bare`: only the label, for pages that say once that the photos are coming. */
export function Slot({ kind, label, ratio, bare = false }: { kind: 'video' | 'image'; label: string; ratio?: string; bare?: boolean }) {
  const t = useT();
  return (
    <div className={styles.slot} style={ratio ? { aspectRatio: ratio, height: 'auto', minHeight: 0 } : undefined}>
      {!bare && <span className={styles.tag}>{t(kind === 'video' ? 'videoSoon' : 'photoSoon')}</span>}
      <span className={styles.label}>{label}</span>
    </div>
  );
}
