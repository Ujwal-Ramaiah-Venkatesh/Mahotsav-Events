import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles, Star, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { scrollToSection } from '../utils/scroll';

interface HeroProps {
  onOpenBooking: (preset?: { eventType?: string }) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="home"
      className="hero-viewport relative flex w-full flex-col justify-center overflow-hidden bg-brand-deep md:justify-between"
    >
      {/* Art-Directed Dual-View Photography: Desktop 16:9 + Mobile 9:16 */}
      <picture className="absolute inset-0 block h-full w-full">
        <source media="(min-width: 768px)" srcSet="/images/hero-desktop.webp" />
        <img
          src="/images/hero-mobile.webp"
          alt="Mahotsav Events grand floral mandap and celebration decor in Davangere"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center brightness-[1.08] md:brightness-[1.06]"
        />
      </picture>

      {/* Balanced Luminous Vertical & Radial Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-brand-deep/35 via-brand-deep/45 to-brand-deep/75 md:from-brand-deep/55 md:via-brand-deep/35 md:to-brand-deep/80"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,9,27,0.56)_0%,rgba(20,9,27,0.22)_58%,rgba(20,9,27,0.55)_100%)]"
      />

      {/* Top Balance Spacer on md+ */}
      <div className="relative z-10 hidden md:block md:h-6" />

      {/* Centered Editorial Headline & CTAs */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 py-4 text-center sm:px-8 md:py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-3xl"
        >
          <div className="inline-flex items-center gap-1.5 rounded-md border border-accent/55 bg-brand-deep/70 px-3 py-1 backdrop-blur-sm">
            <Sparkles className="h-3 w-3 shrink-0 text-accent-light sm:h-3.5 sm:w-3.5" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-light sm:hidden">
              Davangere &bull; Karnataka
            </span>
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-light sm:inline">
              Mandaps &bull; Flower Decor &bull; Catering &bull; Special Entries
            </span>
          </div>

          <h1 className="mt-3.5 font-serif text-[34px] font-semibold leading-[1.1] tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)] sm:mt-4 sm:text-5xl md:text-6xl lg:text-7xl">
            Crafting Timeless{' '}
            <span className="italic font-medium text-accent-light">Royal</span>{' '}
            <span className="block italic font-medium text-accent-light sm:mt-0.5">
              Celebrations
            </span>
          </h1>

          {/* Mobile 1-Line Specialty + Tagline */}
          <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/95 drop-shadow md:hidden">
            Weddings &bull; Decor &bull; Catering &bull; DJ &amp; Effects
          </p>
          <p className="mt-1.5 font-serif text-base italic tracking-wide text-accent-light drop-shadow md:hidden">
            {BUSINESS_INFO.tagline}
          </p>

          {/* Desktop Editorial Subtitle */}
          <p className="mx-auto mt-3.5 hidden max-w-2xl text-sm leading-relaxed text-white/90 drop-shadow md:block md:text-base">
            Bespoke flower decoration, carved temple mandaps, traditional banana-leaf catering,
            mehandi, DJ, light music, and special entry effects crafted seamlessly across Davangere.
          </p>

          {/* 2 Primary Architectural CTAs */}
          <div className="mx-auto mt-5 flex w-full max-w-[280px] flex-col gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-3">
            <a
              href="#packages"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('packages');
              }}
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-accent-light/60 bg-accent px-5 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-deep shadow-lg transition-all hover:bg-accent-light sm:px-7 sm:py-3.5 sm:text-xs"
            >
              <span>View Packages</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4" />
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="group inline-flex items-center justify-center gap-2 rounded-lg border border-accent/55 bg-brand-deep/70 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all hover:border-accent-light hover:bg-brand sm:px-7 sm:py-3.5 sm:text-xs"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-3.5 w-3.5 text-accent-light transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Trust Bar in flow — strictly hidden md:flex */}
      <div className="relative z-10 hidden pb-7 md:flex md:justify-center">
        <div className="inline-flex items-center gap-5 rounded-lg border border-accent/35 bg-brand-deep/75 px-6 py-2.5 text-xs font-medium text-white/90 shadow-lg backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            <span>{BUSINESS_INFO.rating} Davangere Profile</span>
          </div>
          <div className="h-3.5 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <Users className="h-3.5 w-3.5 text-accent-light" />
            <span>{BUSINESS_INFO.capacity}</span>
          </div>
          <div className="h-3.5 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-accent-light" />
            <span>Davangere &amp; Karnataka</span>
          </div>
        </div>
      </div>
    </section>
  );
}
