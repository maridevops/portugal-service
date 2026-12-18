import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import type { Locale, TranslationDictionary } from '../i18n';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface FaqSectionProps {
  locale: Locale;
  t: TranslationDictionary;
}

export function FaqSection({ locale, t }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);
  const whatsappUrl = buildGeneralWhatsAppUrl(locale);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#F7F9FB] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#057A55]">{t.faq.eyebrow}</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1C34] sm:text-4xl">
              {t.faq.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {t.faq.subtitle}
            </p>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-sm font-medium text-[#0B1C34]">{t.faq.directHelpPrompt}</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[42px] items-center gap-2 text-sm font-semibold text-[#057A55] hover:text-[#046C4E] transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.faq.directHelpLink}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
              {t.faq.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full min-h-[60px] items-center justify-between gap-4 px-6 py-5 text-left font-sans text-base font-semibold text-[#0B1C34] hover:bg-slate-50/80 transition-colors duration-150 cursor-pointer"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#057A55]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={panelId}
                        className="px-6 pb-6 pt-0 text-sm leading-relaxed text-slate-600"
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
