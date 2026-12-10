// Short action list in the empty right margin on wide screens (follow, sponsor, back to top). Mirrors SectionIndex on the left.
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import styles from './MarginLinks.module.css';

type Item = { text: string; to: string; external?: boolean };

export function MarginLinks({ items, label, after }: { items: Item[]; label: string; after?: string }) {
  // Hidden while the element named by `after` (e.g. the hero) is on screen
  const [shown, setShown] = useState(!after);
  useEffect(() => {
    const el = after ? document.getElementById(after) : null;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [after]);
  return (
    <nav className={styles.links} aria-label={label} data-shown={shown}>
      <ul>
        {items.map((i) => (
          <li key={i.text}>
            {i.external ? (
              <a href={i.to} target="_blank" rel="noopener noreferrer">{i.text} <span aria-hidden="true">↗</span></a>
            ) : i.to.startsWith('#') ? (
              <a href={i.to}>{i.text}</a>
            ) : (
              <Link to={i.to}>{i.text}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
