import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Check, Download, Eye, X } from 'lucide-react';
import { BROCHURES, BrochureItem, BUSINESS_INFO } from '../data/siteData';

export function BrochuresSection() {
  const [previewBrochure, setPreviewBrochure] = useState<BrochureItem | null>(null);
  const [pageIdx, setPageIdx] = useState(0);

  const handleDownloadPdf = async (item: BrochureItem) => {
    const { downloadBrochurePdf } = await import('../utils/brochurePdf');
    downloadBrochurePdf(item);
  };

  const openPreview = (item: BrochureItem) => {
    setPreviewBrochure(item);
    setPageIdx(0);
  };

  return (
    <section id="brochures" className="bg-canvas-warm py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-8 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              <BookOpen className="h-3 w-3 text-accent" />
              Brochures &amp; Lookbooks
            </span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
              Downloadable Planning Guides
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Preview curated moodboards, catering formats, and venue timelines or download instant
            PDF dossiers to share with family.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BROCHURES.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-xl border border-brand/12 bg-white shadow-card transition-all hover:-translate-y-1 hover:border-accent/55 hover:shadow-luxury"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-deep">
                <img
                  src={item.coverImage}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-md bg-brand-deep/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-white/90">
                  {item.pageCount}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="font-serif text-xl font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.description}</p>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openPreview(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-brand/20 bg-canvas px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand transition-colors hover:border-accent hover:bg-brand-tint"
                  >
                    <Eye className="h-3.5 w-3.5 text-accent" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDownloadPdf(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-accent/55 bg-brand px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-dark"
                  >
                    <Download className="h-3.5 w-3.5 text-accent-light" />
                    <span>PDF</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Multi-Page Interactive Lookbook Preview Modal */}
      <AnimatePresence>
        {previewBrochure && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewBrochure(null)}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-brand-deep/85 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-accent/40 bg-white shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-brand/10 bg-brand px-5 py-4 text-white">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-light">
                    {previewBrochure.category} Lookbook &bull; {previewBrochure.pageCount}
                  </span>
                  <h3 className="font-serif text-xl font-semibold sm:text-2xl">
                    {previewBrochure.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewBrochure(null)}
                  aria-label="Close lookbook preview"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-brand-deep text-white hover:border-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Page Switcher Tabs */}
              <div className="flex gap-2 border-b border-brand/10 bg-canvas-warm px-5 py-2.5">
                <button
                  type="button"
                  onClick={() => setPageIdx(0)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    pageIdx === 0
                      ? 'bg-brand text-white'
                      : 'bg-white text-muted hover:text-brand'
                  }`}
                >
                  Cover Overview
                </button>
                {previewBrochure.pages.map((pg, i) => (
                  <button
                    key={pg.heading}
                    type="button"
                    onClick={() => setPageIdx(i + 1)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                      pageIdx === i + 1
                        ? 'bg-brand text-white'
                        : 'bg-white text-muted hover:text-brand'
                    }`}
                  >
                    Page {i + 2}
                  </button>
                ))}
              </div>

              {/* Modal Body */}
              <div className="overflow-y-auto p-5 sm:p-6">
                {pageIdx === 0 ? (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                    <div className="aspect-[4/3] overflow-hidden rounded-xl sm:col-span-5 sm:aspect-auto">
                      <img
                        src={previewBrochure.coverImage}
                        alt={previewBrochure.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7">
                      <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                        {previewBrochure.subtitle}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {previewBrochure.description}
                      </p>
                      <div className="mt-4 space-y-2">
                        {previewBrochure.highlights.map((hl) => (
                          <div
                            key={hl}
                            className="flex items-center gap-2 rounded-lg border border-brand/10 bg-canvas px-3 py-2 text-xs font-semibold text-ink"
                          >
                            <Check className="h-4 w-4 text-accent" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 text-xs text-muted">
                        {BUSINESS_INFO.legalName} &bull; {BUSINESS_INFO.phoneDisplay}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-serif text-2xl font-semibold text-ink">
                      {previewBrochure.pages[pageIdx - 1].heading}
                    </h4>
                    <p className="mt-2 text-sm text-muted">
                      {previewBrochure.pages[pageIdx - 1].summary}
                    </p>
                    <div className="mt-4 space-y-3">
                      {previewBrochure.pages[pageIdx - 1].bullets.map((b) => (
                        <div
                          key={b.title}
                          className="rounded-xl border border-brand/10 bg-canvas p-4"
                        >
                          <p className="text-sm font-bold text-brand">{b.title}</p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">{b.detail}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand/10 bg-canvas px-5 py-3.5">
                <span className="text-xs text-muted">
                  Ready to save or share on WhatsApp with family
                </span>
                <button
                  type="button"
                  onClick={() => void handleDownloadPdf(previewBrochure)}
                  className="inline-flex items-center gap-2 rounded-lg border border-accent/55 bg-brand px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-brand-dark"
                >
                  <Download className="h-4 w-4 text-accent-light" />
                  <span>Download Full PDF</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
