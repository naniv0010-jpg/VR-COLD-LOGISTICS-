import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#how-it-works' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        <a
          href="#top"
          aria-label={SITE_CONFIG.brandFull}
          className="font-display flex shrink-0 items-center whitespace-nowrap text-lg font-extrabold tracking-tight text-slate-900"
        >
          {!logoError ? (
            <img
              src={SITE_CONFIG.logoImage}
              alt="VR Cold Logistics logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-11 w-auto rounded object-contain sm:h-12"
            />
          ) : (
            <span>
              <span className="text-sky-700">{SITE_CONFIG.brandPrefix}</span>{' '}
              <span>{SITE_CONFIG.brandSuffix}</span>
            </span>
          )}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#quote"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#0267b3] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#025596] sm:inline-flex"
          >
            Get a Quote
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-[#0267b3] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#025596]"
            >
              Get a Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
