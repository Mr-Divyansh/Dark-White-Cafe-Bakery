import { Clock, MapPin, Phone, Users } from 'lucide-react';
import { BUSINESS } from '../config/business';

export function AboutSection() {
  return (
    <section id="about" className="bg-[#F5EFE6] text-[#14110F] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-7">
          <p className="text-xs font-medium text-[#745B46] tracking-wide">About Us</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-[#14110F] text-balance">
            {BUSINESS.about.heading}
          </h2>
          <p className="mt-5 text-base text-[#3D352E] leading-relaxed max-w-2xl">
            {BUSINESS.about.description}
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8 border-t border-[#14110F]/12">
            {BUSINESS.about.highlights.map((item, idx) => (
              <div key={item.title}>
                <p className="text-xs font-medium text-[#8C5A34] tabular-nums">
                  0{idx + 1}.
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#14110F]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#4F443A] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Balanced hours & visit card echoing the Coffee reference split */}
        <div className="lg:col-span-5 bg-[#14110F] text-[#F5EFE6] p-7 sm:p-9">
          <p className="text-xs font-medium text-[#D4A36A] tracking-wide">Visit Us Today</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white">
            Open Every Day
          </h3>
          <p className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F5EFE6] tabular-nums">
            {BUSINESS.openingHours}
          </p>

          <dl className="mt-7 divide-y divide-white/12 border-y border-white/12 text-sm">
            <div className="py-3.5 flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#D4A36A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="sr-only">Address</dt>
                <dd className="text-[#E6DAC8] leading-snug">
                  {BUSINESS.address.line1}, {BUSINESS.address.line2}
                </dd>
              </div>
            </div>
            <div className="py-3.5 flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#D4A36A] shrink-0" aria-hidden="true" />
              <dd className="tabular-nums text-white">{BUSINESS.phoneDisplay}</dd>
            </div>
            <div className="py-3.5 flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#D4A36A] shrink-0" aria-hidden="true" />
              <dd className="text-[#E6DAC8] tabular-nums">{BUSINESS.averageBudget}</dd>
            </div>
            <div className="py-3.5 flex items-center gap-3">
              <Users className="w-4 h-4 text-[#D4A36A] shrink-0" aria-hidden="true" />
              <dd className="text-[#E6DAC8]">{BUSINESS.serviceOptions.join(' · ')}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center px-4 py-2.5 text-sm font-medium bg-[#F5EFE6] text-[#14110F] hover:bg-white transition-colors whitespace-nowrap"
            >
              Get Directions
            </a>
            <a
              href={BUSINESS.phoneHref}
              className="flex-1 text-center px-4 py-2.5 text-sm font-medium border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
