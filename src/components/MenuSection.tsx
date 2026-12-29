import { Check, Minus, Plus, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatMenuPrice,
  type MenuCategoryId,
  type MenuItemConfig,
} from '../config/menu';
import { ProgressiveImage } from './ProgressiveImage';
import { Reveal } from './Reveal';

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
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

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

  const handleAddWithFeedback = (item: MenuItemConfig) => {
    onAdd(item);
    setAddedFeedbackId(item.id);
    window.setTimeout(() => {
      setAddedFeedbackId((current) => (current === item.id ? null : current));
    }, 900);
  };

  return (
    <section
      id="menu"
      className="scroll-mt-16 bg-white text-[#1B1410] py-16 sm:py-20 lg:py-24 border-t border-[#1B1410]/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#2F3E32] tracking-wide">Our Menu</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1B1410] leading-tight">
              Freshly prepared favourites
            </h2>
            <p className="mt-2 text-sm text-[#5A4C40] max-w-xl leading-relaxed">
              Every dish is photographed distinctly as an illustrative guide. Add your choices to
              build a pre-filled WhatsApp order—verified prices are confirmed directly by the café.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#756657] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search momos, noodles, shakes..."
              aria-label="Search menu items"
              className="w-full min-h-[44px] pl-10 pr-4 text-sm bg-[#FAF7F1] border border-[#1B1410]/15 text-[#1B1410] placeholder:text-[#7E7062] transition-colors focus:outline-none focus:border-[#2F3E32]"
            />
          </div>
        </Reveal>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1B1410]/12 pb-1">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto pb-1 -mx-1 px-1"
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
                  className={`px-4 min-h-[42px] text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-[5px] ${
                    active
                      ? 'border-[#2F3E32] text-[#1B1410]'
                      : 'border-transparent text-[#6E6053] hover:text-[#1B1410]'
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
              className="text-sm font-semibold text-[#2F3E32] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap self-start sm:self-auto pb-2 sm:pb-0 tabular-nums"
            >
              Review WhatsApp order ({totalSelected})
            </button>
          )}
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-display text-2xl text-[#1B1410]">No menu items match</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setQuery('');
              }}
              className="mt-4 px-5 min-h-[44px] text-sm font-medium border border-[#1B1410] text-[#1B1410] hover:bg-[#1B1410] hover:text-[#FAF7F1] transition-colors cursor-pointer"
            >
              Show All Items
            </button>
          </div>
        ) : (
          <div
            key={`${activeCategory}-${query}`}
            className="animate-menu-filter mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
          >
            {filteredItems.map((item) => {
              const qty = quantities[item.id] ?? 0;
              const justAdded = addedFeedbackId === item.id;

              return (
                <article
                  key={item.id}
                  className="group flex flex-col h-full bg-[#FAF7F1] border border-[#1B1410]/10 hover:border-[#B5935B]/60 hover:shadow-[0_14px_34px_rgba(27,20,16,0.08)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
                >
                  <ProgressiveImage
                    src={item.image}
                    alt={item.imageAlt}
                    aspectClassName="aspect-[4/3] w-full"
                    fallbackLabel={item.name}
                    fallbackTone={item.tone}
                    className="group-hover:scale-[1.05]"
                  />

                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#6E6053]">
                      <span>{item.categoryLabel}</span>
                      {item.isPopular && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#2F3E32] font-semibold">Popular</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#1B1410] leading-snug">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#54463C] leading-relaxed">
                      {item.shortNote}
                    </p>

                    <div className="mt-auto pt-5 border-t border-[#1B1410]/10 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-[#3B3027] tabular-nums">
                        {formatMenuPrice(item.price)}
                      </span>

                      {qty > 0 ? (
                        <div className="inline-flex items-center bg-[#1B1410] text-[#FAF7F1]">
                          <button
                            type="button"
                            onClick={() => onDecrement(item.id)}
                            aria-label={`Remove one ${item.name}`}
                            className="w-10 h-10 inline-flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center text-sm font-semibold tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAddWithFeedback(item)}
                            aria-label={`Add one more ${item.name}`}
                            className="w-10 h-10 inline-flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                          >
                            {justAdded ? (
                              <Check className="w-3.5 h-3.5 text-[#C9A96E]" />
                            ) : (
                              <Plus className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAddWithFeedback(item)}
                          className="inline-flex items-center gap-1.5 px-4 min-h-[40px] text-sm font-medium border border-[#1B1410]/25 text-[#1B1410] hover:bg-[#2F3E32] hover:text-[#FAF7F1] hover:border-[#2F3E32] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.96]"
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
