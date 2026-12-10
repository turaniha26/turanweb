// Short action list in the empty right margin on wide screens (follow, sponsor, back to top). Mirrors SectionIndex on the left.
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import styles from './MarginLinks.module.css';

type Item = { text: string; to: string; external?: boolean };

export function MarginLinks({ items, label, after, fadeBefore }: { items: Item[]; label: string; after?: string; fadeBefore?: string }) {
  // Hidden while the element named by `after` (e.g. the hero) is on screen
  const [shown, setShown] = useState(!after);
  useEffect(() => {
    const el = after ? document.getElementById(after) : null;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { threshold: 0.15 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [after]);
  // Fades out as the element named by `fadeBefore` scrolls up: fully visible until its top is 1.6 screens away,
  // gone once it enters the screen, so the same links are never shown twice.
  const [fade, setFade] = useState(1);
  useEffect(() => {
    const el = fadeBefore ? document.getElementById(fadeBefore) : null;
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      setFade(Math.min(1, Math.max(0, (top - vh) / (0.6 * vh))));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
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
              <a href={i.to} target="_blank" rel="noopener noreferrer">{i.text} <span aria-hidden="true">↗</span></a>
            ) : i.to.startsWith('#') ? (
              <a href={i.to}>{i.text}</a>
            ) : (
              <Link to={i.to}>{i.text} <span aria-hidden="true">→</span></Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
