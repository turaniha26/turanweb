// Background decoration for the home page: a faint dashed S-curve route down the page; a small plane follows it as you scroll.
import { useEffect, useRef } from 'react';
import styles from './FlightPath.module.css';

// Route in a 100 × 1000 box, stretched to the wrapper's size. It swings side to side down the page.
const ROUTE =
  'M 97 0 C 97 90, 3 90, 3 180 C 3 270, 97 270, 97 360 C 97 450, 3 450, 3 540 C 3 630, 97 630, 97 720 C 97 810, 3 810, 3 900 C 3 950, 50 975, 50 995';

export function FlightPath() {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current, p = path.current, pl = plane.current;
    if (!el || !p || !pl) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const len = p.getTotalLength();
    let frame = 0;
    let shown = 0; // progress currently drawn; eases toward the scroll target so the plane glides behind the scroll

    // Target progress: 0 when the wrapper's top is at mid-screen, 1 when the page is scrolled to the very bottom.
    const target = () => {
      if (still.matches) return 0;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const start = top - window.innerHeight / 2;
      const end = document.documentElement.scrollHeight - window.innerHeight;
      return end <= start ? 1 : Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
    };

    const draw = (t: number) => {
      const w = el.clientWidth, h = el.clientHeight;
      const at = p.getPointAtLength(t * len);
      const ahead = p.getPointAtLength(Math.min(len, t * len + 2));
      const back = t * len + 2 > len ? p.getPointAtLength(t * len - 2) : at;
      const from = back === at ? at : back, to = back === at ? ahead : at;
      const sx = w / 100, sy = h / 1000;
      const angle = (Math.atan2((to.y - from.y) * sy, (to.x - from.x) * sx) * 180) / Math.PI;
      pl.style.transform = `translate(${at.x * sx}px, ${at.y * sy}px) translate(-50%, -50%) rotate(${angle}deg)`;
    };

    const tick = () => {
      const goal = target();
      shown += (goal - shown) * 0.06; // smaller = slower glide
      if (Math.abs(goal - shown) < 0.0005) shown = goal;
      draw(shown);
      frame = shown === goal ? 0 : requestAnimationFrame(tick);
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(tick); };

    shown = target();
    draw(shown);
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={box} className={styles.box} aria-hidden="true">
      <svg className={styles.route} viewBox="0 0 100 1000" preserveAspectRatio="none">
        <path ref={path} d={ROUTE} />
      </svg>
      <div ref={plane} className={styles.plane}>
        {/* Simple fixed-wing silhouette, nose pointing right (0°) */}
        <svg viewBox="0 0 48 48" width="44" height="44">
          <path d="M44 24 L30 21 L20 6 L15 6 L20 21 L8 21 L4 14 L1 14 L3 24 L1 34 L4 34 L8 27 L20 27 L15 42 L20 42 L30 27 Z" />
        </svg>
      </div>
    </div>
  );
}
