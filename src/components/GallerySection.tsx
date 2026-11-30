import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/siteData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  limit?: number;
  showAllFilters?: boolean;
  onViewFullGallery?: () => void;
}

export function GallerySection({
  limit,
  showAllFilters = true,
  onViewFullGallery,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All Events');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeCategory === 'All Events') return true;
    return item.category === activeCategory || item.tags.includes(activeCategory);
  });

  const visibleItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const currentLightboxItem: GalleryItem | null =
    lightboxIndex !== null && visibleItems[lightboxIndex] ? visibleItems[lightboxIndex] : null;

  return (
    <div>
      {/* Filter Controls */}
      {showAllFilters && (
        <div
          role="tablist"
          aria-label="Filter gallery by event category"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#EDE2D2] pb-5"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[#C9A45C] ${
                  isSelected
                    ? 'bg-[#541B2B] text-[#FFF9F0]'
                    : 'bg-[#EDE2D2]/55 text-[#252020]/80 hover:bg-[#EDE2D2] hover:text-[#541B2B]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Masonry Columns */}
      <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
        {visibleItems.map((item, idx) => (
          <article
            key={item.id}
            className="group break-inside-avoid overflow-hidden rounded-sm border border-[#EDE2D2] bg-[#FFF9F0]"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
              aria-label={`Expand ${item.title}`}
            >
              <div className={`w-full overflow-hidden ${item.aspectClass}`}>
                <SafeImage
                  src={item.image}
                  alt={`${item.title} — ${item.caption}`}
                  loading="lazy"
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#252020]/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-xs font-medium tracking-wider text-[#FFF9F0] uppercase">
                  View Fullscreen
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#C9A45C] text-[#252020]">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>

            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-medium text-[#541B2B]/80">
                <span>{item.category}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#252020]/60">{item.conceptNote}</span>
              </div>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#252020]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#252020]/75">{item.caption}</p>
            </div>
          </article>
        ))}
      </div>

      {onViewFullGallery && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onViewFullGallery}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#541B2B] px-7 py-3 text-xs font-semibold tracking-wider text-[#541B2B] uppercase transition-colors hover:bg-[#541B2B] hover:text-[#FFF9F0]"
          >
            Explore Complete Portfolio Gallery
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {currentLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252020]/95 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#C9A45C]/30 bg-[#1B1717] text-[#FFF9F0]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0 pr-4">
                <p className="truncate font-display text-xl font-semibold text-[#FFF9F0]">
                  {currentLightboxItem.title}
                </p>
                <p className="text-xs text-[#C9A45C]">
                  {currentLightboxItem.category} · {currentLightboxItem.conceptNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-[#FFF9F0] transition-colors hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex min-h-[300px] flex-1 items-center justify-center bg-black/50 p-2 sm:p-4">
              <SafeImage
                src={currentLightboxItem.image}
                alt={currentLightboxItem.title}
                loading="eager"
                className="max-h-[68vh] w-auto max-w-full rounded-sm object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#252020]/80 text-[#FFF9F0] transition-colors hover:bg-[#C9A45C] hover:text-[#252020]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleItems.length)}
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#252020]/80 text-[#FFF9F0] transition-colors hover:bg-[#C9A45C] hover:text-[#252020]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-[#EDE2D2]/85">
              <span>{currentLightboxItem.caption}</span>
              <span className="tabular-nums shrink-0 pl-4 text-[#C9A45C]">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
