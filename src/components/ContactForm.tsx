import React, { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Phone } from 'lucide-react';
import { BRAND_INFO, ENQUIRY_TYPES } from '../data/brand.ts';
import type { EnquiryResponse, EnquiryType } from '../types/jewellery.ts';

interface ContactFormProps {
  defaultEnquiryType?: EnquiryType;
  defaultProductName?: string;
  productSlug?: string;
  productUrl?: string;
  compact?: boolean;
  onSuccess?: (res: EnquiryResponse) => void;
}

export function ContactForm({
  defaultEnquiryType = 'Product Information',
  defaultProductName = '',
  productSlug,
  productUrl,
  compact = false,
  onSuccess,
}: ContactFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultEnquiryType);
  const [productName, setProductName] = useState(defaultProductName);
  const [message, setMessage] = useState(
    defaultProductName
      ? `I would like to enquire about "${defaultProductName}" and know more about similar designs available at your Malad West store.`
      : ''
  );

  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<EnquiryResponse | null>(null);

  useEffect(() => {
    setEnquiryType(defaultEnquiryType);
  }, [defaultEnquiryType]);

  useEffect(() => {
    setProductName(defaultProductName);
    if (defaultProductName) {
      setMessage(
        `I would like to enquire about "${defaultProductName}" and know more about similar designs available at your Malad West store.`
      );
    }
  }, [defaultProductName]);

  const validateLocal = (): string | null => {
    if (fullName.trim().length < 2) {
      return 'Please enter your full name.';
    }
    const digits = mobileNumber.replace(/[\s\-()+]/g, '');
    if (digits.length < 10 || digits.length > 15 || !/^\d+$/.test(digits)) {
      return 'Please enter a valid 10-digit mobile number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address or leave it blank.';
    }
    if (message.trim().length < 5) {
      return 'Please include a short message about what you are looking for.';
    }
    return null;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorText(null);

    const validationError = validateLocal();
    if (validationError) {
      setErrorText(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          mobileNumber: mobileNumber.trim(),
          email: email.trim() || undefined,
          enquiryType,
          productName: productName.trim() || undefined,
          productSlug,
          productUrl: productUrl || (typeof window !== 'undefined' ? window.location.href : undefined),
          message: message.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorText(data.error || 'Could not submit your enquiry. Please try again.');
        return;
      }

      setSubmittedResult(data as EnquiryResponse);
      onSuccess?.(data as EnquiryResponse);
    } catch {
      setErrorText('Network error while submitting. Please call us directly at +91 96531 15512.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedResult) {
    return (
      <div className="rounded-[12px] border border-success/30 bg-white p-6 sm:p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-success/10 text-success flex items-center justify-center mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-ink">Enquiry Received</h3>
        <p className="mt-2 text-sm text-ink-secondary leading-relaxed max-w-md mx-auto">
          {submittedResult.message}
        </p>
        <p className="mt-3 text-xs font-medium text-plum tabular-nums">
          Reference ID: {submittedResult.referenceId}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmittedResult(null);
              setFullName('');
              setMobileNumber('');
              setEmail('');
              if (!defaultProductName) setProductName('');
              setMessage('');
            }}
            className="px-6 py-2.5 rounded-full border border-plum text-plum text-xs font-semibold hover:bg-blush transition-colors cursor-pointer"
          >
            Send Another Enquiry
          </button>
          <a
            href={BRAND_INFO.phoneHref}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call {BRAND_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      {errorText && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[8px] border border-error/40 bg-error/5 px-4 py-3 text-xs text-error"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorText}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ji-fullname" className="block text-xs font-semibold text-ink mb-1.5">
            Full Name <span className="text-error">*</span>
          </label>
          <input
            id="ji-fullname"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-[8px] border border-[#DDD6CB] bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="ji-mobile" className="block text-xs font-semibold text-ink mb-1.5">
            Mobile Number <span className="text-error">*</span>
          </label>
          <input
            id="ji-mobile"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full rounded-[8px] border border-[#DDD6CB] bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none transition-colors tabular-nums"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ji-email" className="block text-xs font-semibold text-ink mb-1.5">
            Email Address <span className="text-ink-muted font-normal">(Optional)</span>
          </label>
          <input
            id="ji-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-[8px] border border-[#DDD6CB] bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="ji-enquiry-type" className="block text-xs font-semibold text-ink mb-1.5">
            Interested In <span className="text-error">*</span>
          </label>
          <select
            id="ji-enquiry-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
            className="w-full rounded-[8px] border border-[#DDD6CB] bg-white px-4 py-3 text-sm text-ink focus:border-plum focus:outline-none transition-colors"
          >
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {(productName || defaultProductName) && (
        <div>
          <label htmlFor="ji-product-name" className="block text-xs font-semibold text-ink mb-1.5">
            Design / Product Reference
          </label>
          <input
            id="ji-product-name"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full rounded-[8px] border border-[#DDD6CB] bg-beige/40 px-4 py-3 text-sm text-ink focus:border-plum focus:outline-none transition-colors"
          />
        </div>
      )}

      <div>
        <label htmlFor="ji-message" className="block text-xs font-semibold text-ink mb-1.5">
          Message <span className="text-error">*</span>
        </label>
        <textarea
          id="ji-message"
          rows={compact ? 3 : 4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about the occasion, jewellery style, or preferred date to visit our Malad West store..."
          className="w-full rounded-[8px] border border-[#DDD6CB] bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none transition-colors resize-y"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-3 rounded-full bg-plum text-white text-sm font-semibold hover:bg-burgundy transition-all duration-200 active:scale-[0.97] disabled:opacity-60 cursor-pointer whitespace-nowrap"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
        </button>

        <a
          href={BRAND_INFO.phoneHref}
          className="text-xs font-medium text-ink-secondary hover:text-plum transition-colors whitespace-nowrap"
        >
          Or call {BRAND_INFO.phoneDisplay}
        </a>
      </div>
    </form>
  );
}
