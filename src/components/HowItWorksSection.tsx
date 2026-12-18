import { ClipboardList, MessageSquareText, CheckCircle2 } from 'lucide-react';
import type { TranslationDictionary } from '../i18n';

interface HowItWorksSectionProps {
  t: TranslationDictionary;
}

const STEP_ICONS = [ClipboardList, MessageSquareText, CheckCircle2] as const;

export function HowItWorksSection({ t }: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      className="bg-[#F7F9FB] py-20 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#057A55]">{t.howItWorks.eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1C34] sm:text-4xl">
            {t.howItWorks.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {t.howItWorks.subtitle}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {t.howItWorks.steps.map((step, index) => {
            const Icon = STEP_ICONS[index];
            return (
              <li
                key={step.number}
                className="relative flex flex-col rounded-xl border border-slate-200 bg-white p-7"
              >
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100">
                  <span className="font-display text-3xl font-semibold text-[#057A55] tabular-nums">
                    {step.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0B1C34]/6 text-[#0B1C34]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-[#0B1C34]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
