// EXPERIMENT (removable): sectional hangar door over the team photo. While it opens the whole page stays still; the panels rise together and each one tips back into the ceiling at the top, like a real sectional door. Delete with its wrapper in Team.tsx.
import { useEffect, useRef, type ReactNode } from 'react';
import styles from './HangarDoor.module.css';

const PANELS = 7;

export function HangarDoor({ children, word }: { children: ReactNode; word: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const root = document.getElementById('root');
    if (!el || !root) return;
    const set = (p: number) => { el.style.setProperty('--p', p.toFixed(4)); el.dataset.done = String(p >= 0.999); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { set(1); return; }
    // Freeze trick: add scroll length R above the page and pull the page up by (R - scrollY) while scrollY < R,
    // so the page looks still while the scroll drives the door. At scrollY >= R nothing is transformed (normal layout).
    // Preferred: CSS scroll-driven animations (applied in the same frame as the scroll, so no shake on small steps).
    // Fallback: the same maths in JS (one frame late, may wobble on step-by-step scrolling).
    const css = CSS.supports('animation-timeline: scroll()');
    const html = document.documentElement;
    let R = 0;
    const measure = () => {
      R = Math.round(window.innerHeight * 0.9);
      root.style.paddingBlockStart = `${R}px`;
      html.style.setProperty('--hd-r', `${R}px`);
    };
    measure();
    if (css) html.classList.add(styles.freeze);
    let frame = 0;
    const update = () => {
      frame = 0;
      const s = window.scrollY;
      const p = Math.min(1, Math.max(0, s / (R * 0.95)));
      if (css) { el.dataset.done = String(p >= 0.999); return; }
      root.style.transform = s < R ? `translateY(${s - R}px)` : '';
      set(p);
    };
    const on = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = () => { measure(); on(); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('scroll', on); window.removeEventListener('resize', resize); cancelAnimationFrame(frame);
      html.classList.remove(styles.freeze); html.style.removeProperty('--hd-r');
      root.style.paddingBlockStart = ''; root.style.transform = '';
    };
  }, []);
  return (
    <div ref={ref} className={styles.frame} data-done="false">
      {children}
      <div className={styles.door} aria-hidden="true">
        {Array.from({ length: PANELS }, (_, i) => (
          <div key={i} className={styles.panel} style={{ '--i': i, '--n': PANELS } as React.CSSProperties}>
            <span className={styles.word}>{word}</span>
          </div>
        ))}
        <div className={styles.header} />
      </div>
    </div>
  );
}
