import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { TranslationDictionary } from '../i18n';

interface PrivacyModalProps {
  open: boolean;
  t: TranslationDictionary;
  onClose: () => void;
}

export function PrivacyModal({ open, t, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071326]/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <h2
            id="privacy-modal-title"
            className="font-display text-2xl font-semibold text-[#0B1C34]"
          >
            {t.privacyModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.privacyModal.closeAria}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-[#0B1C34] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          {t.privacyModal.sections.map((section) => (
            <section key={section.heading}>
              <h3 className="font-sans text-sm font-semibold text-[#0B1C34]">
                {section.heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-8 border-t border-slate-200 pt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-lg bg-[#0B1C34] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#13294B] transition-colors cursor-pointer"
          >
            {t.privacyModal.closeButton}
          </button>
        </div>
      </div>
    </div>
  );
}
