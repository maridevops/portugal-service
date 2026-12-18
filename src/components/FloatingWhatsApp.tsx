import { MessageCircle } from 'lucide-react';
import {
  buildDirectWhatsAppUrl,
  type Locale,
  type SiteCopy,
} from '../lib/content';

interface FloatingWhatsAppProps {
  copy: SiteCopy;
  locale: Locale;
}

export function FloatingWhatsApp({ copy, locale }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildDirectWhatsAppUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.floatingWhatsApp.ariaLabel}
      className="fixed right-5 bottom-5 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[var(--emerald)] px-4 text-sm font-semibold text-white shadow-lg shadow-[var(--navy)]/15 transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-[var(--emerald-hover)] sm:right-6 sm:bottom-6"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">
        {copy.floatingWhatsApp.tooltip}
      </span>
    </a>
  );
}
