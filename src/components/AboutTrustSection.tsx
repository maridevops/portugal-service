import { Info, MessageSquarePlus } from 'lucide-react';
import { SITE_IMAGES } from '../data/services';
import type { TranslationDictionary } from '../i18n';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface AboutTrustSectionProps {
  t: TranslationDictionary;
}

export function AboutTrustSection({ t }: AboutTrustSectionProps) {
  const feedbackUrl = buildWhatsAppUrl(t.about.reviewsWhatsappMessage);

  return (
    <section id="about" className="bg-white py-20 sm:py-24 border-b border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Lisbon editorial architecture image */}
          <div className="lg:col-span-5">
            <div className="h-72 sm:h-80 lg:h-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <ResilientImage
                src={SITE_IMAGES.aboutLisbon}
                alt={t.about.imageAlt}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* Commercial presentation & legal clarity */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#057A55]">{t.about.eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1C34] sm:text-4xl">
                {t.about.title}
              </h2>
              <p className="mt-5 text-base font-medium leading-relaxed text-[#0B1C34]">
                {t.about.lead}
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {t.about.body}
              </p>
            </div>

            {/* Independent private assistance notice */}
            <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-6">
              <div className="flex items-start gap-3">
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0B1C34]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#0B1C34]">
                    {t.about.disclaimerTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {t.about.disclaimerBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated, honest Client Feedback area (zero invented reviews or ratings) */}
        <div className="mt-16 pt-14 border-t border-slate-200/80">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h3 className="font-display text-2xl font-semibold text-[#0B1C34]">
                {t.about.reviewsTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t.about.reviewsSubtitle}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F7F9FB] p-6 lg:max-w-lg">
              <p className="font-sans text-sm font-semibold text-[#0B1C34]">
                {t.about.reviewsEmptyTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {t.about.reviewsEmptyBody}
              </p>
              <a
                href={feedbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#057A55] hover:text-[#046C4E] transition-colors"
              >
                <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.about.reviewsCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
