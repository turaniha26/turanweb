// EXPERIMENT helper (removable): writes scroll progress 0..1 of an element into its --p CSS variable and data-done. Reduced motion → 1 at once.
import { useEffect, type RefObject } from 'react';

/**
 * Default: 0 when the element's top enters at the bottom of the screen, 1 when its centre reaches `end` (share of screen height from the top).
 * `fromLoad`: for elements already on screen when the page opens: 0 at the first scroll position that shows it, 1 after scrolling ~90% of its height.
 */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, end = 0.45, fromLoad = false) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = (p: number) => { el.style.setProperty('--p', p.toFixed(3)); el.dataset.done = String(p >= 0.999); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { set(1); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const b = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (fromLoad) {
        const start = Math.max(0, b.top + window.scrollY - vh);
        set(Math.min(1, Math.max(0, (window.scrollY - start) / (b.height * 0.9))));
        return;
      }
      set(Math.min(1, Math.max(0, (vh - b.top) / (vh * (1 - end) + b.height / 2))));
    };
    const on = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(frame); };
  }, [ref, end, fromLoad]);
}
