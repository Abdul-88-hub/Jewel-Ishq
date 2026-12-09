import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import { BRAND_INFO, VERIFIED_FEEDBACK_THEMES } from '../data/brand.ts';

export function ReviewCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const total = VERIFIED_FEEDBACK_THEMES.length;

  const prev = () => setStartIndex((i) => (i - 1 + total) % total);
  const next = () => setStartIndex((i) => (i + 1) % total);

  const visibleThemes = [0, 1, 2].map(
    (offset) => VERIFIED_FEEDBACK_THEMES[(startIndex + offset) % total]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
            Google Business Profile · Verified Summary
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-[42px] font-medium text-ink leading-tight">
            Love Shared by Our Customers.
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-ink-secondary">
            <span className="inline-flex items-center gap-1.5 font-semibold text-plum tabular-nums">
              <Star className="w-4 h-4 fill-champagne text-champagne" />
              <span>{BRAND_INFO.googleRating}/5 Google Rating</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{BRAND_INFO.googleReviewCount} Google Reviews</span>
            <span aria-hidden="true">·</span>
            <span>Themes highlighted by Malad &amp; Mumbai shoppers</span>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous feedback highlight"
            className="w-11 h-11 rounded-full border border-soft-champagne bg-white flex items-center justify-center text-plum hover:bg-blush transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next feedback highlight"
            className="w-11 h-11 rounded-full border border-soft-champagne bg-white flex items-center justify-center text-plum hover:bg-blush transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleThemes.map((item) => (
          <article
            key={item.id}
            className="rounded-[16px] bg-white border border-soft-champagne/80 p-6 sm:p-7 flex flex-col justify-between shadow-[0_2px_8px_rgba(41,35,38,0.05)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-antique-gold">
                  {item.categoryLabel}
                </span>
                <div className="flex items-center gap-0.5 text-champagne" aria-label="4.9 out of 5 rating">
                  {[0, 1, 2, 3, 4].map((starIdx) => (
                    <Star key={starIdx} className="w-3.5 h-3.5 fill-champagne" />
                  ))}
                </div>
              </div>

              <h3 className="font-serif text-2xl font-medium text-ink leading-snug">
                {item.title}
              </h3>

              <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                {item.summary}
              </p>
            </div>

            <p className="mt-6 pt-4 border-t border-beige text-xs text-ink-muted">
              Verified Google Review Theme · Jewel Ishq Malad
            </p>
          </article>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-ink-secondary">
          Summaries reflect recurring feedback categories from Jewel Ishq&apos;s verified 4.9/5 Google Business Profile.
        </p>
        <a
          href={BRAND_INFO.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-plum hover:underline whitespace-nowrap"
        >
          <span>View Jewel Ishq on Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
