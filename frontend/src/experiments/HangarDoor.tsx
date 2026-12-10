// EXPERIMENT (removable): a roller hangar door over the team photo. The photo stays pinned on screen while the door rolls up into its drum; scrolling continues once it is open. Delete with its wrapper in Team.tsx.
import { useEffect, useRef, type ReactNode } from 'react';
import styles from './HangarDoor.module.css';

const SLATS = 9;

export function HangarDoor({ children, word }: { children: ReactNode; word: string }) {
  const runway = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const outer = runway.current, inner = pin.current;
    if (!outer || !inner) return;
    const set = (p: number) => { outer.style.setProperty('--p', p.toFixed(3)); outer.dataset.done = String(p >= 0.999); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { outer.dataset.reduced = 'true'; set(1); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      // Progress = share of the runway scrolled while the photo is pinned; the door is fully up at 95 %, then the page moves on
      const stickyTop = parseFloat(getComputedStyle(inner).top) || 0;
      const travelled = stickyTop - outer.getBoundingClientRect().top;
      const span = outer.offsetHeight - inner.offsetHeight;
      set(Math.min(1, Math.max(0, travelled / (span * 0.95))));
    };
    const on = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(frame); };
  }, []);
  return (
    <div ref={runway} className={styles.runway} data-done="false">
      <div ref={pin} className={styles.pin}>
        {children}
        <div className={styles.door} aria-hidden="true">
          <div className={styles.curtain}>
            {Array.from({ length: SLATS }, (_, i) => <div key={i} className={styles.slat} />)}
            <span className={styles.word}>{word}</span>
          </div>
          <div className={styles.drum} />
        </div>
      </div>
    </div>
  );
}
