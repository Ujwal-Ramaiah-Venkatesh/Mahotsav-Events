import { useState } from 'react';
import { Check, Clock, Users } from 'lucide-react';
import { EXPERIENCE_CATALOG } from '../data/siteData';

export function ExperienceCatalog() {
  const [selectedId, setSelectedId] = useState(EXPERIENCE_CATALOG[0].id);
  const selected =
    EXPERIENCE_CATALOG.find((item) => item.id === selectedId) ?? EXPERIENCE_CATALOG[0];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-6 sm:mb-10">
        <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
          Curated Experience Catalog
        </span>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
          Crafted Disciplines Under One Studio
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive List */}
        <div className="space-y-3 lg:col-span-7">
          {EXPERIENCE_CATALOG.map((item) => {
            const isActive = item.id === selectedId;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-all ${
                  isActive
                    ? 'border-accent bg-white shadow-card'
                    : 'border-brand/10 bg-white/75 hover:border-accent/40 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className="w-full p-4 text-left sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                      {item.subtitle}
                    </span>
                    <div className="flex items-center gap-3 text-[11px] font-medium text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-accent" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-accent" />
                        {item.scale}
                      </span>
                    </div>
                  </div>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-ink sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {item.description}
                  </p>

                  {isActive && (
                    <div className="mt-4 space-y-3 border-t border-brand/10 pt-3">
                      {/* Mobile Inline Preview */}
                      <div className="aspect-[16/9] w-full overflow-hidden rounded-lg lg:hidden">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {item.deliverables.map((del) => (
                          <div
                            key={del}
                            className="flex items-center gap-2 text-xs font-medium text-ink"
                          >
                            <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Desktop Paired Photography */}
        <div className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block">
          <div className="overflow-hidden rounded-xl border border-brand/12 bg-white shadow-luxury">
            <div className="aspect-[4/3] w-full overflow-hidden bg-brand-tint">
              <img
                src={selected.image}
                alt={selected.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-all duration-500"
              />
            </div>
            <div className="p-6">
              <span className="rounded-md bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                {selected.subtitle}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">{selected.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{selected.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
