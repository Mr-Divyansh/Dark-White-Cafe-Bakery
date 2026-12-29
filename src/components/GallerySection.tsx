import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItemConfig,
} from '../config/gallery';
import { ProgressiveImage } from './ProgressiveImage';
import { Reveal } from './Reveal';

const ASPECT_MAP: Record<GalleryItemConfig['aspect'], string> = {
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
  tall: 'aspect-[4/5]',
};

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (category === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  const selectedItem = selectedIndex !== null ? visibleItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length,
        );
      }
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex, visibleItems.length]);

  const handleCategoryChange = (cat: GalleryCategory) => {
    setCategory(cat);
    setSelectedIndex(null);
  };

  return (
    <section
      id="gallery"
      className="scroll-mt-16 bg-[#FAF7F1] text-[#1B1410] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#2F3E32] tracking-wide">Gallery</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1B1410] leading-tight">
              Flavours &amp; café atmosphere
            </h2>
          </div>
          <p className="text-xs text-[#6E6053] max-w-sm leading-relaxed">
            Illustrative photography shown as a visual preview. Easily replaceable with real café
            photos in <span className="font-mono text-[11px]">src/config/gallery.ts</span>.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="no-scrollbar mt-8 flex items-center gap-1 overflow-x-auto pb-1 border-b border-[#1B1410]/12 -mx-1 px-1"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 min-h-[42px] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[5px] ${
                  active
                    ? 'border-[#2F3E32] text-[#1B1410]'
                    : 'border-transparent text-[#6E6053] hover:text-[#1B1410]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive editorial masonry layout */}
        <div
          key={category}
          className="animate-menu-filter mt-8 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
        >
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group relative block w-full break-inside-avoid text-left overflow-hidden bg-[#1B1410] border border-[#1B1410]/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F3E32] focus-visible:ring-offset-2"
            >
              <ProgressiveImage
                src={item.image}
                alt={item.alt}
                aspectClassName={ASPECT_MAP[item.aspect]}
                fallbackLabel={item.title}
                fallbackTone="dark"
                className="group-hover:scale-[1.05]"
              />

              {/* Subtle bottom gradient overlay revealed clearly on hover/focus */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#1B1410]/85 via-[#1B1410]/20 to-transparent opacity-80 sm:opacity-65 group-hover:opacity-95 transition-opacity duration-300"
                aria-hidden="true"
              />

              <div className="absolute top-3 right-3 w-8 h-8 inline-flex items-center justify-center bg-[#1B1410]/65 text-[#FAF7F1] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
              </div>

              <div className="absolute bottom-0 inset-x-0 p-4 translate-y-0.5 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-[11px] font-medium text-[#C9A96E] tracking-wide">
                  {item.category}
                </p>
                <p className="mt-0.5 font-display text-lg font-medium text-white leading-snug">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Smooth animated lightbox with keyboard navigation */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1B1410]/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="animate-modal-in relative max-w-4xl w-full bg-[#1B1410] text-[#FAF7F1] border border-[#B5935B]/30 overflow-hidden shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery preview"
              className="absolute top-3 right-3 z-20 w-10 h-10 bg-[#1B1410]/85 text-white hover:bg-[#2F3E32] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative flex items-center justify-center bg-[#100C0A]">
              {visibleItems.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + visibleItems.length) % visibleItems.length,
                    )
                  }
                  aria-label="Previous image"
                  className="absolute left-2 sm:left-4 z-10 w-10 h-10 bg-[#1B1410]/75 text-white hover:bg-[#2F3E32] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <img
                src={selectedItem.image}
                alt={selectedItem.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[70vh] object-contain"
              />

              {visibleItems.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % visibleItems.length)
                  }
                  aria-label="Next image"
                  className="absolute right-2 sm:right-4 z-10 w-10 h-10 bg-[#1B1410]/75 text-white hover:bg-[#2F3E32] inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/10">
              <div>
                <p className="text-xs text-[#C9A96E]">{selectedItem.category}</p>
                <h3 className="font-display text-xl font-semibold text-white">
                  {selectedItem.title}
                </h3>
              </div>
              <div className="text-xs text-[#CFC2AE] tabular-nums">
                {selectedItem.caption} · {selectedIndex + 1} / {visibleItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
