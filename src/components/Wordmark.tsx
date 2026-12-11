import React from 'react';
import { useScrollProgress } from '../lib/useScrollProgress.ts';

/* An oversized CREED set edge to edge in outline, filling with a soft gold from
   the left as it scrolls into view. Purely decorative. */
export function Wordmark() {
  const [ref, p] = useScrollProgress<HTMLDivElement>(1, 0.62);
  const word = 'CREED';
  const common = 'block select-none font-display font-semibold uppercase leading-[0.8] tracking-[0.02em] text-[27vw] sm:text-[25vw] lg:text-[23.5vw]';
  return (
    <div ref={ref} aria-hidden="true" className="relative mt-24 -mx-6 sm:-mx-10 lg:-mx-16 overflow-hidden text-center">
      <span className={`${common} text-transparent [-webkit-text-stroke:1px_var(--color-gold-deep)]`}>{word}</span>
      <span
        className={`${common} absolute inset-0 text-gold/15 [-webkit-text-stroke:1px_var(--color-gold)]`}
        style={{ clipPath: `inset(0 ${100 - p * 100}% 0 0)` }}
      >
        {word}
      </span>
    </div>
  );
}
