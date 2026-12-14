import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BUSINESS_INFO } from '../data/siteData';

export function SplashLoader() {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>('visible');

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const holdTimer = window.setTimeout(() => {
      setPhase('fading');
    }, 650);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 980);

    return () => {
      window.clearTimeout(holdTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="mahotsav-splash"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'fading' ? 0 : 1 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          onClick={() => setPhase('done')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setPhase('done');
          }}
          aria-label="Enter Mahotsav Events website"
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-canvas px-6 select-none"
        >
          {/* Subtle light architectural corner hairlines */}
          <div className="pointer-events-none absolute inset-5 sm:inset-9">
            <span className="absolute left-0 top-0 h-7 w-7 border-l border-t border-accent/40" />
            <span className="absolute right-0 top-0 h-7 w-7 border-r border-t border-accent/40" />
            <span className="absolute bottom-0 left-0 h-7 w-7 border-b border-l border-accent/40" />
            <span className="absolute bottom-0 right-0 h-7 w-7 border-b border-r border-accent/40" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <div className="rounded-full p-1.5 ring-1 ring-accent/45 shadow-card">
              <img
                src="/images/logo-full-light.webp"
                alt="Mahotsav Events Management"
                fetchPriority="high"
                className="h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
              />
            </div>

            <h2 className="mt-5 font-serif text-2xl font-semibold tracking-[0.22em] text-brand sm:text-3xl">
              MAHOTSAV
            </h2>

            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
              className="my-2.5 h-px w-16 origin-center bg-gradient-to-r from-transparent via-accent to-transparent"
            />

            <p className="font-serif text-sm italic tracking-[0.16em] text-muted sm:text-base">
              {BUSINESS_INFO.tagline}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
