import {
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  Truck,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { SERVICE_OPTIONS, SITE_CONFIG } from '../data/siteData';

interface QuoteSectionProps {
  prefilledDetails: string;
  onPrefillConsumed: () => void;
}

interface QuoteSubmission {
  name: string;
  phone: string;
  service: string;
  details: string;
  message: string;
  primaryUrl: string;
  secondaryUrl: string;
}

export function QuoteSection({
  prefilledDetails,
  onPrefillConsumed,
}: QuoteSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    details?: string;
  }>({});
  const [submission, setSubmission] = useState<QuoteSubmission | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!prefilledDetails) return;
    setDetails((prev) => {
      if (!prev.trim()) return `${prefilledDetails}\n`;
      if (prev.includes(prefilledDetails)) return prev;
      return `${prefilledDetails}\n${prev}`;
    });
    setSubmission(null);
    onPrefillConsumed();
  }, [prefilledDetails, onPrefillConsumed]);

  function copyText(key: string, text: string) {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedKey(key);
        window.setTimeout(() => setCopiedKey(null), 2000);
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: { name?: string; phone?: string; details?: string } = {};

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, '').trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const cleanDetails = details.trim();

    if (!cleanName) {
      nextErrors.name = 'Please enter your name.';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!cleanDetails) {
      nextErrors.details =
        'Please share product, temperature, pickup/drop location, and quantity.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = [
      'Hello VR Cold Logistics,',
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Service: ${service}`,
      `Details: ${cleanDetails}`,
    ].join('\n');

    const encoded = encodeURIComponent(message);
    setSubmission({
      name: cleanName,
      phone: cleanPhone,
      service,
      details: cleanDetails,
      message,
      primaryUrl: `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`,
      secondaryUrl: `https://wa.me/${SITE_CONFIG.secondaryWhatsappNumber}?text=${encoded}`,
    });
  }

  return (
    <section
      id="quote"
      className="scroll-mt-16 border-t border-slate-200 bg-slate-50 py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Get a quote
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Call us, or send the details on WhatsApp.
          </p>

          <dl className="mt-8 space-y-6 border-t border-slate-200 pt-8">
            <div>
              <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Phone className="h-4 w-4 text-[#0267b3]" />
                Phone / WhatsApp
              </dt>
              <dd className="mt-2 space-y-2">
                {[SITE_CONFIG.primaryPhone, SITE_CONFIG.secondaryPhone].map(
                  (num) => (
                    <div key={num} className="flex items-center gap-3">
                      <a
                        href={`tel:+91${num}`}
                        className="text-base font-semibold tabular-nums text-[#0267b3] underline-offset-4 hover:underline"
                      >
                        {num}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyText(num, num)}
                        aria-label={`Copy ${num}`}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
                      >
                        {copiedKey === num ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  )
                )}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <MapPin className="h-4 w-4 text-[#0267b3]" />
                Location
              </dt>
              <dd className="mt-1 text-base text-slate-600">
                {SITE_CONFIG.location}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                <Truck className="h-4 w-4 text-[#0267b3]" />
                Service
              </dt>
              <dd className="mt-1 text-base text-slate-600">
                {SITE_CONFIG.serviceScope}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            {!submission ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Your name
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your name"
                    autoComplete="name"
                    className={`h-11 w-full rounded-lg border bg-slate-50 px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white sm:text-base ${
                      errors.name ? 'border-rose-400' : 'border-slate-200 focus:border-[#0267b3]'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Phone
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    inputMode="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="Phone"
                    autoComplete="tel"
                    className={`h-11 w-full rounded-lg border bg-slate-50 px-4 text-sm tabular-nums text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white sm:text-base ${
                      errors.phone ? 'border-rose-400' : 'border-slate-200 focus:border-[#0267b3]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Service type
                  </label>
                  <select
                    id="quote-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-900 transition-colors focus:border-[#0267b3] focus:bg-white sm:text-base"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Load details
                  </label>
                  <textarea
                    id="quote-details"
                    rows={4}
                    value={details}
                    onChange={(e) => {
                      setDetails(e.target.value);
                      if (errors.details) setErrors((p) => ({ ...p, details: undefined }));
                    }}
                    placeholder="Product, temperature, pickup and drop location, quantity..."
                    className={`w-full rounded-lg border bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:bg-white sm:text-base ${
                      errors.details ? 'border-rose-400' : 'border-slate-200 focus:border-[#0267b3]'
                    }`}
                  />
                  {errors.details && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.details}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0267b3] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#025596] sm:text-base"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send on WhatsApp</span>
                </button>
              </form>
            ) : (
              <div className="space-y-5">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Your quote message is ready
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Open WhatsApp below to send these details directly to our dispatch team.
                  </p>
                </div>

                <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-sm leading-relaxed text-slate-800">
                  {submission.message}
                </pre>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={submission.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0267b3] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#025596]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span className="tabular-nums">
                      WhatsApp {SITE_CONFIG.primaryPhone}
                    </span>
                  </a>

                  <a
                    href={submission.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50"
                  >
                    <MessageCircle className="h-4 w-4 text-[#0267b3]" />
                    <span className="tabular-nums">
                      WhatsApp {SITE_CONFIG.secondaryPhone}
                    </span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => copyText('quote-msg', submission.message)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    {copiedKey === 'quote-msg' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span>Message copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy message</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmission(null)}
                    className="text-sm font-medium text-slate-600 underline-offset-4 hover:text-slate-900 hover:underline"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
