import { ArrowRight, MapPin, Plus, Star } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS } from '../config/business';
import {
  HERO_FEATURED_IDS,
  HERO_MEDIA,
  MENU_ITEMS,
  formatMenuPrice,
  type MenuItemConfig,
} from '../config/menu';
import { useParallax } from '../hooks/useParallax';
import { ProgressiveImage } from './ProgressiveImage';

interface HeroSectionProps {
  onOrderNow: () => void;
  onAddItem: (item: MenuItemConfig) => void;
}

export function HeroSection({ onOrderNow, onAddItem }: HeroSectionProps) {
  const featuredItems = HERO_FEATURED_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id),
  ).filter((item): item is MenuItemConfig => Boolean(item));

  const [activeIndex, setActiveIndex] = useState(0);
  const parallaxY = useParallax(0.16, 64);

  const activeItem = featuredItems[activeIndex] ?? featuredItems[0];

  return (
    <section
      id="top"
      className="relative bg-[#1B1410] text-[#FAF7F1] overflow-hidden"
    >
      {/* Subtle passive parallax background photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 scale-105 will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0) scale(1.06)` }}
      >
        <img
          src={HERO_MEDIA.background}
          alt={HERO_MEDIA.backgroundAlt}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-38"
        />
      </div>

      {/* Measured espresso scrim for crisp WCAG AA contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#1B1410]/95 via-[#1B1410]/82 to-[#1B1410]/68"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#1B1410] via-transparent to-[#1B1410]/45"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-18 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left copy with staggered entrance animations */}
          <div className="lg:col-span-7">
            <div
              className="animate-hero-entrance flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#E5D9C5]"
              style={{ animationDelay: '60ms' }}
            >
              <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                <Star className="w-3.5 h-3.5 fill-[#C9A96E] text-[#C9A96E]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS.rating}/5</span>
              </span>
              <span aria-hidden="true" className="text-white/35">|</span>
              <span className="tabular-nums">{BUSINESS.reviewCount}+ Google Reviews</span>
              <span aria-hidden="true" className="hidden sm:inline text-white/35">·</span>
              <span className="hidden sm:inline font-hindi text-[#D7CBB8]">
                {BUSINESS.hindiName}
              </span>
            </div>

            <h1
              className="animate-hero-entrance mt-5 font-display text-[clamp(2.3rem,5.4vw,4.5rem)] font-semibold leading-[1.06] tracking-tight text-white text-balance"
              style={{ animationDelay: '140ms' }}
            >
              {BUSINESS.tagline}
            </h1>

            <p
              className="animate-hero-entrance mt-5 text-sm sm:text-lg text-[#E5D9C5] leading-relaxed max-w-xl"
              style={{ animationDelay: '220ms' }}
            >
              {BUSINESS.subheadline}
            </p>

            <div
              className="animate-hero-entrance mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
              style={{ animationDelay: '300ms' }}
            >
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[46px] text-sm font-semibold bg-[#FAF7F1] text-[#1B1410] hover:bg-[#C9A96E] transition-colors duration-200 whitespace-nowrap active:scale-[0.98]"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] text-sm font-medium border border-[#C9A96E]/45 text-[#FAF7F1] hover:bg-white/10 transition-colors duration-200 whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
                <span>Find Our Cafe</span>
              </a>

              <button
                type="button"
                onClick={onOrderNow}
                className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] text-sm font-semibold bg-[#2F3E32] text-[#FAF7F1] border border-[#475D4B] hover:bg-[#3A4D3E] transition-colors duration-200 cursor-pointer whitespace-nowrap active:scale-[0.98]"
              >
                <span>Order Now</span>
              </button>
            </div>

            <div
              className="animate-hero-entrance mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#CFC2AE]"
              style={{ animationDelay: '380ms' }}
            >
              <span>
                Open daily <span className="text-white tabular-nums">{BUSINESS.openingHours}</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-white/25">·</span>
              <span className="tabular-nums">{BUSINESS.averageBudget}</span>
              <span aria-hidden="true" className="hidden sm:inline text-white/25">·</span>
              <span>{BUSINESS.serviceOptions.join(' · ')}</span>
            </div>
          </div>

          {/* Right interactive featured-dish switcher */}
          {activeItem && (
            <div
              className="animate-hero-entrance lg:col-span-5 flex flex-col gap-3.5"
              style={{ animationDelay: '260ms' }}
            >
              <div
                key={activeItem.id}
                className="animate-hero-swap bg-[#241B15]/92 border border-[#B5935B]/25 overflow-hidden shadow-[0_24px_56px_rgba(0,0,0,0.38)]"
              >
                <div className="relative">
                  <ProgressiveImage
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    eager
                    aspectClassName="aspect-[4/3] w-full"
                    fallbackLabel={activeItem.name}
                    fallbackTone="dark"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1B1410]/85 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-3 left-4 right-4 text-xs text-[#E5D9C5] tracking-wide">
                    Signature pick · {activeItem.categoryLabel}
                  </p>
                </div>

                <div className="p-5 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug truncate">
                      {activeItem.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#CFC2AE] line-clamp-2">
                      {activeItem.shortNote}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-[#C9A96E]">
                      {formatMenuPrice(activeItem.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddItem(activeItem)}
                    aria-label={`Add ${activeItem.name} to WhatsApp order`}
                    className="inline-flex items-center gap-1.5 px-4 min-h-[40px] text-xs font-semibold bg-[#FAF7F1] text-[#1B1410] hover:bg-[#C9A96E] transition-colors cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.96]"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              <div
                className="grid grid-cols-5 gap-2"
                role="tablist"
                aria-label="Preview signature café dishes"
              >
                {featuredItems.map((item, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Preview ${item.name}`}
                      onClick={() => setActiveIndex(index)}
                      className={`relative aspect-square overflow-hidden border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'border-[#C9A96E] scale-[1.03] opacity-100'
                          : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Organic curved seam into warm ivory canvas */}
      <svg
        viewBox="0 0 1440 52"
        preserveAspectRatio="none"
        className="relative block w-full h-7 sm:h-11 text-[#FAF7F1]"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,26 C300,56 620,2 960,28 C1200,46 1360,32 1440,16 L1440,52 L0,52 Z"
        />
      </svg>
    </section>
  );
}
