import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteData';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div className="flex flex-col items-center sm:items-start">
          {!logoError ? (
            <img
              src={SITE_CONFIG.logoImage}
              alt="VR Cold Logistics logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-12 w-auto rounded object-contain"
            />
          ) : (
            <p className="font-display text-base font-bold text-slate-900">
              <span className="text-sky-700">{SITE_CONFIG.brandPrefix}</span>{' '}
              {SITE_CONFIG.brandSuffix}
            </p>
          )}
          <p className="mt-2 text-sm text-slate-500">
            {SITE_CONFIG.location} · {SITE_CONFIG.serviceScope}
          </p>
        </div>

        <div className="flex flex-col items-center gap-1.5 text-sm text-slate-500 sm:items-end">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 tabular-nums">
            <a
              href={`tel:${SITE_CONFIG.primaryPhoneIntl}`}
              className="font-medium text-slate-700 hover:text-[#0267b3]"
            >
              {SITE_CONFIG.primaryPhone}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`tel:${SITE_CONFIG.secondaryPhoneIntl}`}
              className="font-medium text-slate-700 hover:text-[#0267b3]"
            >
              {SITE_CONFIG.secondaryPhone}
            </a>
          </div>
          <p className="text-xs text-slate-500">
            © 2026 {SITE_CONFIG.brandFull}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
