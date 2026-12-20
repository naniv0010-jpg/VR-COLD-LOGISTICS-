import { MessageCircle, Phone, Snowflake } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteData';

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const directWhatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello VR Cold Logistics, I need a refrigerated vehicle quote.'
  )}`;

  return (
    <section
      id="top"
      className="hero-cold-gradient relative overflow-hidden border-b border-sky-900/40 text-white"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="mb-4 text-sm font-medium tracking-wide text-sky-200">
            Bangalore, Karnataka · Refrigerated Transport
          </p>

          <h1 className="font-display text-[clamp(2.1rem,3.9vw,3.35rem)] font-extrabold leading-[1.08] tracking-tight text-white">
            Cold storage vehicles in Bangalore for local &amp; outstation delivery.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-sky-100/95 sm:text-lg">
            Freshness, safety and on-time delivery for your chilled and frozen goods.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.primaryPhoneIntl}`}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-white px-5 text-sm font-bold text-[#0a2238] shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-sky-50"
            >
              <Phone className="h-4 w-4 text-[#0267b3]" />
              <span className="tabular-nums">Call {SITE_CONFIG.primaryPhone}</span>
            </a>

            <a
              href={`tel:${SITE_CONFIG.secondaryPhoneIntl}`}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-sky-200/40 bg-white/10 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/20"
            >
              <Phone className="h-4 w-4 text-sky-200" />
              <span className="tabular-nums">{SITE_CONFIG.secondaryPhone}</span>
            </a>

            <a
              href={directWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-sky-200/40 bg-white/10 px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4 text-sky-200" />
              <span>WhatsApp us</span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-sky-100/90">
            <span>Freshness</span>
            <span aria-hidden="true" className="text-sky-300/70">
              ·
            </span>
            <span>Safety</span>
            <span aria-hidden="true" className="text-sky-300/70">
              ·
            </span>
            <span>On time</span>
          </div>
        </div>

        <div className="flex items-center lg:col-span-6">
          <div className="w-full overflow-hidden rounded-2xl bg-white p-3 shadow-2xl shadow-slate-950/30 sm:p-4">
            {!imageError ? (
              <img
                src={SITE_CONFIG.heroImage}
                alt="VR Cold Logistics refrigerated Tata Intra V30 truck — Freshness, Safety, On Time — Call 9916373585"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="aspect-[700/466] w-full rounded-xl object-contain"
              />
            ) : (
              <div className="flex aspect-[700/466] w-full flex-col items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-blue-100 p-8 text-center">
                <Snowflake className="mb-3 h-12 w-12 text-[#0267b3]" />
                <p className="font-display text-2xl font-extrabold text-[#0a2238]">
                  VR Cold Logistics
                </p>
                <p className="mt-2 text-sm font-medium text-slate-600">
                  Freshness · Safety · On Time
                </p>
                <p className="mt-4 text-xl font-bold tabular-nums text-[#0267b3]">
                  {SITE_CONFIG.primaryPhone}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
