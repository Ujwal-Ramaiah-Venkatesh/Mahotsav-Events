import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { CORE_SERVICES } from '../data/siteData';

interface ServicesSectionProps {
  onSelectService: (eventType: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-canvas-warm py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-8 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md border border-accent/40 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              Core Services
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
              Complete Event &amp; Hospitality Craft
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Every discipline managed in-house across Davangere — from fresh floral mandaps and
            catering to special entries and sound.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CORE_SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-brand/12 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/55 hover:shadow-luxury"
            >
              {/* Crisp 16:9 Landscape Photography */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-tint">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light backdrop-blur-sm">
                  {service.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink">{service.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                    {service.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-brand/10 pt-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs font-medium text-ink">
                        <Check className="h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.eventValue)}
                  className="btn-luxury mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent/55 bg-brand px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all hover:bg-brand-dark"
                >
                  <span>Book This Service</span>
                  <ArrowRight className="btn-arrow h-3.5 w-3.5 text-accent-light" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
