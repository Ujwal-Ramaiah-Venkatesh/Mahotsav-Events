import { motion } from 'framer-motion';
import { ABOUT_METRICS, BUSINESS_INFO, PROCESS_STEPS } from '../data/siteData';

export function AboutProcessSection() {
  return (
    <section className="bg-brand py-12 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-md border border-accent/45 bg-brand-deep px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-light">
              Our Davangere Studio
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Where Tradition Meets{' '}
              <span className="italic text-accent-light">Architectural Precision</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
              Based at {BUSINESS_INFO.shortAddress}, {BUSINESS_INFO.legalName} brings together
              temple-carved mandap craftsmanship, custom reception stages, authentic banana-leaf
              catering, and high-impact Sangeet production under one accountable roof.
            </p>
            <p className="mt-3 font-serif text-lg italic text-accent-light">
              &ldquo;{BUSINESS_INFO.tagline}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:col-span-6">
            {ABOUT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/12 bg-brand-deep/75 p-4 sm:p-5"
              >
                <p className="font-serif text-2xl font-bold text-accent-light sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.15em] text-white">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-white/70">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Process Timeline */}
        <div className="mt-10 border-t border-white/12 pt-8 sm:mt-12 sm:pt-10">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-serif text-2xl font-semibold text-white sm:text-3xl">
              From First Call to Flawless Celebration
            </h3>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-accent-light sm:inline">
              4-Stage Workflow
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-xl border border-white/12 bg-brand-dark/80 p-5"
              >
                <span className="inline-block rounded-md border border-accent/45 bg-brand-deep px-2.5 py-1 text-xs font-bold tracking-[0.16em] text-accent-light">
                  STEP {item.step}
                </span>
                <h4 className="mt-3 font-serif text-xl font-semibold text-white">{item.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
