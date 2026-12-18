import { en } from './en';
import { ptPT } from './pt-PT';
import type { Locale, LocaleMeta, TranslationDictionary } from './types';

export type { Locale, LocaleMeta, TranslationDictionary } from './types';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALE_STORAGE_KEY = 'pme_locale';

/**
 * Registry of active locales.
 * Designed so Spanish ('es') and French ('fr') can be enabled cleanly by adding
 * their dictionaries and metadata entries here.
 */
export const AVAILABLE_LOCALES: readonly LocaleMeta[] = [
  {
    code: 'en',
    shortLabel: 'EN',
    nativeLabel: 'English',
    htmlLang: 'en',
    ogLocale: 'en_GB',
  },
  {
    code: 'pt-PT',
    shortLabel: 'PT',
    nativeLabel: 'Português (PT)',
    htmlLang: 'pt-PT',
    ogLocale: 'pt_PT',
  },
] as const;

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en,
  'pt-PT': ptPT,
};

export function isSupportedLocale(value: unknown): value is Locale {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(TRANSLATIONS, value);
}

export function getTranslation(locale: Locale): TranslationDictionary {
  return TRANSLATIONS[locale] ?? TRANSLATIONS[DEFAULT_LOCALE];
}

export function getLocaleMeta(locale: Locale): LocaleMeta {
  return AVAILABLE_LOCALES.find((item) => item.code === locale) ?? AVAILABLE_LOCALES[0];
}

export function resolveInitialLocale(storedValue?: string | null): Locale {
  if (isSupportedLocale(storedValue)) {
    return storedValue;
  }
  return DEFAULT_LOCALE;
}

export function readStoredLocale(): Locale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE;
  }
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return resolveInitialLocale(saved);
  } catch {
    return DEFAULT_LOCALE;
  }
}

export function persistLocale(locale: Locale): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}
