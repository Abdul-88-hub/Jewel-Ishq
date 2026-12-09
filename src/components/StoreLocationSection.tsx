import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/brand.ts';

export function StoreLocationSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
      <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-[18px] border border-soft-champagne/80 p-7 sm:p-9">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
              Malad West Boutique
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-[40px] font-medium text-ink leading-tight">
              Come Discover the World of Jewel Ishq.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
              Visit our store at Natraj Market, Malad, and explore our jewellery collection in person with attentive assistance from our store team.
            </p>
          </div>

          <div className="space-y-4 pt-2 border-t border-beige">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-plum shrink-0 mt-1" />
              <div className="text-sm text-ink leading-relaxed">
                <p className="font-semibold text-plum">{BRAND_INFO.name}</p>
                <p>{BRAND_INFO.address.line1}</p>
                <p>{BRAND_INFO.address.line2}</p>
                <p>{BRAND_INFO.address.cityStatePostal}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-plum shrink-0" />
              <a
                href={BRAND_INFO.phoneHref}
                className="text-sm font-semibold text-plum hover:underline tabular-nums"
              >
                {BRAND_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-plum shrink-0 mt-1" />
              <div className="text-sm text-ink-secondary leading-relaxed">
                <p className="font-medium text-ink">{BRAND_INFO.hoursNote}</p>
                <p className="text-xs mt-0.5">{BRAND_INFO.hoursDisclaimer}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={BRAND_INFO.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors whitespace-nowrap"
          >
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <a
            href={BRAND_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full border border-plum text-plum text-xs font-semibold hover:bg-blush transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-7 min-h-[340px] lg:min-h-full rounded-[18px] overflow-hidden border border-soft-champagne/80 bg-beige">
        <iframe
          title="Jewel Ishq — Natraj Market, Malad West, Mumbai Map"
          src={BRAND_INFO.mapsEmbedQuery}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full min-h-[360px] border-0"
        />
      </div>
    </div>
  );
}
