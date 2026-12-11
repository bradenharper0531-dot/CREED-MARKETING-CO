import React from 'react';

/* Film grain over the whole site: one fractal-noise tile, drawn once by the
   browser and repeated. It breaks up the flat digital black so the page reads
   like printed matter. pointer-events: none — it never blocks a click. */
const NOISE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'>
      <filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/>
      <feColorMatrix values='0 0 0 0 1  0 0 0 0 0.95  0 0 0 0 0.85  0 0 0 0.55 0'/></filter>
      <rect width='100%' height='100%' filter='url(#n)'/>
    </svg>`,
  );

export function Grain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] opacity-[0.07] mix-blend-overlay"
      style={{ backgroundImage: `url("${NOISE}")`, backgroundSize: '180px 180px' }}
    />
  );
}
