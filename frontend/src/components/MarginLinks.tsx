// Short action list in the empty right margin on wide screens (follow, sponsor, back to top). Mirrors SectionIndex on the left.
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowText } from './ArrowText';
import { useShownAfter } from '../lib/useShownAfter';
import styles from './MarginLinks.module.css';

type Item = { text: string; to: string; external?: boolean };

/** `after`: id of the element (the hero) that hides the list while it is on screen; `fadeBefore`: id of the element that repeats the same links further down. */
export function MarginLinks({ items, label, after, fadeBefore }: { items: Item[]; label: string; after: string; fadeBefore: string }) {
  const shown = useShownAfter(after);
  // Fades out as the `fadeBefore` element scrolls up: fully visible until its top is 1.6 screens away,
  // gone once it enters the screen, so the same links are never shown twice.
  const [fade, setFade] = useState(1);
  useEffect(() => {
    const el = document.getElementById(fadeBefore);
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      setFade(Math.min(1, Math.max(0, (el.getBoundingClientRect().top - vh) / (0.6 * vh))));
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [fadeBefore]);
  const visible = shown && fade > 0;
  return (
    <nav className={styles.links} aria-label={label} data-shown={visible} style={visible ? { opacity: fade } : undefined}>
      <ul>
        {items.map((i) => (
          <li key={i.text}>
            {i.external ? (
              <a href={i.to} target="_blank" rel="noopener noreferrer"><ArrowText text={i.text} to="out" /></a>
            ) : (
              <Link to={i.to}><ArrowText text={i.text} to={i.to.startsWith('#') ? 'up' : 'right'} /></Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
