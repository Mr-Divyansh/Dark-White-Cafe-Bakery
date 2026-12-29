import { ExternalLink, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';

export function Footer() {
  return (
    <footer className="bg-[#1B1410] text-[#E5D9C5] pt-14 pb-24 sm:pb-12 border-t border-[#B5935B]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold text-white">{BUSINESS.name}</p>
          <p className="mt-1 font-hindi text-sm text-[#C9A96E]">{BUSINESS.hindiName}</p>
          <p className="mt-4 text-sm text-[#CFC2AE] leading-relaxed max-w-sm">
            {BUSINESS.address.full}
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm">
          <p className="text-xs font-medium text-[#C9A96E] tracking-wide mb-3">Quick Links</p>
          <a href="#menu" className="block hover:text-white transition-colors py-0.5">
            Food Menu
          </a>
          <a href="#about" className="block hover:text-white transition-colors py-0.5">
            About Us
          </a>
          <a href="#reviews" className="block hover:text-white transition-colors py-0.5">
            Google Reviews
          </a>
          <a href="#gallery" className="block hover:text-white transition-colors py-0.5">
            Gallery
          </a>
          <a href="#contact" className="block hover:text-white transition-colors py-0.5">
            Location &amp; Contact
          </a>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <p className="text-xs font-medium text-[#C9A96E] tracking-wide">Contact &amp; Hours</p>
          <p className="tabular-nums text-white font-medium">{BUSINESS.openingHours} (Daily)</p>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 text-[#E5D9C5] hover:text-white tabular-nums transition-colors"
          >
            <Phone className="w-4 h-4 text-[#C9A96E]" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
          <div className="pt-1">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#C9A96E] hover:underline underline-offset-4"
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
                  className="text-xs text-[#E5D9C5] hover:text-white underline underline-offset-4"
                >
                  {social.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#ADA08E]">
        <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        <p className="tabular-nums">
          Rated {BUSINESS.rating}/5 on Google · {BUSINESS.reviewCount} reviews
        </p>
      </div>
    </footer>
  );
}
