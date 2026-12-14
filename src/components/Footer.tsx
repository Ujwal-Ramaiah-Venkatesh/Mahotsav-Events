import { Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { scrollToSection } from '../utils/scroll';

export function Footer() {
  return (
    <footer className="bg-brand-deep pb-24 pt-12 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/10 pb-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-emblem.webp"
                alt="Mahotsav Events Emblem"
                loading="lazy"
                decoding="async"
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-serif text-2xl font-semibold text-white">
                  {BUSINESS_INFO.legalName}
                </h3>
                <p className="font-serif text-sm italic text-accent-light">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-white/75 sm:text-sm">
              Bespoke wedding mandaps, custom theme stages, authentic banana-leaf catering, and
              grand celebration production serving families across Davangere and central Karnataka.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-accent-light">
              Quick Navigation
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Core Services' },
                { id: 'packages', label: 'Packages' },
                { id: 'gallery', label: 'Real Moments Gallery' },
                { id: 'brochures', label: 'Brochures & Lookbooks' },
                { id: 'contact', label: 'Contact Studio' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    className="transition-colors hover:text-accent-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-accent-light">
              Davangere Studio
            </h4>
            <div className="mt-3 space-y-3 text-xs leading-relaxed text-white/80 sm:text-sm">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent-light" />
                <a href={BUSINESS_INFO.phoneHref} className="hover:text-accent-light">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="h-4 w-4 shrink-0 text-accent-light" />
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-light"
                >
                  {BUSINESS_INFO.instagramHandle}
                </a>
              </p>
              <p className="text-xs text-white/60">Hours: {BUSINESS_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-xs text-white/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.legalName}, {BUSINESS_INFO.city}. All
            rights reserved.
          </p>
          <p>Crafted for Luxury Weddings &amp; Celebrations</p>
        </div>
      </div>
    </footer>
  );
}
