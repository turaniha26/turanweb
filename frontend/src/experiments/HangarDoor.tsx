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
    // With scroll-driven animations the CSS module does everything (see HangarDoor.module.css); JS only marks "done".
    // Fallback for browsers without them: same freeze in JS (one frame late, may wobble on step-by-step scrolling).
    const css = CSS.supports('animation-timeline: scroll()');
    let R = 0;
    const measure = () => {
      R = Math.round(window.innerHeight * 0.9);
      if (!css) root.style.paddingBlockStart = `${R}px`;
    };
    measure();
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
