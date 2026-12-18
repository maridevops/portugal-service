import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { AVAILABLE_LOCALES, type Locale, type TranslationDictionary } from '../i18n';
import { CONTACT_INFO } from '../data/services';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

interface NavbarProps {
  locale: Locale;
  t: TranslationDictionary;
  onLocaleChange: (locale: Locale) => void;
}

export function Navbar({ locale, t, onLocaleChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = buildGeneralWhatsAppUrl(locale);

  const navItems = [
    { href: '#services', label: t.nav.services },
    { href: '#how-it-works', label: t.nav.howItWorks },
    { href: '#benefits', label: t.nav.whyUs },
    { href: '#faq', label: t.nav.faq },
    { href: '#request-form', label: t.nav.requestForm },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#0B1C34] whitespace-nowrap shrink-0 hover:text-[#057A55] transition-colors duration-150"
        >
          {CONTACT_INFO.brandName}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-slate-600 hover:text-[#0B1C34] transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#057A55] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + primary action */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageSwitcherAria}
            className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
          >
            {AVAILABLE_LOCALES.map((loc) => {
              const active = loc.code === locale;
              return (
                <button
                  key={loc.code}
                  type="button"
                  onClick={() => onLocaleChange(loc.code)}
                  aria-pressed={active}
                  aria-label={loc.nativeLabel}
                  className={`min-h-[34px] min-w-[38px] rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-[#0B1C34] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0B1C34]'
                  }`}
                >
                  {loc.shortLabel}
                </button>
              );
            })}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#057A55] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#046C4E] transition-colors duration-150"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.whatsappCta}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-panel"
            aria-label={mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0B1C34] hover:bg-slate-50 transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-panel"
          className="lg:hidden border-b border-slate-200 bg-white shadow-lg"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#0B1C34] hover:bg-slate-50 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-slate-100">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkClick}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#057A55] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#046C4E] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
