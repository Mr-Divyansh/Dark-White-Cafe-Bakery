import { ExternalLink, Quote, Star } from 'lucide-react';
import { REVIEWS_CONFIG } from '../config/reviews';

export function ReviewsSection() {
  return (
    <section id="reviews" className="relative bg-[#14110F] text-[#F5EFE6]">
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

      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#D4A36A] tracking-wide">Customer Reviews</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white leading-tight">
              Loved by guests in Aligarh
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${
                      idx < 4
                        ? 'fill-[#D4A36A] text-[#D4A36A]'
                        : 'fill-[#D4A36A]/45 text-[#D4A36A]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-base font-semibold text-white tabular-nums">
                {REVIEWS_CONFIG.rating}/5
              </span>
              <span className="text-sm text-[#CFC4B4] tabular-nums">
                · {REVIEWS_CONFIG.totalReviews} Google reviews
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS_CONFIG.highlights.map((highlight) => (
            <blockquote
              key={highlight.id}
              className="flex flex-col justify-between p-7 bg-[#1F1A16] border border-white/10"
            >
              <div>
                <Quote className="w-6 h-6 text-[#D4A36A]" aria-hidden="true" />
                <p className="mt-4 font-display text-xl sm:text-2xl text-[#F5EFE6] leading-snug">
                  “{highlight.quote}”
                </p>
              </div>
              <footer className="mt-6 pt-4 border-t border-white/10 text-xs text-[#CFC4B4]">
                {highlight.tag} · Google Review summary
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-xs sm:text-sm text-[#CFC4B4]">
            Direct excerpts from verified Google Maps feedback. No fabricated testimonials.
          </p>
          <a
            href={REVIEWS_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#F5EFE6] text-[#14110F] hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>Read More Reviews</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
