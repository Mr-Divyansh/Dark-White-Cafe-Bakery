import { ExternalLink, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';

export function Footer() {
  return (
    <footer className="bg-[#14110F] text-[#E6DAC8] py-14 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold text-white">{BUSINESS.name}</p>
          <p className="mt-1 font-hindi text-sm text-[#D4A36A]">{BUSINESS.hindiName}</p>
          <p className="mt-4 text-sm text-[#CFC4B4] leading-relaxed max-w-sm">
            {BUSINESS.address.full}
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <p className="text-xs font-medium text-[#D4A36A] tracking-wide mb-3">Quick Links</p>
          <a href="#menu" className="block hover:text-white transition-colors">
            Food Menu
          </a>
          <a href="#about" className="block hover:text-white transition-colors">
            About Us
          </a>
          <a href="#reviews" className="block hover:text-white transition-colors">
            Google Reviews
          </a>
          <a href="#gallery" className="block hover:text-white transition-colors">
            Gallery
          </a>
          <a href="#contact" className="block hover:text-white transition-colors">
            Location &amp; Contact
          </a>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <p className="text-xs font-medium text-[#D4A36A] tracking-wide">Contact &amp; Hours</p>
          <p className="tabular-nums text-white font-medium">{BUSINESS.openingHours} (Daily)</p>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 text-[#E6DAC8] hover:text-white tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <div className="pt-1">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#D4A36A] hover:underline underline-offset-4"
            >
              <span>View on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          {BUSINESS.socialLinks.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-4">
              {BUSINESS.socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#E6DAC8] hover:text-white underline underline-offset-4"
                >
                  {social.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#ABA093]">
        <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        <p className="tabular-nums">
          Rated {BUSINESS.rating}/5 on Google · {BUSINESS.reviewCount} reviews
        </p>
      </div>
    </footer>
  );
}
