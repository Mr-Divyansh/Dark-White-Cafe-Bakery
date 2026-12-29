import { X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItemConfig,
} from '../config/gallery';

export function GallerySection() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [selected, setSelected] = useState<GalleryItemConfig | null>(null);

  const visibleItems = useMemo(() => {
    if (category === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section id="gallery" className="bg-[#F5EFE6] text-[#14110F] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#8C5A34] tracking-wide">Gallery</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#14110F] leading-tight">
              Flavours &amp; café atmosphere
            </h2>
          </div>
          <p className="text-xs text-[#6A5E52] max-w-sm">
            Illustrative food and ambience visuals shown here. Replace with real photographs anytime
            in the gallery config file.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-1 border-b border-[#14110F]/12"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[5px] ${
                  active
                    ? 'border-[#14110F] text-[#14110F]'
                    : 'border-transparent text-[#6A5E52] hover:text-[#14110F]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item)}
              className="group text-left bg-white border border-[#14110F]/10 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14110F]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#E6DAC8]">
                <img
                  src={item.image}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-3.5">
                <p className="text-xs text-[#8C5A34]">{item.category}</p>
                <p className="mt-0.5 text-sm font-semibold text-[#14110F] leading-snug">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14110F]/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#14110F] text-[#F5EFE6] border border-white/15 overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close gallery preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 bg-[#14110F]/80 text-white hover:bg-[#14110F] inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selected.image}
              alt={selected.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[72vh] object-contain bg-[#0E0C0B]"
            />
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-xs text-[#D4A36A]">{selected.category}</p>
                <h3 className="font-display text-xl font-semibold text-white">
                  {selected.title}
                </h3>
              </div>
              <p className="text-xs text-[#CFC4B4]">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
