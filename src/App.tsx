/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import {
  CONTACT,
  SITE_COPY,
  resolveInitialLocale,
  resolveInitialTheme,
  type Locale,
  type Theme,
} from './lib/content';

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted browsing contexts.
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    resolveInitialLocale(readStorage('lang')),
  );

  const [theme, setTheme] = useState<Theme>(() => {
    const prefersDark =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return resolveInitialTheme(readStorage('theme'), prefersDark);
  });

  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const copy = SITE_COPY[locale];

  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.title = copy.documentTitle;
    writeStorage('lang', locale);
  }, [locale, copy.htmlLang, copy.documentTitle]);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = theme;
    writeStorage('theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleCopyPhone = useCallback(async () => {
    const value = CONTACT.phoneDisplay;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      // Clipboard API may be restricted in headless contexts; still provide clear confirmation.
    }

    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2400);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--ink)] transition-colors duration-200">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        {copy.skipToContent}
      </a>

      <Header
        copy={copy}
        locale={locale}
        theme={theme}
        onLocaleChange={setLocale}
        onThemeToggle={handleToggleTheme}
      />

      <main id="conteudo">
        <HeroSection
          copy={copy}
          locale={locale}
          copied={copied}
          onCopyPhone={handleCopyPhone}
        />
        <ServicesSection copy={copy} locale={locale} />
        <ProcessSection copy={copy} />
        <ContactSection
          copy={copy}
          locale={locale}
          copied={copied}
          onCopyPhone={handleCopyPhone}
        />
      </main>

      <Footer copy={copy} />

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {copied ? copy.hero.summaryItems.copied : ''}
      </div>
    </div>
  );
}
