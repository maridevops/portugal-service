import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT,
  buildWhatsAppUrl,
  type Locale,
  type SiteCopy,
} from '../lib/content';

interface ContactSectionProps {
  copy: SiteCopy;
  locale: Locale;
  copied: boolean;
  onCopyPhone: () => void;
}

export function ContactSection({
  copy,
  locale,
  copied,
  onCopyPhone,
}: ContactSectionProps) {
  const whatsappHref = buildWhatsAppUrl(locale);

  return (
    <section id="contacto" className="py-8 pb-16 sm:py-12 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-3xl border border-[var(--navy-border)] bg-[var(--navy-panel)] px-6 py-10 text-[var(--on-navy)] sm:px-12 sm:py-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <h2 className="text-balance text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.015em] text-[var(--on-navy)]">
                {copy.contact.heading}
              </h2>
              <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-[var(--on-navy-muted)] sm:text-lg">
                {copy.contact.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-block font-serif-editorial text-[clamp(1.85rem,4.6vw,3.15rem)] font-bold leading-none tabular-nums whitespace-nowrap text-[var(--on-navy)] transition-colors duration-150 hover:text-[#5dbdaf]"
                >
                  {CONTACT.phoneDisplay}
                </a>

                <button
                  type="button"
                  onClick={onCopyPhone}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[var(--navy-border)] bg-white/5 px-3.5 py-2 text-xs font-semibold text-[var(--on-navy)] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:border-[#5dbdaf]/60 hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#5dbdaf]" aria-hidden="true" />
                      <span>{copy.contact.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--on-navy-muted)]" aria-hidden="true" />
                      <span>{copy.contact.copyNumber}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#5dbdaf] px-6 py-3 text-sm font-semibold text-[#0b1628] whitespace-nowrap shrink-0 transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#74cebf] sm:text-base"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.contact.primaryCta}</span>
              </a>

              <a
                href={CONTACT.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#5dbdaf]/70 px-5 py-3 text-sm font-semibold text-[var(--on-navy)] whitespace-nowrap shrink-0 transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-[#5dbdaf] hover:bg-[#5dbdaf]/10 sm:text-base"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#5dbdaf]" aria-hidden="true" />
                <span>{copy.contact.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
