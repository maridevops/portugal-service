import { Moon, Sun } from 'lucide-react';
import type { Locale, SiteCopy, Theme } from '../lib/content';

interface HeaderProps {
  copy: SiteCopy;
  locale: Locale;
  theme: Theme;
  onLocaleChange: (locale: Locale) => void;
  onThemeToggle: () => void;
}

export function Header({
  copy,
  locale,
  theme,
  onLocaleChange,
  onThemeToggle,
}: HeaderProps) {
  return (
    <header className="border-b border-[var(--border)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-8 sm:py-4 lg:gap-8 lg:py-5">
        <a
          href="#inicio"
          className="font-serif-editorial text-base font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 sm:text-xl"
        >
          {copy.brand}
        </a>

        <nav
          aria-label={copy.nav.services}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--muted)]"
        >
          <a
            href="#servicos"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[var(--ink)] hover:underline underline-offset-4"
          >
            {copy.nav.services}
          </a>
          <a
            href="#como"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[var(--ink)] hover:underline underline-offset-4"
          >
            {copy.nav.howItWorks}
          </a>
          <a
            href="#contacto"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[var(--ink)] hover:underline underline-offset-4"
          >
            {copy.nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={copy.controls.languageGroupLabel}
            className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            <button
              type="button"
              onClick={() => onLocaleChange('pt')}
              aria-pressed={locale === 'pt'}
              className={`min-h-[38px] min-w-[36px] sm:min-w-[40px] rounded-md px-2.5 sm:px-3 py-1.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                locale === 'pt'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => onLocaleChange('en')}
              aria-pressed={locale === 'en'}
              className={`min-h-[38px] min-w-[36px] sm:min-w-[40px] rounded-md px-2.5 sm:px-3 py-1.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                locale === 'en'
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onThemeToggle}
            aria-label={
              theme === 'dark' ? copy.controls.switchToLight : copy.controls.switchToDark
            }
            aria-pressed={theme === 'dark'}
            className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shrink-0 cursor-pointer transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
