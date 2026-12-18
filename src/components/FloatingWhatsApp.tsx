import { MessageCircle } from 'lucide-react';
import type { Locale, TranslationDictionary } from '../i18n';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface FloatingWhatsAppProps {
  locale: Locale;
  t: TranslationDictionary;
}

export function FloatingWhatsApp({ locale, t }: FloatingWhatsAppProps) {
  const whatsappUrl = buildGeneralWhatsAppUrl(locale);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.floatingAria}
      className="fixed bottom-4 right-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#057A55] px-4 text-sm font-semibold text-white shadow-lg ring-1 ring-black/5 hover:bg-[#046C4E] hover:-translate-y-0.5 transition-all duration-150 sm:bottom-6 sm:right-6 sm:h-12 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">{t.whatsapp.floatingLabel}</span>
    </a>
  );
}
