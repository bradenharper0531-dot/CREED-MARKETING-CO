import React from 'react';
import { useScrollProgress } from '../lib/useScrollProgress.ts';

/* A paragraph that "reads itself" as you scroll: each word goes from muted to
   full ink in order. Screen readers get the plain sentence. */
export function ScrollFillText({ text, className = '' }: { text: string; className?: string }) {
  const [ref, p] = useScrollProgress<HTMLParagraphElement>(0.9, 0.4);
  const words = text.split(' ');
  const lit = p * words.length;
  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => {
        const a = Math.min(1, Math.max(0, lit - i)); // 0..1 for this word
        return (
          <span key={i} aria-hidden="true" style={{ color: `color-mix(in oklab, var(--color-ink) ${Math.round(28 + a * 72)}%, var(--color-ink-muted))`, opacity: 0.45 + a * 0.55, transition: 'opacity 120ms linear' }}>
            {w}{i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </p>
  );
}
