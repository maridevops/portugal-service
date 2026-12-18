import { ArrowDown, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT,
  SERVICES,
  buildWhatsAppUrl,
  getPriceRangeLabel,
  type Locale,
  type SiteCopy,
} from '../lib/content';

interface HeroSectionProps {
  copy: SiteCopy;
  locale: Locale;
  copied: boolean;
  onCopyPhone: () => void;
}

export function HeroSection({ copy, locale, copied, onCopyPhone }: HeroSectionProps) {
  const priceRange = getPriceRangeLabel(SERVICES);
  const whatsappHref = buildWhatsAppUrl(locale);

  return (
    <section
      id="inicio"
      className="mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="mb-4 text-sm font-medium text-[var(--accent)]">
              {copy.hero.eyebrow}
            </p>
            <h1 className="text-balance text-[clamp(2.6rem,5.4vw,4.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[var(--ink)]">
              {copy.hero.headline}
            </h1>
            <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              {copy.hero.lead}
            </p>

            <div className="my-8 flex max-w-md items-center" aria-hidden="true">
              <span className="h-px flex-1 bg-[var(--border)]" />
              <span className="h-2 w-20 bg-[var(--accent)]" />
              <span className="h-px flex-1 bg-[var(--border)]" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-ink)] whitespace-nowrap shrink-0 transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] sm:text-base"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.hero.primaryCta}</span>
            </a>

            <a
              href={CONTACT.phoneHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-[var(--accent)] sm:text-base"
            >
              <Phone className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span>{copy.hero.secondaryCta}</span>
            </a>
          </div>
        </div>

        <aside
          aria-label={copy.hero.summaryHeading}
          className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <p className="font-serif-editorial text-lg font-semibold text-[var(--ink)]">
              {copy.hero.summaryHeading}
            </p>

            <dl className="mt-5 divide-y divide-[var(--border)]">
              <div className="py-3.5 first:pt-0">
                <dt className="text-xs font-medium text-[var(--muted)]">
                  {copy.hero.summaryItems.coverageLabel}
                </dt>
                <dd className="mt-1 text-base font-medium text-[var(--ink)]">
                  {copy.hero.summaryItems.coverageValue}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs font-medium text-[var(--muted)]">
                  {copy.hero.summaryItems.scopeLabel}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
                  {copy.hero.summaryItems.scopeValue}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="text-xs font-medium text-[var(--muted)]">
                  {copy.hero.summaryItems.pricingLabel}
                </dt>
                <dd className="mt-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <span className="font-serif-editorial text-2xl font-bold tabular-nums whitespace-nowrap shrink-0 text-[var(--ink)]">
                    {priceRange}
                  </span>
                  <span className="text-xs text-[var(--muted)]">
                    {copy.hero.summaryItems.pricingDetail}
                  </span>
                </dd>
              </div>

              <div className="pt-3.5">
                <dt className="text-xs font-medium text-[var(--muted)]">
                  {copy.hero.summaryItems.directLineLabel}
                </dt>
                <dd className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={CONTACT.phoneHref}
                    className="font-serif-editorial text-xl font-bold tabular-nums whitespace-nowrap text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)]"
                  >
                    {CONTACT.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={onCopyPhone}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 text-xs font-semibold text-[var(--ink)] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                        <span>{copy.hero.summaryItems.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.hero.summaryItems.copyNumber}</span>
                      </>
                    )}
                  </button>
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 border-t border-[var(--border)] pt-4">
            <a
              href="#servicos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] whitespace-nowrap transition-opacity duration-150 hover:opacity-80"
            >
              <span>{copy.hero.summaryItems.viewPrices}</span>
              <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
