import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export function Newsletter() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successRef, setSuccessRef] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }

    const digits = contact.replace(/[\s\-()+]/g, '');
    if (digits.length < 10 || digits.length > 15 || !/^\d+$/.test(digits)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name.trim(),
          mobileNumber: contact.trim(),
          enquiryType: 'Collection Enquiry',
          message: 'Requested updates on new bridal and festive arrivals at Jewel Ishq Malad West.',
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setError(data.error || 'Could not register your request. Please try again.');
        return;
      }
      setSuccessRef(data.referenceId);
      setName('');
      setContact('');
    } catch {
      setError('Network error. Please call +91 96531 15512.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-blush/65 border-t border-soft-champagne/80">
      <div className="mx-auto max-w-[900px] px-4 sm:px-8 text-center">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-antique-gold">
          Store Updates &amp; Bridal Previews
        </p>
        <h2 className="mt-2 font-serif text-[26px] sm:text-[34px] font-medium text-ink leading-tight">
          Hear About Fresh Arrivals First
        </h2>
        <p className="mt-2.5 text-sm text-ink-secondary max-w-lg mx-auto leading-relaxed">
          Leave your name and mobile number to receive a personal follow-up when new wedding and festive designs arrive at our Malad West boutique.
        </p>

        {successRef ? (
          <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-white border border-success/30 px-6 py-3 text-xs sm:text-sm font-medium text-success">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Thank you. Request saved (Ref: {successRef}).</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-xl mx-auto space-y-3">
            {error && (
              <p role="alert" className="inline-flex items-center gap-1.5 text-xs text-error font-medium">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{error}</span>
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div className="sm:col-span-4">
                <label htmlFor="nl-name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="nl-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full min-h-[44px] rounded-full border border-[#DDD6CB] bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none"
                />
              </div>
              <div className="sm:col-span-5">
                <label htmlFor="nl-phone" className="sr-only">
                  Mobile Number
                </label>
                <input
                  id="nl-phone"
                  type="tel"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Mobile number (+91)"
                  className="w-full min-h-[44px] rounded-full border border-[#DDD6CB] bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-plum focus:outline-none tabular-nums"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[44px] px-5 py-2.5 rounded-full bg-plum text-white text-xs font-semibold hover:bg-burgundy transition-colors disabled:opacity-60 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{submitting ? 'Sending...' : 'Notify Me'}</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
