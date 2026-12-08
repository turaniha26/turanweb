// Background decoration for the home page: a faint dashed S-curve route down the page; a small plane follows it as you scroll.
import { useEffect, useRef } from 'react';
import styles from './FlightPath.module.css';

// Route in a 100 × 1000 box, stretched to the wrapper's size. It swings side to side down the page.
const ROUTE =
  'M 88 0 C 88 90, 12 90, 12 180 C 12 270, 88 270, 88 360 C 88 450, 12 450, 12 540 C 12 630, 88 630, 88 720 C 88 810, 12 810, 12 900 C 12 950, 50 980, 50 1000';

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

    const place = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      // Progress: 0 when the wrapper's top reaches mid-screen, 1 when its bottom does.
      const mid = window.innerHeight / 2;
      const t = still.matches ? 0 : Math.min(1, Math.max(0, (mid - r.top) / r.height));
      const at = p.getPointAtLength(t * len);
      const ahead = p.getPointAtLength(Math.min(len, t * len + 2));
      const sx = r.width / 100, sy = r.height / 1000;
      const angle = (Math.atan2((ahead.y - at.y) * sy, (ahead.x - at.x) * sx) * 180) / Math.PI;
      pl.style.transform = `translate(${at.x * sx}px, ${at.y * sy}px) translate(-50%, -50%) rotate(${angle}deg)`;
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(place); };

    place();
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
