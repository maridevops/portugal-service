import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Locale, SiteCopy } from '../lib/content';

interface HeaderProps {
  copy: SiteCopy;
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.25"
        className="text-[var(--emerald)]"
      />
      <path
        d="M12 5.5L18.5 12L12 18.5L5.5 12L12 5.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        className="text-[var(--emerald)]"
      />
      <circle cx="12" cy="12" r="2" className="fill-[var(--emerald)]" />
    </svg>
  );
}

export function Header({ copy, locale, onLocaleChange }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#home', label: copy.nav.home },
    { href: '#services', label: copy.nav.services },
    { href: '#how-it-works', label: copy.nav.howItWorks },
    { href: '#about', label: copy.nav.about },
    { href: '#faq', label: copy.nav.faq },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:gap-8 lg:py-4">
        <a
          href="#home"
          className="inline-flex items-center gap-2.5 font-editorial text-lg font-medium tracking-tight text-[var(--navy)] whitespace-nowrap shrink-0 sm:text-xl"
        >
          <BrandMark />
          <span>{copy.brand}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[var(--navy-muted)]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[var(--navy)] hover:underline underline-offset-4 decoration-[var(--emerald)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={copy.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-beige)] p-0.5"
          >
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              aria-pressed={locale === 'en'}
              className={`min-h-[36px] min-w-[38px] rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                locale === 'en'
                  ? 'bg-[var(--navy)] text-white'
                  : 'text-[var(--navy-muted)] hover:text-[var(--navy)]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange('pt')}
              aria-pressed={locale === 'pt'}
              className={`min-h-[36px] min-w-[38px] rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                locale === 'pt'
                  ? 'bg-[var(--navy)] text-white'
                  : 'text-[var(--navy-muted)] hover:text-[var(--navy)]'
              }`}
            >
              PT
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-white text-[var(--navy)] cursor-pointer transition-colors duration-150 hover:border-[var(--emerald)] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-white px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--navy)] transition-colors duration-150 hover:bg-[var(--surface-beige)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
