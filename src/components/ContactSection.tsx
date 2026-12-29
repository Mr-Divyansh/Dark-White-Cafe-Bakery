import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  onOpenOrder: () => void;
}

export function ContactSection({ onOpenOrder }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-white text-[#1B1410] py-16 sm:py-20 lg:py-24 border-t border-[#1B1410]/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <Reveal className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <p className="text-xs font-semibold text-[#2F3E32] tracking-wide">
              Location &amp; Contact
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1B1410] leading-tight">
              Find us on GT Road, Aligarh
            </h2>
            <p className="mt-2 font-hindi text-sm text-[#6E6053]">{BUSINESS.hindiName}</p>

            <dl className="mt-7 divide-y divide-[#1B1410]/10 border-y border-[#1B1410]/10 text-sm">
              <div className="py-4 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#B5935B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#6E6053]">Address</dt>
                  <dd className="mt-0.5 font-medium text-[#1B1410] leading-relaxed">
                    {BUSINESS.address.full}
                  </dd>
                  <p className="mt-1 text-xs text-[#7E7062]">{BUSINESS.address.plusCode}</p>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#B5935B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#6E6053]">Phone &amp; WhatsApp</dt>
                  <dd className="mt-0.5 font-semibold text-[#1B1410] tabular-nums">
                    <a href={BUSINESS.phoneHref} className="hover:underline underline-offset-4">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#B5935B] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-[#6E6053]">Opening Hours</dt>
                  <dd className="mt-0.5 font-medium text-[#1B1410] tabular-nums">
                    {BUSINESS.openingHours} (Daily)
                  </dd>
                  <p className="mt-0.5 text-xs text-[#6E6053] tabular-nums">
                    Average budget: {BUSINESS.averageBudget}
                  </p>
                </div>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] text-sm font-semibold bg-[#1B1410] text-[#FAF7F1] hover:bg-[#2E231D] transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions</span>
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] text-sm font-medium border border-[#1B1410]/25 text-[#1B1410] hover:bg-[#FAF7F1] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={onOpenOrder}
              className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] text-sm font-semibold bg-[#2F3E32] text-[#FAF7F1] hover:bg-[#253228] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Order</span>
            </button>
          </div>
        </Reveal>

        <Reveal delayMs={120} className="lg:col-span-7 flex flex-col">
          <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] w-full bg-[#EDE4D6] border border-[#1B1410]/12 overflow-hidden">
            <iframe
              title="Dark & White Cafe & Bakery location on Google Maps"
              src={BUSINESS.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[300px] sm:min-h-[360px] border-0"
              allowFullScreen
            />
          </div>
          <a
            href={BUSINESS.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6053] hover:text-[#1B1410] self-end transition-colors"
          >
            <span>Open full listing on Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
