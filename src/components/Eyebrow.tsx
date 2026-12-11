import React from 'react';

/* Section label, set like a printed index: "01 ——— THE CREED".
   A number, a hairline that draws in, then the name. */
export function Eyebrow({ index, children, className = '' }: { index: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-eyebrow uppercase text-ink-muted ${className}`}>
      <span className="text-gold tabular">{index}</span>
      <span aria-hidden="true" className="eyebrow-rule h-px w-10 bg-gold/60" />
      <span>{children}</span>
    </p>
  );
}
