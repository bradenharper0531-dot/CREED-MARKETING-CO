import React, { useEffect, useState } from 'react';
import { ScrollProgress } from './components/ScrollProgress.tsx';
import { CursorGlow } from './components/CursorGlow.tsx';
import { SmokeField } from './components/SmokeField.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { Marquee } from './components/Marquee.tsx';
import { Pillars } from './components/Pillars.tsx';
import { Markets } from './components/Markets.tsx';
import { Calculator } from './components/Calculator.tsx';
import { HowItWorks } from './components/HowItWorks.tsx';
import { Footer } from './components/Footer.tsx';
import { ApplyModal } from './components/ApplyModal.tsx';
import { ContactModal } from './components/ContactModal.tsx';
import { SignInModal } from './components/SignInModal.tsx';
import { Dashboard } from './dashboard/Dashboard.tsx';
import { Tracker } from './tracker/Tracker.tsx';
import { useHash, DASH, TRACK, MARKETS, CALC, LEGACY } from './lib/route.ts';

export default function App() {
  const [isApplyOpen, setIsApplyOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const hash = useHash();

  /* Page changes start at the top; home-page anchors (#pillars, #how-it-works)
     scroll once the home page has rendered. */
  useEffect(() => {
    if (LEGACY[hash]) { window.location.replace(LEGACY[hash]); return; }
    if (!hash || hash === '#' || hash.startsWith('#/')) { window.scrollTo(0, 0); return; }
    const id = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }));
    return () => cancelAnimationFrame(id);
  }, [hash]);

  /* Door tracker: /#/track (any rep — see src/tracker) */
  if (hash.startsWith(TRACK)) {
    return (
      <>
        <Tracker onSignIn={() => setIsSignInOpen(true)} />
        <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />
      </>
    );
  }

  /* Owner dashboard: /#/dashboard (owners only — see src/dashboard) */
  if (hash.startsWith(DASH)) {
    return (
      <>
        <Dashboard hash={hash} onSignIn={() => setIsSignInOpen(true)} />
        <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />
      </>
    );
  }

  const handleSeePath = () => {
    const el = document.getElementById('pillars');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col justify-between selection:bg-gold selection:text-on-gold">
      {/* Global motion: scroll progress bar + cursor-following glow */}
      <ScrollProgress />
      <CursorGlow />
      <SmokeField />

      {/* Top Navigation */}
      <Navbar
        onApplyClick={() => setIsApplyOpen(true)}
        onContactClick={() => setIsContactOpen(true)}
        onSignInClick={() => setIsSignInOpen(true)}
      />

      <main className="flex-1">
        {hash.startsWith(MARKETS) ? (
          <div className="pt-6"><Markets /></div>
        ) : hash.startsWith(CALC) ? (
          <div className="pt-6"><Calculator /></div>
        ) : (
          <>
            <Hero
              onApplyClick={() => setIsApplyOpen(true)}
              onSeePathClick={handleSeePath}
            />
            <Marquee />
            <Pillars />
            <HowItWorks onApplyClick={() => setIsApplyOpen(true)} />
          </>
        )}
      </main>

      <Footer />

      {/* Interactive Modals */}
      <ApplyModal
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <SignInModal
        isOpen={isSignInOpen}
        onClose={() => setIsSignInOpen(false)}
      />
    </div>
  );
}
