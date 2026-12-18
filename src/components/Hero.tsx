import { ArrowDownRight, MessageCircle } from 'lucide-react';
import type { Locale, TranslationDictionary } from '../i18n';
import { SITE_IMAGES } from '../data/services';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  locale: Locale;
  t: TranslationDictionary;
}

export function Hero({ locale, t }: HeroProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl(locale);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-[#0B1C34] text-white"
    >
      {/* Full-bleed Lisbon golden hour photography */}
      <div className="absolute inset-0 -z-10">
        <ResilientImage
          src={SITE_IMAGES.heroLisbon}
          alt={t.hero.imageAlt}
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured deep-navy gradient scrim ensuring >= 4.5:1 legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071326]/92 via-[#0B1C34]/78 to-[#0B1C34]/42"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#071326]/70 via-transparent to-[#071326]/30"
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-emerald-300 mb-4">
            {t.hero.eyebrow}
          </p>

          <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {t.hero.title}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg sm:leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <a
              href="#services"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shadow-sm hover:bg-[#046C4E] transition-colors duration-150"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-xs hover:bg-white/20 transition-colors duration-150"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </a>
          </div>

          {/* Unboxed factual highlights (zero pills, typographic separators) */}
          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-slate-200/90 sm:text-sm">
            {t.hero.trustHighlights.map((highlight, idx) => (
              <span key={highlight} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-emerald-300/80">
                    ·
                  </span>
                )}
                <span>{highlight}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
