import { X } from 'lucide-react';
import { useEffect } from 'react';
import type { SiteCopy } from '../lib/content';

interface PrivacyModalProps {
  open: boolean;
  copy: SiteCopy;
  onClose: () => void;
}

export function PrivacyModal({ open, copy, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--navy)]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2
            id="privacy-modal-title"
            className="font-editorial text-2xl font-medium text-[var(--navy)]"
          >
            {copy.privacyModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.privacyModal.closeLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--navy)] cursor-pointer transition-colors hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--navy-muted)]">
          {copy.privacyModal.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
