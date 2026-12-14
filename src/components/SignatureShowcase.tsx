import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Images, MapPin } from 'lucide-react';
import { SIGNATURE_SHOWCASE } from '../data/siteData';
import { scrollToSection } from '../utils/scroll';

interface SignatureShowcaseProps {
  onBookSetup: (setupTitle: string, eventType: string) => void;
}

export function SignatureShowcase({ onBookSetup }: SignatureShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const spotlightCardRef = useRef<HTMLDivElement>(null);
  const current = SIGNATURE_SHOWCASE[activeIndex];

  const handleSelectThumbnail = (index: number) => {
    setActiveIndex(index);
    const el = spotlightCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const headerOffset = window.innerWidth >= 768 ? 76 : 64;
    if (rect.top < headerOffset || rect.top > window.innerHeight * 0.65) {
      const top = rect.top + window.scrollY - headerOffset - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-canvas-warm py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md border border-accent/40 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              Signature Spotlight
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
              Five Flagship Stage &amp; Mandap Productions
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Select any flagship installation below to inspect its architectural details or reserve
            a customized version for your venue.
          </p>
        </div>

        {/* Main Spotlight Card */}
        <div
          ref={spotlightCardRef}
          className="overflow-hidden rounded-xl border border-brand/12 bg-white shadow-luxury"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* 16:9 Stage Preview */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-deep lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <img
                src={current.image}
                alt={current.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-all duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-deep/85 px-3 py-1 text-[11px] font-semibold text-accent-light backdrop-blur-sm">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {current.location}
                </span>
                <span className="rounded-md border border-accent/45 bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                  0{activeIndex + 1} / 0{SIGNATURE_SHOWCASE.length}
                </span>
              </div>
            </div>

            {/* Setup Details */}
            <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-5">
              <div>
                <span className="inline-block rounded-md bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                  {current.category}
                </span>

                <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-ink sm:text-3xl">
                  {current.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">{current.summary}</p>

                <div className="mt-5 space-y-2">
                  {current.highlights.map((chip) => (
                    <div
                      key={chip}
                      className="flex items-center gap-2 rounded-lg border border-brand/10 bg-canvas px-3 py-2 text-xs font-semibold text-ink"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                      <span>{chip}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onBookSetup(current.title, current.eventValue)}
                  className="btn-luxury inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-accent/55 bg-brand px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-brand-dark"
                >
                  <span>Book This Exact Setup</span>
                  <ArrowRight className="btn-arrow h-4 w-4 text-accent-light" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('gallery')}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand/20 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-brand transition-colors hover:border-accent hover:bg-brand-tint/50"
                >
                  <Images className="h-4 w-4 text-accent" />
                  <span>Full Gallery</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Clickable Thumbnails */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {SIGNATURE_SHOWCASE.map((setup, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={setup.id}
                type="button"
                onClick={() => handleSelectThumbnail(idx)}
                className={`group overflow-hidden rounded-xl border text-left transition-all ${
                  active
                    ? 'border-accent bg-white shadow-card ring-1 ring-accent/50'
                    : 'border-brand/10 bg-white/80 opacity-80 hover:opacity-100 hover:border-accent/45'
                }`}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={setup.image}
                    alt={setup.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-2.5">
                  <p className="truncate text-[11px] font-semibold text-ink">{setup.title}</p>
                  <p className="truncate text-[10px] text-muted">{setup.category}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
