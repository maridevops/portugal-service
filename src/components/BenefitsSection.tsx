import {
  BadgeEuro,
  Compass,
  Globe2,
  MessageSquare,
  UserCheck,
} from 'lucide-react';
import type { TranslationDictionary } from '../i18n';

interface BenefitsSectionProps {
  t: TranslationDictionary;
}

const BENEFIT_ICONS = [BadgeEuro, UserCheck, Globe2, MessageSquare, Compass] as const;

export function BenefitsSection({ t }: BenefitsSectionProps) {
  return (
    <section id="benefits" className="bg-white py-20 sm:py-24 border-b border-slate-200/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#057A55]">{t.benefits.eyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1C34] sm:text-4xl">
              {t.benefits.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.benefits.subtitle}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {t.benefits.items.map((item, index) => {
                const Icon = BENEFIT_ICONS[index] ?? Compass;
                const isWide = index === t.benefits.items.length - 1;
                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border border-slate-200 bg-[#F7F9FB] p-6 ${
                      isWide ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#057A55]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#0B1C34]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
