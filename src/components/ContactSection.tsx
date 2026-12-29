import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';

interface ContactSectionProps {
  onOpenOrder: () => void;
}

export function ContactSection({ onOpenOrder }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="bg-white text-[#14110F] py-16 lg:py-24 border-t border-[#14110F]/10"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <p className="text-xs font-medium text-[#8C5A34] tracking-wide">Location &amp; Contact</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#14110F] leading-tight">
              Find us on GT Road, Aligarh
            </h2>
            <p className="mt-2 font-hindi text-sm text-[#6A5E52]">{BUSINESS.hindiName}</p>

            <dl className="mt-7 divide-y divide-[#14110F]/10 border-y border-[#14110F]/10 text-sm">
              <div className="py-4 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#8C5A34] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#6A5E52]">Address</dt>
                  <dd className="mt-0.5 font-medium text-[#14110F] leading-relaxed">
                    {BUSINESS.address.full}
                  </dd>
                  <p className="mt-1 text-xs text-[#7C6F62]">{BUSINESS.address.plusCode}</p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#8C5A34] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#6A5E52]">Phone &amp; WhatsApp</dt>
                  <dd className="mt-0.5 font-semibold text-[#14110F] tabular-nums">
                    <a href={BUSINESS.phoneHref} className="hover:underline underline-offset-4">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#8C5A34] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#6A5E52]">Opening Hours</dt>
                  <dd className="mt-0.5 font-medium text-[#14110F] tabular-nums">
                    {BUSINESS.openingHours} (Daily)
                  </dd>
                  <p className="mt-0.5 text-xs text-[#6A5E52] tabular-nums">
                    Average budget: {BUSINESS.averageBudget}
                  </p>
                </div>
              </div>
            </dl>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#14110F] text-[#F5EFE6] hover:bg-[#2A231E] transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#14110F]/25 text-[#14110F] hover:bg-[#F5EFE6] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-[#1E6B45] text-white hover:bg-[#195A3A] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Order</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          <div className="relative flex-1 min-h-[340px] w-full bg-[#EDE3D5] border border-[#14110F]/12 overflow-hidden">
            <iframe
              title="Dark & White Cafe & Bakery location on Google Maps"
              src={BUSINESS.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] border-0"
              allowFullScreen
            />
          </div>
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#6A5E52] hover:text-[#14110F] self-end"
          >
            <span>Open full listing on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
