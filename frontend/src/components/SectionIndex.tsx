// Section index shown in the empty left margin on wide screens: links to each section of a long page, the current one marked.
import { Link } from 'react-router';
import { useScrollSpy } from '../lib/useScrollSpy';
import { useShownAfter } from '../lib/useShownAfter';
import styles from './SectionIndex.module.css';

/** `after`: id of the element (the hero) that hides the list while it is on screen. */
export function SectionIndex({ items, label, after }: { items: { id: string; text: string }[]; label: string; after: string }) {
  const current = useScrollSpy(items.map((i) => i.id));
  const shown = useShownAfter(after);
  return (
    <nav className={styles.index} aria-label={label} data-shown={shown}>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <Link to={`#${i.id}`} aria-current={current === i.id ? 'location' : undefined}>{i.text}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
