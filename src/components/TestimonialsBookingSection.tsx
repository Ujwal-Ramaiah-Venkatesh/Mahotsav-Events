import { FormEvent, useState } from 'react';
import { Clock, Instagram, MapPin, MessageCircle, Phone, Send, Star } from 'lucide-react';
import { BUSINESS_INFO, EVENT_TYPE_OPTIONS, TESTIMONIALS } from '../data/siteData';

export function TestimonialsBookingSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPE_OPTIONS[0]);
  const [eventDate, setEventDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Namaste Mahotsav Events Davangere!',
      `Name: ${name.trim() || 'Guest'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Event Type: ${eventType}`,
      `Tentative Date: ${eventDate || 'Flexible / Upcoming'}`,
      'Please share availability and a bespoke consultation quote.',
    ];
    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
      {/* Testimonials Wrapper with id="reviews" */}
      <div id="reviews" className="mb-10 sm:mb-14">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              Family Stories
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
              Trusted Across Davangere Celebrations
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-accent/35 bg-white px-3.5 py-2 text-xs font-semibold text-brand shadow-sm">
            <Star className="h-4 w-4 fill-accent-gold text-accent-gold" />
            <span>{BUSINESS_INFO.rating} Rated Local Studio</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((rev) => (
            <blockquote
              key={rev.id}
              className="flex flex-col justify-between rounded-xl border border-brand/10 bg-white p-5 shadow-card sm:p-6"
            >
              <div>
                <div className="flex gap-1">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent-gold text-accent-gold" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/90">&ldquo;{rev.quote}&rdquo;</p>
              </div>
              <footer className="mt-5 border-t border-brand/10 pt-3">
                <p className="font-serif text-lg font-semibold text-brand">{rev.name}</p>
                <p className="text-xs text-muted">
                  {rev.event} &bull; {rev.venue}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      {/* Direct #contact Hub: Studio Info + 4-Field Instant WhatsApp Consultation Card */}
      <div
        id="contact"
        className="overflow-hidden rounded-xl border border-accent/35 bg-brand text-white shadow-luxury"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Studio Info Column */}
          <div className="flex flex-col justify-between bg-brand-deep p-5 sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-md border border-accent/45 bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-light">
                Visit &amp; Connect
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
                Plan With Us in Davangere
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Walk into our Siddaveerappa Layout studio or send your event date for an immediate
                WhatsApp consultation.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-white">Studio Address</p>
                    <p className="text-xs leading-relaxed text-white/75">{BUSINESS_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-white">Phone &amp; WhatsApp</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-xs font-medium text-accent-light hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-white">Working Hours</p>
                    <p className="text-xs text-white/75">{BUSINESS_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-white">Instagram Portfolio</p>
                    <a
                      href={BUSINESS_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-accent-light hover:underline"
                    >
                      {BUSINESS_INFO.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 pt-4 border-t border-white/10">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-white/20"
              >
                <Phone className="h-3.5 w-3.5 text-accent-light" />
                <span>Call Now</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-accent/60 bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-deep hover:bg-accent-light"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* 4-Field Instant WhatsApp Consultation Form */}
          <div className="bg-white p-5 text-ink sm:p-8 lg:col-span-7">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              4-Field Instant Enquiry
            </span>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl">
              Reserve Your Date Consultation
            </h3>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Your details open directly in WhatsApp with our event planner — zero waiting.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rajesh / Kavya"
                  className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-event"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Event Type
                </label>
                <select
                  id="contact-event"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  {EVENT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-date"
                  className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Tentative Date
                </label>
                <input
                  id="contact-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  className="btn-luxury inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent/55 bg-brand px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all hover:bg-brand-dark"
                >
                  <Send className="h-4 w-4 text-accent-light" />
                  <span>Send Instant WhatsApp Consultation</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
