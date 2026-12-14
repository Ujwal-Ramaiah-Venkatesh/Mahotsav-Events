import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, Sparkles, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  EVENT_TYPE_OPTIONS,
  GUEST_SCALE_OPTIONS,
  TIMELINE_OPTIONS,
} from '../data/siteData';

export interface BookingPreset {
  eventType?: string;
  guestScale?: string;
  timeline?: string;
  referenceNote?: string;
}

interface BookingModalProps {
  isOpen: boolean;
  preset: BookingPreset | null;
  onClose: () => void;
}

export function BookingModal({ isOpen, preset, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPE_OPTIONS[0]);
  const [guestScale, setGuestScale] = useState(GUEST_SCALE_OPTIONS[1]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (preset?.eventType) {
      const matched = EVENT_TYPE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preset.eventType!.toLowerCase().split(' ')[0])
      );
      setEventType(matched ?? preset.eventType);
    }
    if (preset?.guestScale) setGuestScale(preset.guestScale);
    if (preset?.timeline) setTimeline(preset.timeline);
    if (preset?.referenceNote) {
      setNotes(`Interested in: ${preset.referenceNote}`);
    } else {
      setNotes('');
    }
  }, [isOpen, preset]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      'Namaste Mahotsav Events Davangere!',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Celebration: ${eventType}`,
      `Guest Scale: ${guestScale}`,
      `Timeline: ${timeline}`,
    ];
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);

    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-brand-deep/85 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-xl border border-accent/40 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-brand px-5 py-4 text-white">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-accent-light">
                  <Sparkles className="h-3 w-3" />
                  Davangere Studio Concierge
                </span>
                <h3 className="font-serif text-2xl font-semibold">Book Your Consultation</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-brand-deep text-white hover:border-accent"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-name"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-event"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Celebration / Service
                </label>
                <select
                  id="modal-event"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  {EVENT_TYPE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                  {!EVENT_TYPE_OPTIONS.includes(eventType) && (
                    <option value={eventType}>{eventType}</option>
                  )}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-guests"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Guest Scale
                  </label>
                  <select
                    id="modal-guests"
                    value={guestScale}
                    onChange={(e) => setGuestScale(e.target.value)}
                    className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  >
                    {GUEST_SCALE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-timeline"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                  >
                    Timeline
                  </label>
                  <select
                    id="modal-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:outline-none"
                  >
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="modal-notes"
                  className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"
                >
                  Venue / Setup Preferences
                </label>
                <textarea
                  id="modal-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share venue name, preferred setup, or catering notes..."
                  className="w-full rounded-lg border border-brand/15 bg-canvas px-3.5 py-2 text-sm text-ink focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="btn-luxury inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent/55 bg-brand px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-brand-dark"
              >
                <Send className="h-4 w-4 text-accent-light" />
                <span>Continue on WhatsApp</span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
