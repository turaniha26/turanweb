// True once the element with this id has (almost) left the screen. The lists in the side margins use it to stay hidden while the hero is visible.
import { useEffect, useState } from 'react';

export function useShownAfter(id: string) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    const observer = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [id]);
  return shown;
}
