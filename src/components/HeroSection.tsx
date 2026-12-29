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

interface HeroSectionProps {
  onOrderNow: () => void;
  onAddItem: (item: MenuItemConfig) => void;
}

export function HeroSection({ onOrderNow, onAddItem }: HeroSectionProps) {
  const featuredItems = HERO_FEATURED_IDS.map((id) =>
    MENU_ITEMS.find((item) => item.id === id),
  ).filter((item): item is MenuItemConfig => Boolean(item && item.image));

  const [activeIndex, setActiveIndex] = useState(0);
  const [bgError, setBgError] = useState(false);

  const activeItem = featuredItems[activeIndex] ?? featuredItems[0];

  return (
    <section
      id="top"
      className="relative bg-[#14110F] text-[#F5EFE6] overflow-hidden"
    >
      {/* Atmospheric background photo with measured dark contrast scrim */}
      <div className="absolute inset-0">
        {!bgError && (
          <img
            src={HERO_MEDIA.background}
            alt={HERO_MEDIA.backgroundAlt}
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="w-full h-full object-cover opacity-35"
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#14110F]/95 via-[#14110F]/82 to-[#14110F]/72"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-transparent to-[#14110F]/40"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-6 pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#E6DAC8]">
              <span className="inline-flex items-center gap-1.5 font-medium text-white">
                <Star className="w-3.5 h-3.5 fill-[#D4A36A] text-[#D4A36A]" aria-hidden="true" />
                <span className="tabular-nums">{BUSINESS.rating}/5</span>
              </span>
              <span aria-hidden="true" className="text-white/40">
                |
              </span>
              <span className="tabular-nums">{BUSINESS.reviewCount}+ Google Reviews</span>
              <span aria-hidden="true" className="text-white/40 hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline font-hindi text-[#D8CFC2]">
                {BUSINESS.hindiName}
              </span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.65rem,5.2vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-white text-balance">
              {BUSINESS.tagline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#E6DAC8] leading-relaxed max-w-xl">
              {BUSINESS.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#F5EFE6] text-[#14110F] hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-white/30 text-[#F5EFE6] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Find Our Cafe</span>
              </a>

              <button
                type="button"
                onClick={onOrderNow}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#8C5A34] text-white hover:bg-[#9E683E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Order Now</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#CFC4B4]">
              <span>
                Open daily <span className="text-white tabular-nums">{BUSINESS.openingHours}</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-white/30">
                ·
              </span>
              <span className="tabular-nums">{BUSINESS.averageBudget}</span>
              <span aria-hidden="true" className="hidden sm:inline text-white/30">
                ·
              </span>
              <span>{BUSINESS.serviceOptions.join(' · ')}</span>
            </div>
          </div>

          {/* Right Interactive Signature Switcher (inspired by Glacé reference video) */}
          {activeItem && (
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div
                key={activeItem.id}
                className="animate-hero-swap bg-[#1F1A16]/90 border border-white/12 overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#14110F]">
                  <img
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#14110F]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-3 left-4 right-4 text-xs text-[#E6DAC8] tracking-wide">
                    Popular highlight · {activeItem.categoryLabel}
                  </p>
                </div>

                <div className="p-5 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl font-semibold text-white leading-snug truncate">
                      {activeItem.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#CFC4B4] line-clamp-2">
                      {activeItem.shortNote}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-[#E6DAC8]">
                      {formatMenuPrice(activeItem.price)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddItem(activeItem)}
                    aria-label={`Add ${activeItem.name} to WhatsApp order`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#F5EFE6] text-[#14110F] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Thumbnail selector strip */}
              <div
                className="grid grid-cols-5 gap-2"
                role="tablist"
                aria-label="Preview popular café items"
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
                      className={`group relative aspect-square overflow-hidden border transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#F5EFE6] scale-[1.03]'
                          : 'border-white/15 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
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

      {/* Subtle architectural wave divider echoing the cream-espresso flow */}
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="relative block w-full h-8 sm:h-12 text-[#F5EFE6]"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,28 C280,58 580,0 920,28 C1180,50 1340,36 1440,18 L1440,56 L0,56 Z"
        />
      </svg>
    </section>
  );
}
