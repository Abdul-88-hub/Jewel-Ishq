import { Breadcrumbs } from '../components/Breadcrumbs.tsx';
import { PageSeo } from '../components/PageSeo.tsx';
import { BRAND_INFO } from '../data/brand.ts';

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms and Conditions';

  return (
    <>
      <PageSeo
        title={`${title} — Jewel Ishq`}
        description={`${title} for Jewel Ishq website and store enquiry services in Malad West, Mumbai.`}
      />

      <section className="bg-blush/55 border-b border-soft-champagne py-12">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
          <h1 className="font-serif text-4xl sm:text-[48px] font-medium text-ink">{title}</h1>
        </div>
      </section>

      <section className="py-14 bg-ivory">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8 space-y-6 text-sm sm:text-base text-ink-secondary leading-[1.8]">
          {isPrivacy ? (
            <>
              <p>
                Jewel Ishq respects your privacy. This policy explains how contact details submitted through our website enquiry forms are used.
              </p>
              <h2 className="font-serif text-2xl font-medium text-plum pt-2">
                Information You Provide
              </h2>
              <p>
                When you submit an enquiry form, we collect your name, mobile number, optional email address, and your enquiry message solely to respond to your request regarding jewellery designs or visiting our store at {BRAND_INFO.address.full}.
              </p>
              <h2 className="font-serif text-2xl font-medium text-plum pt-2">
                Wishlist Storage
              </h2>
              <p>
                Designs you add to your wishlist are stored locally in your browser so you can review them across visits. We do not sell or share your personal details with third-party advertisers.
              </p>
              <h2 className="font-serif text-2xl font-medium text-plum pt-2">
                Contact
              </h2>
              <p>
                For questions regarding your enquiry data, call our store directly at{' '}
                <a href={BRAND_INFO.phoneHref} className="text-plum font-medium hover:underline">
                  {BRAND_INFO.phoneDisplay}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                Welcome to the digital showcase for {BRAND_INFO.name}. By browsing this website, you agree to the terms outlined below.
              </p>
              <h2 className="font-serif text-2xl font-medium text-plum pt-2">
                Illustrative Showcase &amp; Store Availability
              </h2>
              <p>
                Visuals presented across this website illustrate jewellery categories and styling aesthetics. Displayed items do not constitute an online sales contract or guarantee of real-time stock. Please visit our Natraj Market, Malad West store or submit an enquiry to confirm current designs, sizing, and pricing in person.
              </p>
              <h2 className="font-serif text-2xl font-medium text-plum pt-2">
                Store Enquiries
              </h2>
              <p>
                Enquiry submissions provide an easy way to connect with our store team at {BRAND_INFO.phoneDisplay}. All retail transactions take place directly with Jewel Ishq.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
