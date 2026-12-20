import {
  ArrowRight,
  FileCheck2,
  Fish,
  Flower2,
  IceCreamCone,
  Leaf,
  MapPin,
  Milk,
  PhoneCall,
  Pill,
  Route,
  ShieldCheck,
  Snowflake,
  Truck,
  Users,
} from 'lucide-react';
import { INDUSTRIES, PROCESS_STEPS, REASONS, SERVICES } from '../data/siteData';

function ServiceIcon({ name }: { name: (typeof SERVICES)[number]['iconName'] }) {
  const cls = 'h-5 w-5 text-[#0267b3]';
  switch (name) {
    case 'MapPin':
      return <MapPin className={cls} />;
    case 'Route':
      return <Route className={cls} />;
    case 'Truck':
      return <Truck className={cls} />;
    case 'PhoneCall':
      return <PhoneCall className={cls} />;
  }
}

function ReasonIcon({ name }: { name: (typeof REASONS)[number]['iconName'] }) {
  const cls = 'h-5 w-5 text-sky-300';
  switch (name) {
    case 'Snowflake':
      return <Snowflake className={cls} />;
    case 'ShieldCheck':
      return <ShieldCheck className={cls} />;
    case 'Users':
      return <Users className={cls} />;
    case 'FileCheck2':
      return <FileCheck2 className={cls} />;
  }
}

function IndustryIcon({ name }: { name: (typeof INDUSTRIES)[number]['iconName'] }) {
  const cls = 'h-5 w-5 text-[#0267b3] transition-transform duration-150 group-hover:scale-110';
  switch (name) {
    case 'Milk':
      return <Milk className={cls} />;
    case 'Fish':
      return <Fish className={cls} />;
    case 'IceCreamCone':
      return <IceCreamCone className={cls} />;
    case 'Pill':
      return <Pill className={cls} />;
    case 'Leaf':
      return <Leaf className={cls} />;
    case 'Flower2':
      return <Flower2 className={cls} />;
  }
}

export function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-16 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            What we do
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Refrigerated vehicles for your goods, within Bangalore and beyond.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 transition-colors duration-150 hover:border-sky-300/80 hover:bg-white sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-100/80">
                    <ServiceIcon name={service.iconName} />
                  </div>
                  <span className="font-display text-sm font-semibold tabular-nums text-slate-400">
                    {service.number}
                  </span>
                </div>
                <h3 className="font-display mt-5 text-xl font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseSection() {
  return (
    <section id="why-us" className="scroll-mt-16 bg-[#0a2238] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why choose VR Cold Logistics
          </h2>
          <p className="mt-3 text-base text-sky-100/85 sm:text-lg">
            The cold chain has no room for breaks. We plan for that.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {REASONS.map((reason) => (
            <article
              key={reason.title}
              className="rounded-xl border border-sky-200/15 bg-[#0f2f4b] p-6 transition-colors duration-150 hover:border-sky-300/35 sm:p-7"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-400/15">
                <ReasonIcon name={reason.iconName} />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold tracking-wide text-white">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200/90 sm:text-base">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustriesSection({
  onSelectIndustry,
}: {
  onSelectIndustry: (presetNote: string) => void;
}) {
  return (
    <section id="industries" className="scroll-mt-16 bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Industries we serve
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              Anything that needs to stay cold.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            Select an industry to pre-fill your quote request.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <button
              key={industry.name}
              type="button"
              onClick={() => onSelectIndustry(industry.presetNote)}
              className="group flex min-h-16 w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 text-left transition-colors duration-150 hover:border-sky-400 hover:bg-sky-50/40"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50">
                  <IndustryIcon name={industry.iconName} />
                </div>
                <span className="font-display text-base font-semibold text-slate-900">
                  {industry.name}
                </span>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-slate-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#0267b3]" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="how-it-works" className="scroll-mt-16 bg-[#0a2238] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            How it works
          </h2>
          <p className="mt-3 text-base text-sky-100/85 sm:text-lg">
            Simple from first call to final delivery.
          </p>
        </div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col rounded-xl border border-sky-200/15 bg-[#0f2f4b] p-6"
            >
              <span className="font-display inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0284c7] text-sm font-bold tabular-nums text-white">
                {item.step}
              </span>
              <h3 className="font-display mt-5 text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200/90">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
