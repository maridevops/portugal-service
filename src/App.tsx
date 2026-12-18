/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PrivacyModal } from './components/PrivacyModal';
import { ProcessSection } from './components/ProcessSection';
import { ProfilesSection } from './components/ProfilesSection';
import { ServicesSection } from './components/ServicesSection';
import {
  SITE_COPY,
  resolveInitialLocale,
  type ClientProfile,
  type FormServiceOption,
  type Locale,
  type ServiceId,
} from './lib/content';

function readStoredLocale(): string | null {
  try {
    return window.localStorage.getItem('pme_lang');
  } catch {
    return null;
  }
}

function writeStoredLocale(locale: Locale): void {
  try {
    window.localStorage.setItem('pme_lang', locale);
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    resolveInitialLocale(readStoredLocale()),
  );
  const [selectedServiceId, setSelectedServiceId] =
    useState<FormServiceOption>('nif');
  const [activeProfile, setActiveProfile] = useState<ClientProfile | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const copy = SITE_COPY[locale];

  useEffect(() => {
    document.documentElement.lang = copy.seo.htmlLang;
    document.title = copy.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.seo.description);
    }
    writeStoredLocale(locale);
  }, [locale, copy.seo.htmlLang, copy.seo.title, copy.seo.description]);

  const handleSelectProfile = useCallback((profile: ClientProfile) => {
    setActiveProfile(profile);
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleRequestService = useCallback((serviceId: ServiceId) => {
    setSelectedServiceId(serviceId);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.setTimeout(() => {
      const nameInput = document.getElementById('lead-name');
      if (nameInput instanceof HTMLInputElement) {
        nameInput.focus({ preventScroll: true });
      }
    }, 350);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--surface-white)] text-[var(--navy)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--emerald)] focus:px-4 py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {copy.skipToContent}
      </a>

      <Header copy={copy} locale={locale} onLocaleChange={setLocale} />

      <main id="main-content">
        <HeroSection copy={copy} />
        <ProfilesSection
          copy={copy}
          locale={locale}
          onSelectProfile={handleSelectProfile}
        />
        <ServicesSection
          copy={copy}
          locale={locale}
          activeProfile={activeProfile}
          onClearProfileFilter={() => setActiveProfile(null)}
          onRequestService={handleRequestService}
        />
        <ProcessSection copy={copy} />
        <AboutSection copy={copy} />
        <FaqSection copy={copy} />
        <ContactSection
          copy={copy}
          locale={locale}
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>

      <Footer
        copy={copy}
        locale={locale}
        onLocaleChange={setLocale}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <FloatingWhatsApp copy={copy} locale={locale} />
      <PrivacyModal
        open={privacyOpen}
        copy={copy}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
