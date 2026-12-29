import { ExternalLink, Quote, Star } from 'lucide-react';
import { REVIEWS_CONFIG } from '../config/reviews';
import { Reveal } from './Reveal';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="scroll-mt-16 relative bg-[#1B1410] text-[#FAF7F1]"
    >
      <svg
        viewBox="0 0 1440 48"
        preserveAspectRatio="none"
        className="block w-full h-7 sm:h-10 text-white"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,0 L1440,0 L1440,18 C1180,50 820,4 480,32 C240,50 90,34 0,20 Z"
        />
      </svg>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-20 lg:pt-16 lg:pb-24">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#C9A96E] tracking-wide">Customer Reviews</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Loved by guests in Aligarh
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < 4
                      ? 'fill-[#C9A96E] text-[#C9A96E]'
                      : 'fill-[#C9A96E]/45 text-[#C9A96E]'
                  }`}
                />
              ))}
            </div>
            <span className="text-base font-semibold text-white tabular-nums">
              {REVIEWS_CONFIG.rating}/5
            </span>
            <span className="text-sm text-[#D7CBB8] tabular-nums">
              · {REVIEWS_CONFIG.totalReviews} Google reviews
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_CONFIG.highlights.map((highlight, idx) => (
            <Reveal key={highlight.id} delayMs={idx * 90} className="h-full">
              <blockquote className="flex flex-col justify-between h-full p-6 sm:p-7 bg-[#251C16] border border-[#B5935B]/20 hover:border-[#B5935B]/45 transition-colors duration-300">
                <div>
                  <Quote className="w-6 h-6 text-[#C9A96E]" aria-hidden="true" />
                  <p className="mt-4 font-display text-xl sm:text-2xl text-[#FAF7F1] leading-snug">
                    “{highlight.quote}”
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-white/10 text-xs text-[#CFC2AE]">
                  {highlight.tag} · Google Review summary
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>

        <Reveal
          delayMs={180}
          className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/12"
        >
          <p className="text-xs sm:text-sm text-[#CFC2AE]">
            Verified excerpts from Google Maps feedback. No fabricated names or reviews.
          </p>
          <a
            href={REVIEWS_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 min-h-[44px] text-sm font-semibold bg-[#FAF7F1] text-[#1B1410] hover:bg-[#C9A96E] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span>Read More Reviews</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
