import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, MapPin, Plus, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/siteData';

const CATEGORIES = [
  'All',
  'Weddings & Mandaps',
  'Theme Stages',
  'Catering',
  'Haldi & Mehendi',
  'Special Entry & DJ',
] as const;

type GalleryFilter = (typeof CATEGORIES)[number];

export function RealMomentsGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryFilter>('All');
  const [visibleCount, setVisibleCount] = useState(8);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: GALLERY_PHOTOS.length };
    for (const cat of CATEGORIES) {
      if (cat !== 'All') {
        map[cat] = GALLERY_PHOTOS.filter((p) => p.category === cat).length;
      }
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleCategoryChange = (cat: GalleryFilter) => {
    setActiveCategory(cat);
    setVisibleCount(8);
  };

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filtered.findIndex((p) => p.id === lightboxPhoto.id);
        setLightboxPhoto(filtered[(idx + 1) % filtered.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = filtered.findIndex((p) => p.id === lightboxPhoto.id);
        setLightboxPhoto(filtered[(idx - 1 + filtered.length) % filtered.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPhoto, filtered]);

  const stepLightbox = (dir: 1 | -1) => {
    if (!lightboxPhoto) return;
    const idx = filtered.findIndex((p) => p.id === lightboxPhoto.id);
    setLightboxPhoto(filtered[(idx + dir + filtered.length) % filtered.length]);
  };

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-4 flex flex-col justify-between gap-3 sm:mb-6 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-md border border-accent/40 bg-brand-tint px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
            Real Moments Portfolio
          </span>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
            Curated Davangere Celebrations
          </h2>
        </div>
        <p className="max-w-md text-sm text-muted">
          Filter across our real mandap builds, lotus reception stages, banana-leaf feasts, and
          evening Sangeet productions.
        </p>
      </div>

      {/* Category Filter Strip: Single-row horizontal swipeable on mobile, wraps cleanly on sm+ */}
      <div className="no-scrollbar -mx-4 mb-5 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-7 sm:flex-wrap sm:overflow-visible sm:px-0">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-all ${
                active
                  ? 'border-accent bg-brand text-white shadow-sm'
                  : 'border-brand/15 bg-white text-muted hover:border-accent/50 hover:text-brand'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  active ? 'bg-white/20 text-accent-light' : 'bg-brand-tint text-brand'
                }`}
              >
                {counts[cat]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visibleItems.map((photo) => (
          <button
            key={photo.id}
            type="button"
            onClick={() => setLightboxPhoto(photo)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-brand/10 bg-brand-tint text-left shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:shadow-luxury"
          >
            <img
              src={photo.image}
              alt={photo.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/15 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />

            <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-md border border-white/25 bg-brand-deep/65 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>

            <div className="absolute bottom-2.5 left-2.5 right-2.5">
              <span className="inline-block rounded bg-brand-deep/75 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-accent-light">
                {photo.category}
              </span>
              <p className="mt-1 truncate font-serif text-sm font-semibold text-white sm:text-base">
                {photo.title}
              </p>
            </div>
          </button>
        ))}
      </div>

      {hasMore && (
        <div className="mt-6 flex justify-center sm:mt-8">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 8)}
            className="inline-flex items-center gap-2 rounded-lg border border-accent/55 bg-white px-6 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-brand shadow-sm transition-colors hover:bg-brand hover:text-white"
          >
            <Plus className="h-4 w-4 text-accent" />
            <span>Load More Moments ({filtered.length - visibleCount} remaining)</span>
          </button>
        </div>
      )}

      {/* Full-Screen Interactive Lightbox */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-brand-deep/92 p-3 backdrop-blur-md sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-accent/35 bg-brand-dark text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Close lightbox"
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-brand-deep/85 text-white hover:border-accent"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex max-h-[72vh] min-h-[280px] items-center justify-center bg-black">
                <img
                  src={lightboxPhoto.image}
                  alt={lightboxPhoto.title}
                  className="max-h-[72vh] w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-brand-deep/80 text-white hover:border-accent"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-brand-deep/80 text-white hover:border-accent"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-4 sm:px-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light">
                    {lightboxPhoto.category}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-white sm:text-2xl">
                    {lightboxPhoto.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/80">
                  <MapPin className="h-3.5 w-3.5 text-accent-light" />
                  {lightboxPhoto.location}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
