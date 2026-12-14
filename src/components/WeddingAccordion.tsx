import { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { CEREMONY_RITUALS } from '../data/siteData';

export function WeddingAccordion() {
  const [openId, setOpenId] = useState(CEREMONY_RITUALS[0].id);
  const current = CEREMONY_RITUALS.find((r) => r.id === openId) ?? CEREMONY_RITUALS[0];

  return (
    <section className="bg-canvas-warm py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 sm:mb-10">
          <span className="inline-block rounded-md border border-accent/40 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
            Ceremony Walkthrough
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
            Every Ritual Thoughtfully Styled
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Desktop Sticky Photo */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-xl border border-brand/12 bg-white shadow-luxury">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={current.image}
                  alt={current.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {current.timing}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">{current.title}</h3>
              </div>
            </div>
          </div>

          {/* Accordion Stack */}
          <div className="space-y-3 lg:col-span-7">
            {CEREMONY_RITUALS.map((ritual) => {
              const isOpen = ritual.id === openId;
              return (
                <div
                  key={ritual.id}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    isOpen ? 'border-accent bg-white shadow-card' : 'border-brand/10 bg-white/85'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(ritual.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                        {ritual.timing}
                      </span>
                      <h3 className="mt-0.5 font-serif text-xl font-semibold text-ink sm:text-2xl">
                        {ritual.title}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-brand/10 px-4 pb-5 pt-3 sm:px-5">
                      <div className="mb-3 aspect-[16/9] w-full overflow-hidden rounded-lg lg:hidden">
                        <img
                          src={ritual.image}
                          alt={ritual.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <p className="text-sm leading-relaxed text-muted">{ritual.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {ritual.decorFocus.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 rounded-md border border-brand/10 bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
                          >
                            <Sparkles className="h-3 w-3 text-accent" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
