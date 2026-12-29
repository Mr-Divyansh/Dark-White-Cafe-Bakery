import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BUSINESS } from '../config/business';
import { useActiveSection } from '../hooks/useActiveSection';

interface NavbarProps {
  orderCount: number;
  onOpenOrder: () => void;
}

const NAV_LINKS = [
  { id: 'menu', href: '#menu', label: 'Menu' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'reviews', href: '#reviews', label: 'Reviews' },
  { id: 'gallery', href: '#gallery', label: 'Gallery' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Navbar({ orderCount, onOpenOrder }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1B1410]/96 backdrop-blur-md border-b border-[#B5935B]/25 shadow-[0_6px_24px_rgba(27,20,16,0.18)]'
          : 'bg-[#1B1410]/88 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#FAF7F1] whitespace-nowrap shrink-0 hover:text-[#C9A96E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A96E]"
        >
          {BUSINESS.shortName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#C9A96E]' : 'text-[#DDD2C3] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`block h-[1.5px] bg-[#C9A96E] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 min-h-[40px] text-xs sm:text-sm font-semibold bg-[#FAF7F1] text-[#1B1410] hover:bg-[#C9A96E] hover:text-[#1B1410] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.98]"
            aria-label={`Order now, ${orderCount} items selected`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Order</span>
            <span className="hidden xs:inline sm:inline">Now</span>
            {orderCount > 0 && (
              <span className="tabular-nums font-bold">({orderCount})</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#FAF7F1] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated mobile navigation panel */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#1B1410] border-t ${
          mobileOpen
            ? 'max-h-96 opacity-100 border-[#B5935B]/20'
            : 'max-h-0 opacity-0 border-transparent pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="px-5 py-3 flex flex-col">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-3 min-h-[44px] flex items-center justify-between text-sm font-medium border-b border-white/10 last:border-b-0 transition-colors ${
                  isActive ? 'text-[#C9A96E]' : 'text-[#FAF7F1]'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="text-xs text-[#C9A96E]">Current</span>}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
