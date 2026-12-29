import { Clock, MapPin, Phone, Users } from 'lucide-react';
import { BUSINESS } from '../config/business';
import { Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 bg-[#FAF7F1] text-[#1B1410] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <Reveal className="lg:col-span-7">
          <p className="text-xs font-semibold text-[#2F3E32] tracking-wide">About Us</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-[#1B1410] text-balance">
            {BUSINESS.about.heading}
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#44382F] leading-relaxed max-w-2xl">
            {BUSINESS.about.description}
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 pt-8 border-t border-[#1B1410]/12">
            {BUSINESS.about.highlights.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 70}>
                <p className="text-xs font-semibold text-[#B5935B] tabular-nums">
                  0{idx + 1}.
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#1B1410]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#54463C] leading-relaxed">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={120} className="lg:col-span-5">
          <div className="bg-[#1B1410] text-[#FAF7F1] p-6 sm:p-9 border border-[#B5935B]/25">
            <p className="text-xs font-medium text-[#C9A96E] tracking-wide">Visit Us Today</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-white">
              Open Every Day
            </h3>
            <p className="mt-2 font-display text-2xl sm:text-4xl font-semibold text-[#FAF7F1] tabular-nums">
              {BUSINESS.openingHours}
            </p>

            <dl className="mt-7 divide-y divide-white/12 border-y border-white/12 text-sm">
              <div className="py-3.5 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A96E] shrink-0 mt-0.5" aria-hidden="true" />
                <dd className="text-[#E5D9C5] leading-snug">
                  {BUSINESS.address.line1}, {BUSINESS.address.line2}
                </dd>
              </div>
              <div className="py-3.5 flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C9A96E] shrink-0" aria-hidden="true" />
                <dd className="tabular-nums text-white">{BUSINESS.phoneDisplay}</dd>
              </div>
              <div className="py-3.5 flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#C9A96E] shrink-0" aria-hidden="true" />
                <dd className="text-[#E5D9C5] tabular-nums">{BUSINESS.averageBudget}</dd>
              </div>
              <div className="py-3.5 flex items-center gap-3">
                <Users className="w-4 h-4 text-[#C9A96E] shrink-0" aria-hidden="true" />
                <dd className="text-[#E5D9C5]">{BUSINESS.serviceOptions.join(' · ')}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-semibold bg-[#FAF7F1] text-[#1B1410] hover:bg-[#C9A96E] transition-colors whitespace-nowrap"
              >
                Get Directions
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="flex-1 inline-flex items-center justify-center min-h-[44px] px-4 text-sm font-medium border border-[#C9A96E]/40 text-white hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Call Now
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
