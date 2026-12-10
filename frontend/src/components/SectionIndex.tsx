// Section index shown in the empty left margin on wide screens: links to each section of a long page, the current one marked.
import { useEffect, useState } from 'react';
import styles from './SectionIndex.module.css';

export function SectionIndex({ items, label, after }: { items: { id: string; text: string }[]; label: string; after?: string }) {
  const [active, setActive] = useState(items[0]?.id);
  // Hidden while the element named by `after` (e.g. the hero) is on screen
  const [shown, setShown] = useState(!after);
  useEffect(() => {
    const el = after ? document.getElementById(after) : null;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [after]);
  const ids = items.map((i) => i.id).join(' ');
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    ids.split(' ').forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [ids]);
  return (
    <nav className={styles.index} aria-label={label} data-shown={shown}>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined}>{i.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
