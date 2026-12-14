import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CELEBRATIONS_GRID } from '../data/siteData';

interface CelebrationsGridProps {
  onSelectCelebration: (eventType: string) => void;
}

export function CelebrationsGrid({ onSelectCelebration }: CelebrationsGridProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-10 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
            Signature Celebrations
          </span>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
            Every Sacred &amp; Joyful Occasion
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          Curated decor architecture, traditional hospitality, and modern production tailored to
          Davangere&apos;s grandest convention halls and intimate home courtyards.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CELEBRATIONS_GRID.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className="group flex flex-col overflow-hidden rounded-xl border border-brand/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:shadow-luxury"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-tint">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-light backdrop-blur-sm">
                {item.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
              <div>
                <h3 className="font-serif text-xl font-semibold text-ink sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectCelebration(item.eventValue)}
                className="btn-luxury mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-brand hover:text-accent"
              >
                <span>Enquire Now</span>
                <ArrowRight className="btn-arrow h-3.5 w-3.5 text-accent" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
