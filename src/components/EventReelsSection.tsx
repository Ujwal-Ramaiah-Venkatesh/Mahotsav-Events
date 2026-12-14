import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Film,
  MapPin,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { EVENT_REELS, EventReelItem } from '../data/siteData';

interface EventReelsSectionProps {
  onBookSimilar: (reelTitle: string, eventType: string) => void;
}

export function EventReelsSection({ onBookSimilar }: EventReelsSectionProps) {
  const [activeReel, setActiveReel] = useState<EventReelItem | null>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [ambientMuted, setAmbientMuted] = useState(true);

  const openReel = (reel: EventReelItem) => {
    setActiveReel(reel);
    setFrameIndex(0);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!activeReel || !isPlaying) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % activeReel.frames.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [activeReel, isPlaying]);

  useEffect(() => {
    if (!activeReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveReel(null);
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      } else if (e.key === 'ArrowRight') {
        setFrameIndex((prev) => (prev + 1) % activeReel.frames.length);
      } else if (e.key === 'ArrowLeft') {
        setFrameIndex((prev) => (prev - 1 + activeReel.frames.length) % activeReel.frames.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReel]);

  const navigateReel = (dir: 1 | -1) => {
    if (!activeReel) return;
    const currentIdx = EVENT_REELS.findIndex((r) => r.id === activeReel.id);
    const nextIdx = (currentIdx + dir + EVENT_REELS.length) % EVENT_REELS.length;
    setActiveReel(EVENT_REELS[nextIdx]);
    setFrameIndex(0);
    setIsPlaying(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
            <Film className="h-3 w-3 text-accent" />
            Event Reels &amp; Motion Showcase
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
            Atmosphere in Motion
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">
          Tap any 4:5 production reel to launch the interactive highlight player with scene
          storyboarding and instant booking.
        </p>
      </div>

      {/* Horizontal swipe on small mobile, crisp 5-col grid on desktop */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-5">
        {EVENT_REELS.map((reel) => (
          <button
            key={reel.id}
            type="button"
            onClick={() => openReel(reel)}
            className="group relative aspect-[4/5] w-[72vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-xl border border-brand/15 bg-brand-deep text-left shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-luxury sm:w-full sm:max-w-none"
          >
            <img
              src={reel.frames[0]}
              alt={reel.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/25 to-brand-deep/30" />

            <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
              <span className="rounded-md bg-brand-deep/80 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-accent-light backdrop-blur-sm">
                {reel.category}
              </span>
              <span className="rounded-md border border-white/25 bg-black/40 px-2 py-0.5 text-[10px] font-medium text-white">
                {reel.duration}
              </span>
            </div>

            {/* Center Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent-light/60 bg-brand-deep/75 text-white shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand">
                <Play className="ml-0.5 h-5 w-5 fill-current text-accent-light" />
              </span>
            </div>

            <div className="absolute bottom-3 left-3 right-3">
              <h3 className="font-serif text-lg font-semibold leading-snug text-white">
                {reel.title}
              </h3>
              <p className="mt-1 flex items-center gap-1 text-[11px] text-white/80">
                <MapPin className="h-3 w-3 text-accent-light" />
                <span className="truncate">{reel.location}</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Interactive Motion Reel Modal Player */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-brand-deep/90 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setActiveReel(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-accent/35 bg-brand-dark text-white shadow-2xl md:grid md:grid-cols-12"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close reel player"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-brand-deep/80 text-white transition-colors hover:border-accent hover:bg-brand"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Left: 4:5 Animated Scene Player */}
              <div className="relative aspect-[4/5] max-h-[62vh] w-full overflow-hidden bg-black md:col-span-7 md:max-h-[82vh]">
                {/* Scene Progress Bars */}
                <div className="absolute left-3 right-14 top-3 z-10 flex gap-1.5">
                  {activeReel.frames.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFrameIndex(idx)}
                      aria-label={`Scene ${idx + 1}`}
                      className="h-1 flex-1 overflow-hidden rounded-full bg-white/30"
                    >
                      <span
                        className={`block h-full transition-all duration-500 ${
                          idx <= frameIndex ? 'w-full bg-accent-light' : 'w-0 bg-accent-light'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.img
                    key={`${activeReel.id}-${frameIndex}`}
                    src={activeReel.frames[frameIndex]}
                    alt={`${activeReel.title} scene ${frameIndex + 1}`}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{
                      opacity: 1,
                      scale: isPlaying ? 1.09 : 1.02,
                    }}
                    exit={{ opacity: 0.3 }}
                    transition={{ duration: 2.6, ease: 'easeOut' }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />

                {/* Bottom Player Controls */}
                <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-brand-deep/80 text-white hover:border-accent"
                      aria-label={isPlaying ? 'Pause highlight' : 'Play highlight'}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAmbientMuted((m) => !m)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-brand-deep/80 text-white hover:border-accent"
                      aria-label={ambientMuted ? 'Unmute ambiance info' : 'Mute'}
                    >
                      {ambientMuted ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Volume2 className="h-4 w-4 text-accent-light" />
                      )}
                    </button>
                    <span className="text-[11px] font-medium text-white/85">
                      Scene {frameIndex + 1} / {activeReel.frames.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => navigateReel(-1)}
                      aria-label="Previous reel"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-brand-deep/80 text-white hover:border-accent"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateReel(1)}
                      aria-label="Next reel"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-brand-deep/80 text-white hover:border-accent"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Details & CTA */}
              <div className="flex flex-col justify-between p-5 sm:p-7 md:col-span-5">
                <div>
                  <span className="inline-block rounded-md border border-accent/45 bg-brand/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-accent-light">
                    {activeReel.category}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-white sm:text-3xl">
                    {activeReel.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs text-accent-light">
                    <MapPin className="h-3.5 w-3.5" />
                    {activeReel.location}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    {activeReel.caption}
                  </p>

                  <div className="mt-5 rounded-lg border border-white/10 bg-brand-deep/60 p-3 text-xs text-white/75">
                    Tip: Use <span className="font-semibold text-white">Space</span> to pause/play
                    and <span className="font-semibold text-white">Arrow keys</span> to step through
                    scenes.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const target = activeReel;
                    setActiveReel(null);
                    onBookSimilar(target.title, target.eventValue);
                  }}
                  className="btn-luxury mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent/60 bg-accent px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-brand-deep transition-all hover:bg-accent-light"
                >
                  <span>Book Similar Production</span>
                  <ArrowRight className="btn-arrow h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
