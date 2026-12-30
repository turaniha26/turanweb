// The text of a link with an arrow: right = another page, left = back, up = top of this page, out = another website. The arrow is drawn, because the site's fonts have no arrow signs and every device would show its own.
import styles from './ArrowText.module.css';

const PATHS = {
  right: 'M3 12h17M13 5l7 7-7 7',
  left: 'M21 12H4m7-7-7 7 7 7',
  up: 'M12 21V4M5 11l7-7 7 7',
  out: 'M6 18 18 6M8 6h10v10',
};

export function ArrowText({ text, to = 'right' }: { text: string; to?: keyof typeof PATHS }) {
  const arrow = <svg className={styles.arrow} data-to={to} viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[to]} /></svg>;
  // One <span> around everything: many links are flex boxes, which would drop the space between two separate parts
  if (to === 'left') return <span>{arrow}{text}</span>;
  // The last word (or the part after a hyphen) and the arrow share a line, so the arrow never stands alone on the next one
  const last = text.search(/[^\s-]*$/);
  return <span>{text.slice(0, last)}<span className={styles.last}>{text.slice(last)}{arrow}</span></span>;
}
