import { Clock, ExternalLink, Globe, MapPin, Phone } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { ContactForm } from '../components/ContactForm.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { BRAND_INFO } from '../data/brand.ts';

export function ContactPage({ mode = 'contact' }: { mode?: 'contact' | 'visit-store' }) {
  const isVisitStore = mode === 'visit-store';

  return (
    <>
      <PageSeo
        title={
          isVisitStore
            ? 'Visit Our Malad West Store — Jewel Ishq Mumbai'
            : 'Contact Jewel Ishq — Malad West Jewellery Store'
        }
        description="Visit Jewel Ishq at Ground Floor, Mahavir Gully, Natraj Market, Shop No. 19 and 20, Malad West, Mumbai 400064 or call +91 96531 15512."
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-12 sm:py-16">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: isVisitStore ? 'Visit Store' : 'Contact Us' },
            ]}
          />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
              Natraj Market · Malad West
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-[52px] font-medium text-ink leading-tight">
              {isVisitStore
                ? 'Visit Jewel Ishq in Malad West'
                : 'Contact Jewel Ishq'}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-ink-secondary leading-relaxed">
              {isVisitStore
                ? 'Explore our bridal, wedding, and fashion jewellery collections in person at Shop No. 19 & 20, Mahavir Gully, Natraj Market.'
                : 'Have a question about bridal sets, wedding jewellery, or planning a visit to our store? Call us directly or send an enquiry below.'}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-ivory">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Store Details & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[18px] bg-white border border-soft-champagne/80 p-7 space-y-5">
                <h2 className="font-serif text-3xl font-medium text-plum">Store Information</h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-plum shrink-0 mt-1" />
                    <div className="text-ink-secondary leading-relaxed">
                      <p className="font-semibold text-ink">{BRAND_INFO.name}</p>
                      <p>{BRAND_INFO.address.full}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-plum shrink-0" />
                    <a
                      href={BRAND_INFO.phoneHref}
                      className="font-semibold text-plum hover:underline tabular-nums"
                    >
                      {BRAND_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-plum shrink-0" />
                    <a
                      href={BRAND_INFO.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-secondary hover:text-plum transition-colors"
                    >
                      https://jewelishq.com
                    </a>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-plum shrink-0 mt-1" />
                    <div className="text-ink-secondary leading-relaxed">
                      <p className="font-medium text-ink">{BRAND_INFO.hoursNote}</p>
                      <p className="text-xs mt-0.5">{BRAND_INFO.hoursDisclaimer}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={BRAND_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-plum text-plum text-xs font-semibold hover:bg-blush transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              <div className="rounded-[18px] overflow-hidden border border-soft-champagne/80 bg-beige h-[300px]">
                <iframe
                  title="Jewel Ishq Malad West Map"
                  src={BRAND_INFO.mapsEmbedQuery}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 rounded-[18px] bg-white border border-soft-champagne/80 p-7 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-antique-gold">
                Send an Enquiry
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium text-ink">
                {isVisitStore ? 'Plan Your Store Visit' : 'Write to Our Store Team'}
              </h2>
              <p className="mt-2 text-sm text-ink-secondary mb-7">
                Share your contact details and what you are shopping for. Every enquiry is recorded and handled by our Malad West team.
              </p>

              <ContactForm
                defaultEnquiryType={isVisitStore ? 'Store Visit' : 'Collection Enquiry'}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
