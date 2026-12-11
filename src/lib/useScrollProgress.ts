import { useEffect, useRef, useState } from 'react';

/* 0 → 1 as an element travels through the viewport.
   start / end are viewport fractions measured from the top: with the defaults,
   progress is 0 when the element's top reaches 85% down the screen and 1 when
   it reaches 35%. One passive scroll listener, throttled to animation frames.
   Reduced motion: always 1, so nothing waits on scrolling. */
export function useScrollProgress<T extends HTMLElement>(start = 0.85, end = 0.35) {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setP(1); return; }
    let frame = 0;
    const measure = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const v = (vh * start - top) / (vh * (start - end));
      setP(Math.min(1, Math.max(0, v)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [start, end]);

  return [ref, p] as const;
}
