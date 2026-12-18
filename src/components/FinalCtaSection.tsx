import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, SITE_IMAGES } from '../data/services';
import type { Locale, TranslationDictionary } from '../i18n';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface FinalCtaSectionProps {
  locale: Locale;
  t: TranslationDictionary;
}

export function FinalCtaSection({ locale, t }: FinalCtaSectionProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl(locale);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative isolate overflow-hidden rounded-2xl bg-[#0B1C34] px-6 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute inset-0 -z-10">
            <ResilientImage
              src={SITE_IMAGES.ctaWaterfront}
              alt={t.finalCta.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#071326]/95 via-[#0B1C34]/85 to-[#0B1C34]/68"
            />
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {t.finalCta.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200">
                {t.finalCta.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#request-form"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#046C4E] transition-colors duration-150"
                >
                  <span>{t.finalCta.primaryButton}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap backdrop-blur-xs hover:bg-white/20 transition-colors duration-150"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.finalCta.secondaryButton}</span>
                </a>
              </div>
            </div>

            <div className="border-t border-white/15 pt-6 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <p className="text-xs font-medium text-emerald-300">{t.finalCta.phoneLabel}</p>
              <a
                href={`tel:${CONTACT_INFO.phoneTel}`}
                className="mt-2 inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-tight text-white tabular-nums hover:text-emerald-300 transition-colors sm:text-3xl"
              >
                <Phone className="h-5 w-5 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
