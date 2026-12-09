import { ExternalLink, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { BRAND_INFO, VERIFIED_FEEDBACK_THEMES } from '../data/brand.ts';

export function ReviewsPage() {
  return (
    <>
      <PageSeo
        title="Customer Feedback & Reviews — Jewel Ishq Malad, Mumbai"
        description="Rated 4.9/5 across 192 Google reviews. Read verified feedback themes shared by Jewel Ishq shoppers in Malad West, Mumbai."
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Customer Feedback' }]} />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
              Verified Google Profile Summary
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-[52px] font-medium text-ink leading-tight">
              Love Shared by Our Customers.
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-base text-ink-secondary">
              <span className="inline-flex items-center gap-2 font-semibold text-plum tabular-nums">
                <Star className="w-5 h-5 fill-champagne text-champagne" />
                <span>{BRAND_INFO.googleRating}/5 Google Rating</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{BRAND_INFO.googleReviewCount} Google Reviews</span>
            </div>
            <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
              Below are the genuine recurring themes from Jewel Ishq&apos;s Google Business Profile. We present verified feedback summaries transparently rather than fabricating quotes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VERIFIED_FEEDBACK_THEMES.map((theme) => (
              <article
                key={theme.id}
                className="rounded-[16px] bg-white border border-soft-champagne/80 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-antique-gold">
                    {theme.categoryLabel}
                  </span>
                  <h2 className="mt-2 font-serif text-2xl font-medium text-ink leading-snug">
                    {theme.title}
                  </h2>
                  <p className="mt-3 text-sm text-ink-secondary leading-relaxed">
                    {theme.summary}
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-beige text-xs text-ink-muted">
                  Jewel Ishq · Malad West Google Reviews
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-[18px] bg-burgundy text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-3xl font-medium text-white">
                Read Reviews Directly on Google
              </h2>
              <p className="mt-2 text-sm text-on-dark-muted max-w-xl">
                View our verified Google Maps listing for full customer reviews, photos, and live directions to Natraj Market, Malad West.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={BRAND_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-champagne text-dark-plum text-xs font-semibold hover:bg-soft-champagne transition-colors whitespace-nowrap"
              >
                <span>Open Google Listing</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link
                to="/visit-store"
                className="inline-flex items-center min-h-[44px] px-6 py-3 rounded-full border border-champagne/60 text-champagne text-xs font-semibold hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Plan Store Visit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
