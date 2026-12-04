import { useEffect, useState } from 'react';

/* Tiny hash router. Pages live under "#/…" (#/calculator, #/dashboard,
   #/track); plain anchors (#pillars, #how-it-works) scroll within the home page.
   The site stays a single static page that any host can serve. */
export function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash;
}

export const DASH = '#/dashboard';
export const TRACK = '#/track'; // the reps' door tracker
export const CALC = '#/calculator';

/* Old links (#markets, #calculator, #/markets) land on the Calculator page,
   which now holds every market too. */
export const LEGACY: Record<string, string> = { '#markets': CALC, '#/markets': CALC, '#calculator': CALC };

export function go(hash: string) {
  window.location.hash = hash;
  window.scrollTo(0, 0);
}
