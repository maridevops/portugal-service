import { ArrowRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { SiteCopy } from '../lib/content';

interface FaqSectionProps {
  copy: SiteCopy;
}

export function FaqSection({ copy }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(
    copy.faqSection.items[0]?.id ?? null,
  );

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4 lg:self-start lg:sticky lg:top-24">
            <p className="text-sm font-medium text-[var(--emerald)]">
              {copy.faqSection.kicker}
            </p>
            <h2 className="mt-2.5 text-balance font-editorial text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--navy)]">
              {copy.faqSection.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--navy-muted)] sm:text-base">
              {copy.faqSection.intro}
            </p>

            <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-beige)] p-6">
              <p className="text-sm leading-relaxed text-[var(--navy)]">
                {copy.faqSection.assessmentPrompt}
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--emerald)] transition-colors duration-150 hover:text-[var(--emerald-hover)]"
              >
                <span>{copy.faqSection.assessmentCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {copy.faqSection.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div key={item.id} className="py-1">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer transition-colors duration-150 hover:text-[var(--emerald)]"
                      >
                        <span className="font-editorial text-lg font-medium leading-snug text-[var(--navy)] sm:text-xl">
                          {item.question}
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-5 w-5 shrink-0 text-[var(--emerald)] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="pb-6 pr-8 text-sm leading-relaxed text-[var(--navy-muted)] sm:text-[0.95rem]"
                      >
                        {item.answer}
                      </div>
                    )}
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
