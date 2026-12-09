import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_INFO } from '../data/brand.ts';
import { useStore } from '../context/StoreContext.tsx';

export function Footer() {
  const { openEnquiryModal } = useStore();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-burgundy text-white border-t border-champagne/20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="font-serif text-3xl font-semibold tracking-[0.04em] text-white inline-block">
              Jewel Ishq
            </Link>
            <p className="text-sm text-on-dark-muted leading-relaxed max-w-sm">
              A Malad West jewellery destination curated for bridal celebrations, weddings, festive moments, and contemporary occasion styling.
            </p>
            <p className="text-xs text-champagne font-medium tracking-wide tabular-nums">
              {BRAND_INFO.googleRating}/5 Google Rating · {BRAND_INFO.googleReviewCount} Customer Reviews
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-lg font-medium text-champagne">Explore</h4>
            <ul className="space-y-2.5 text-sm text-on-dark-muted">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/collections" className="hover:text-white transition-colors">
                  Collections
                </Link>
              </li>
              <li>
                <Link to="/bridal-edit" className="hover:text-white transition-colors">
                  Bridal Edit
                </Link>
              </li>
              <li>
                <Link to="/collections/wedding-jewellery" className="hover:text-white transition-colors">
                  Wedding Jewellery
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Assistance */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-lg font-medium text-champagne">Customer Assistance</h4>
            <ul className="space-y-2.5 text-sm text-on-dark-muted">
              <li>
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ enquiryType: 'Product Information' })}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Product Enquiries
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ enquiryType: 'Collection Enquiry' })}
                  className="hover:text-white transition-colors text-left cursor-pointer"
                >
                  Collection Enquiries
                </button>
              </li>
              <li>
                <Link to="/visit-store" className="hover:text-white transition-colors">
                  Store Visit
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition-colors">
                  Customer Feedback
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-lg font-medium text-champagne">Visit & Contact</h4>
            <div className="space-y-3 text-sm text-on-dark-muted">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-champagne shrink-0 mt-1" />
                <p className="leading-relaxed">
                  {BRAND_INFO.name}
                  <br />
                  {BRAND_INFO.address.full}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-champagne shrink-0" />
                <a href={BRAND_INFO.phoneHref} className="hover:text-white transition-colors tabular-nums">
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs font-medium">
                <a
                  href={BRAND_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-champagne hover:text-white transition-colors"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={BRAND_INFO.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-on-dark-muted hover:text-white transition-colors"
                >
                  <span>jewelishq.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-on-dark-muted/80">
          <p>© {currentYear} {BRAND_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
