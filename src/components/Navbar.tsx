import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS } from '../config/business';

interface NavbarProps {
  orderCount: number;
  onOpenOrder: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Menu' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ orderCount, onOpenOrder }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#14110F]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-[#F5EFE6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE6]"
        >
          {BUSINESS.shortName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D8CFC2]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenOrder}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-[#F5EFE6] text-[#14110F] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5EFE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14110F]"
            aria-label={`Order now, ${orderCount} items selected`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Order Now</span>
            {orderCount > 0 && <span className="tabular-nums font-semibold">({orderCount})</span>}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#F5EFE6] hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#14110F] px-6 py-4 flex flex-col gap-1 text-sm font-medium text-[#F5EFE6]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 border-b border-white/10 last:border-b-0 hover:text-[#E6DAC8]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
