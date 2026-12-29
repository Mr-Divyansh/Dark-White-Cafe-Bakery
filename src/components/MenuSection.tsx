import { Coffee, Minus, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatMenuPrice,
  type MenuCategoryId,
  type MenuItemConfig,
} from '../config/menu';

interface MenuSectionProps {
  quantities: Record<string, number>;
  onAdd: (item: MenuItemConfig) => void;
  onDecrement: (itemId: string) => void;
  onOpenOrder: () => void;
}

export function MenuSection({
  quantities,
  onAdd,
  onDecrement,
  onOpenOrder,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [query, setQuery] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    const term = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const matchQuery =
        !term ||
        item.name.toLowerCase().includes(term) ||
        item.categoryLabel.toLowerCase().includes(term) ||
        item.shortNote.toLowerCase().includes(term);
      return matchCat && matchQuery;
    });
  }, [activeCategory, query]);

  const totalSelected = Object.values(quantities).reduce((sum, n) => sum + n, 0);

  return (
    <section
      id="menu"
      className="bg-white text-[#14110F] py-16 lg:py-24 border-t border-[#14110F]/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#8C5A34] tracking-wide">Our Menu</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#14110F] leading-tight">
              Popular café favourites
            </h2>
            <p className="mt-2 text-sm text-[#574C41] max-w-xl">
              Select items to build a WhatsApp order. Verified item prices are confirmed directly
              by the café—typical spend is ₹200–₹400 per person.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#746759] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search momos, noodles, shakes..."
              aria-label="Search menu items"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF7F2] border border-[#14110F]/15 text-[#14110F] placeholder:text-[#7C6F62] focus:outline-none focus:border-[#14110F]"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#14110F]/12 pb-1">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex items-center gap-1 overflow-x-auto pb-1"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[5px] ${
                    active
                      ? 'border-[#14110F] text-[#14110F]'
                      : 'border-transparent text-[#6A5E52] hover:text-[#14110F]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {totalSelected > 0 && (
            <button
              type="button"
              onClick={onOpenOrder}
              className="text-sm font-semibold text-[#8C5A34] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap self-start sm:self-auto pb-2 sm:pb-0 tabular-nums"
            >
              Review WhatsApp order ({totalSelected})
            </button>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-2xl text-[#14110F]">No menu items found</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="mt-4 px-5 py-2.5 text-sm font-medium border border-[#14110F] text-[#14110F] hover:bg-[#14110F] hover:text-[#F5EFE6] transition-colors cursor-pointer"
            >
              Show All Items
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredItems.map((item) => {
              const qty = quantities[item.id] ?? 0;
              const showPhoto = Boolean(item.image && !brokenImages[item.id]);

              return (
                <article
                  key={item.id}
                  className="flex flex-col h-full bg-[#FAF7F2] border border-[#14110F]/10 hover:border-[#14110F]/28 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E6DAC8]">
                    {showPhoto ? (
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div
                        className={`w-full h-full p-6 flex flex-col justify-between ${
                          item.tone === 'dark'
                            ? 'bg-[#1A1613] text-[#F5EFE6]'
                            : 'bg-[#EDE3D5] text-[#14110F]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs opacity-75">
                          <span>{item.categoryLabel}</span>
                          <Coffee className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <p className="font-display text-2xl leading-snug text-balance">
                          {item.name}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#6A5E52]">
                      <span>{item.categoryLabel}</span>
                      {item.isPopular && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#8C5A34] font-medium">Popular</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#14110F] leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4F443A] leading-relaxed">
                      {item.shortNote}
                    </p>

                    <div className="mt-auto pt-5 border-t border-[#14110F]/8 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-[#3D352E] tabular-nums">
                        {formatMenuPrice(item.price)}
                      </span>

                      {qty > 0 ? (
                        <div className="inline-flex items-center bg-[#14110F] text-[#F5EFE6]">
                          <button
                            type="button"
                            onClick={() => onDecrement(item.id)}
                            aria-label={`Remove one ${item.name}`}
                            className="w-9 h-9 inline-flex items-center justify-center hover:bg-white/10 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-sm font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAdd(item)}
                            aria-label={`Add one more ${item.name}`}
                            className="w-9 h-9 inline-flex items-center justify-center hover:bg-white/10 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAdd(item)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium border border-[#14110F]/25 text-[#14110F] hover:bg-[#14110F] hover:text-[#F5EFE6] hover:border-[#14110F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
