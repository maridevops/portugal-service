import {
  CONTACT_INFO,
  buildDirectWhatsAppUrl,
  type Locale,
  type SiteCopy,
} from '../lib/content';
import { BrandMark } from './Header';

interface FooterProps {
  copy: SiteCopy;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onOpenPrivacy: () => void;
}

export function Footer({
  copy,
  locale,
  onLocaleChange,
  onOpenPrivacy,
}: FooterProps) {
  return (
    <footer className="bg-[var(--navy)] text-[#F7F3EC]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 font-editorial text-xl font-medium text-white whitespace-nowrap"
            >
              <BrandMark />
              <span>{copy.brand}</span>
            </a>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-[#C2CDD9]">
              {copy.footer.tagline}
            </p>

            <div className="mt-6">
              <div
                role="group"
                aria-label={copy.nav.languageLabel}
                className="inline-flex items-center rounded-lg border border-white/15 bg-white/5 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onLocaleChange('en')}
                  aria-pressed={locale === 'en'}
                  className={`min-h-[34px] min-w-[38px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors duration-150 ${
                    locale === 'en'
                      ? 'bg-[var(--emerald)] text-white'
                      : 'text-[#C2CDD9] hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onLocaleChange('pt')}
                  aria-pressed={locale === 'pt'}
                  className={`min-h-[34px] min-w-[38px] rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer transition-colors duration-150 ${
                    locale === 'pt'
                      ? 'bg-[var(--emerald)] text-white'
                      : 'text-[#C2CDD9] hover:text-white'
                  }`}
                >
                  PT
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white/90">
              {copy.footer.navigationHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C2CDD9]">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  {copy.nav.home}
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-white">
                  {copy.nav.services}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="transition-colors hover:text-white">
                  {copy.nav.howItWorks}
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  {copy.nav.about}
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  {copy.nav.faq}
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  {copy.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-white/90">
              {copy.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C2CDD9]">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="tabular-nums transition-colors hover:text-white"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={buildDirectWhatsAppUrl(locale)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-left text-sm text-[#C2CDD9] underline underline-offset-4 decoration-white/30 cursor-pointer transition-colors hover:text-white hover:decoration-white"
                >
                  {copy.footer.privacyPolicyButton}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-7">
          <p className="text-xs leading-relaxed text-[#B6C3D2]">
            <strong className="font-semibold text-white/90">
              {copy.footer.legalHeading}:
            </strong>{' '}
            {copy.footer.disclaimer}
          </p>
          <p className="mt-4 text-xs text-[#94A5B9]">{copy.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
