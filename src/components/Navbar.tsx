import { useEffect, useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { scrollToSection } from '../utils/scroll';

export type NavSectionId = 'home' | 'services' | 'gallery' | 'brochures' | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onOpenBooking: (preset?: { eventType?: string }) => void;
}

const NAV_LINKS: { id: NavSectionId; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'brochures', label: 'Brochures', href: '#brochures' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ activeSection, onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, Math.max(0, (y / total) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-brand/10 bg-canvas/95 shadow-sm backdrop-blur-md'
          : 'border-b border-brand/5 bg-canvas/90 backdrop-blur-sm'
      }`}
    >
      {/* Top 3px Scroll Progress Track */}
      <div className="h-[3px] w-full bg-brand-tint">
        <div
          className="h-full bg-gradient-to-r from-brand via-accent to-accent-light transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Inner Bar: 61px mobile + 3px = 64px | 73px md+ + 3px = 76px */}
      <div className="mx-auto flex h-[61px] max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 md:h-[73px]">
        {/* Left: Blended Emblem + Brand */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="group flex min-w-0 items-center gap-2.5 text-left focus:outline-none"
          aria-label="Scroll to top"
        >
          <img
            src="/images/logo-emblem.webp"
            alt={`${BUSINESS_INFO.brandName} Emblem`}
            decoding="async"
            className="h-10 w-10 shrink-0 rounded-full object-cover shadow-sm transition-transform duration-300 group-hover:scale-105 md:h-11 md:w-11"
          />
          <div className="min-w-0">
            <span className="block truncate font-serif text-base font-semibold tracking-tight text-brand-deep sm:text-lg">
              {BUSINESS_INFO.brandName}
            </span>
            <span className="block truncate text-[10px] font-medium uppercase tracking-[0.16em] text-muted sm:text-[11px]">
              <span className="sm:hidden">Davangere &bull; Events</span>
              <span className="hidden sm:inline">
                Davangere &bull; {BUSINESS_INFO.tagline}
              </span>
            </span>
          </div>
        </button>

        {/* Center (md+): Exact 5 Primary Links */}
        <nav className="hidden items-center gap-1 md:flex lg:gap-2" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            if (item.id === 'home') {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection('home')}
                  className={`relative rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors lg:px-3.5 ${
                    isActive
                      ? 'bg-brand-tint text-brand'
                      : 'text-ink/75 hover:bg-canvas-warm hover:text-brand'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-accent" />
                  )}
                </button>
              );
            }
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-colors lg:px-3.5 ${
                  isActive
                    ? 'bg-brand-tint text-brand'
                    : 'text-ink/75 hover:bg-canvas-warm hover:text-brand'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-1 left-3 right-3 h-[2px] rounded-full bg-accent" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Call (lg+) + Booking CTA */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="hidden items-center gap-1.5 rounded-lg border border-brand/25 bg-white px-3 py-2 text-xs font-semibold text-brand transition-all hover:border-accent hover:bg-brand-tint lg:inline-flex"
          >
            <Phone className="h-3.5 w-3.5 text-accent" />
            <span>Call</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="group inline-flex items-center gap-1.5 rounded-lg border border-accent/50 bg-brand px-3 py-2 text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-brand-dark hover:shadow-md sm:px-4"
          >
            <span className="md:hidden">Book Now</span>
            <span className="hidden md:inline lg:hidden">Book</span>
            <span className="hidden lg:inline">Book Consultation</span>
            <ArrowRight className="h-3.5 w-3.5 text-accent-light transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
