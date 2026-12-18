import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { SITE_IMAGES, type SiteCopy } from '../lib/content';

interface HeroSectionProps {
  copy: SiteCopy;
}

export function HeroSection({ copy }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="home"
      className="border-b border-[var(--border-subtle)] bg-[var(--surface-beige)]"
    >
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6 lg:py-4">
            <p className="text-sm font-medium tracking-wide text-[var(--emerald)]">
              {copy.hero.kicker}
            </p>

            <h1 className="mt-4 text-balance font-editorial text-[clamp(2.45rem,4.4vw,3.9rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[var(--navy)]">
              {copy.hero.headline}
            </h1>

            <p className="mt-6 max-w-[48ch] text-base leading-relaxed text-[var(--navy-muted)] sm:text-lg">
              {copy.hero.subtitle}
            </p>

            <div className="my-8 flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-14 bg-[var(--emerald)]" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[var(--emerald)]" />
              <span className="h-px w-24 bg-[var(--border-strong)]" />
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--emerald)] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-[var(--emerald-hover)] sm:text-base"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[var(--navy)]/25 bg-white px-6 py-3 text-sm font-semibold text-[var(--navy)] whitespace-nowrap shrink-0 transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-[var(--navy)] sm:text-base"
              >
                {copy.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-sand)] aspect-[4/3] lg:aspect-auto lg:min-h-[460px]">
              {!imageError ? (
                <img
                  src={SITE_IMAGES.heroLisbon}
                  alt={copy.hero.imageAlt}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFE8DC] to-[#DCE8E4] p-8 text-center">
                  <p className="font-editorial text-xl text-[var(--navy)]">
                    Lisbon · Portugal
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
