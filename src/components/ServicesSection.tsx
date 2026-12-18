import { ArrowUpRight } from 'lucide-react';
import {
  SERVICES,
  buildWhatsAppUrl,
  formatEuroPrice,
  type Locale,
  type SiteCopy,
} from '../lib/content';

interface ServicesSectionProps {
  copy: SiteCopy;
  locale: Locale;
}

export function ServicesSection({ copy, locale }: ServicesSectionProps) {
  const customWhatsAppHref = buildWhatsAppUrl(locale, 'custom');

  return (
    <section
      id="servicos"
      className="border-t border-[var(--border)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:self-start lg:sticky lg:top-10">
            <h2 className="text-balance text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.015em] text-[var(--ink)]">
              {copy.services.heading}
            </h2>
            <p className="mt-3 text-base text-[var(--muted)]">
              {copy.services.subtitle}
            </p>

            <div className="mt-8 rounded-2xl bg-[var(--accent-soft)] p-6">
              <p className="font-serif-editorial text-lg italic leading-snug text-[var(--ink)]">
                {copy.services.customNote}
              </p>
              <a
                href={customWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--accent)] whitespace-nowrap transition-opacity duration-150 hover:opacity-80"
              >
                <span>{copy.services.customLinkLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              {SERVICES.map((service) => {
                const name = service.name[locale];
                const description = service.description[locale];
                const price = formatEuroPrice(service.priceEur);
                const href = buildWhatsAppUrl(locale, service);

                return (
                  <li
                    key={service.id}
                    className="group px-5 py-5 transition-colors duration-150 hover:bg-[var(--surface-subtle)]/50 first:rounded-t-2xl last:rounded-b-2xl sm:px-7 sm:py-6"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4">
                      <div className="flex min-w-0 items-baseline gap-3.5 sm:max-w-[62%]">
                        <span
                          aria-hidden="true"
                          className="font-serif-editorial text-sm font-semibold tabular-nums text-[var(--accent)] shrink-0"
                        >
                          {service.index}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-serif-editorial text-xl font-semibold leading-snug text-[var(--ink)] sm:text-[1.35rem]">
                            {name}
                          </h3>
                          <p className="mt-0.5 text-sm text-[var(--muted)]">
                            {description}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className="hidden h-px flex-1 min-w-[24px] border-b-2 border-dotted border-[var(--border)] sm:block"
                      />

                      <div className="flex items-center justify-between gap-4 pl-7 sm:pl-0 sm:justify-end shrink-0">
                        <span className="font-serif-editorial text-2xl font-bold tabular-nums text-[var(--ink)] sm:text-[1.8rem]">
                          {price}
                        </span>

                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${copy.services.requestAriaPrefix} ${name} (${price})`}
                          className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3.5 py-2 text-xs font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                        >
                          <span>{copy.services.requestAction}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
