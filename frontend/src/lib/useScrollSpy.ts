// Says which of the given sections (element ids, in page order) the visitor is reading: the last one whose top has passed the upper third of the screen. '' above the first one.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

export function useScrollSpy(ids: readonly string[]) {
  const [current, setCurrent] = useState('');
  const { hash } = useLocation();
  const key = ids.join(' ');
  useEffect(() => {
    const list = key.split(' ');
    let frame = 0;
    const update = () => {
      frame = 0;
      const top = (id: string) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
      const passed = list.filter((id) => top(id) <= window.innerHeight * 0.3);
      // At the end of the page the last sections cannot scroll up that far: there it is the one the visitor asked for (#link) if it is on screen, or else the last one
      const { scrollHeight, clientHeight } = document.documentElement;
      const atEnd = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2;
      const asked = list.find((id) => `#${id}` === hash && top(id) >= 0 && top(id) < clientHeight);
      setCurrent((atEnd ? asked ?? list.at(-1) : passed.at(-1)) ?? '');
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [key, hash]);
  return current;
}
