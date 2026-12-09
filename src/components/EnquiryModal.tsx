import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext.tsx';
import { ContactForm } from './ContactForm.tsx';

export function EnquiryModal() {
  const { enquiryModalPreset, closeEnquiryModal } = useStore();

  return (
    <AnimatePresence>
      {enquiryModalPreset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeEnquiryModal}
            className="fixed inset-0 bg-[#23141D]/45"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Jewel Ishq Design Enquiry"
            className="relative w-full max-w-[620px] glass-modal bg-ivory rounded-[18px] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-antique-gold">
                  Jewel Ishq · Malad West
                </p>
                <h2 className="font-serif text-3xl font-medium text-plum mt-1">
                  Send a Jewellery Enquiry
                </h2>
                <p className="text-xs text-ink-secondary mt-1">
                  Our store team will assist you with design availability, styling options, and in-store visits.
                </p>
              </div>
              <button
                type="button"
                onClick={closeEnquiryModal}
                aria-label="Close enquiry dialog"
                className="w-11 h-11 rounded-full flex items-center justify-center text-ink hover:bg-blush transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ContactForm
              compact
              defaultEnquiryType={enquiryModalPreset.enquiryType || 'Product Information'}
              defaultProductName={enquiryModalPreset.productName || ''}
              productSlug={enquiryModalPreset.productSlug}
              productUrl={enquiryModalPreset.productUrl}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
