import { useState } from 'react';
import { ArrowRight, Calendar, Sparkles, Users } from 'lucide-react';
import {
  EVENT_TYPE_OPTIONS,
  GUEST_SCALE_OPTIONS,
  TIMELINE_OPTIONS,
} from '../data/siteData';

interface ExperienceFinderProps {
  onLaunchBooking: (preset: {
    eventType: string;
    guestScale: string;
    timeline: string;
  }) => void;
}

export function ExperienceFinder({ onLaunchBooking }: ExperienceFinderProps) {
  const [eventType, setEventType] = useState(EVENT_TYPE_OPTIONS[0]);
  const [guestScale, setGuestScale] = useState(GUEST_SCALE_OPTIONS[1]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);

  return (
    <section
      aria-label="Quick Event Quote Builder"
      className="relative z-20 bg-canvas pt-6 sm:pt-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-brand/15 bg-white p-4 shadow-card sm:p-6">
          <div className="grid grid-cols-1 items-end gap-3.5 md:grid-cols-12 lg:gap-4">
            <div className="md:col-span-4">
              <label
                htmlFor="finder-occasion"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand"
              >
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>Select Celebration</span>
              </label>
              <select
                id="finder-occasion"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3 py-2.5 text-xs font-semibold text-ink outline-none transition-colors focus:border-accent focus:bg-white sm:text-sm"
              >
                {EVENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="finder-guests"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand"
              >
                <Users className="h-3.5 w-3.5 text-accent" />
                <span>Guest Scale</span>
              </label>
              <select
                id="finder-guests"
                value={guestScale}
                onChange={(e) => setGuestScale(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3 py-2.5 text-xs font-semibold text-ink outline-none transition-colors focus:border-accent focus:bg-white sm:text-sm"
              >
                {GUEST_SCALE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="finder-timeline"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand"
              >
                <Calendar className="h-3.5 w-3.5 text-accent" />
                <span>Timeline</span>
              </label>
              <select
                id="finder-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3 py-2.5 text-xs font-semibold text-ink outline-none transition-colors focus:border-accent focus:bg-white sm:text-sm"
              >
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => onLaunchBooking({ eventType, guestScale, timeline })}
                className="btn-luxury inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-accent/55 bg-brand px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-all hover:bg-brand-dark sm:h-[42px]"
              >
                <span>Get Quote</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5 text-accent-light" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
