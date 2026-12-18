import type { ServiceId } from '../data/services';

/**
 * Active supported locales.
 * To add Spanish ('es') or French ('fr') in the future:
 * 1. Add 'es' or 'fr' to the Locale union below.
 * 2. Create src/i18n/es.ts (or fr.ts) implementing TranslationDictionary.
 * 3. Register it inside TRANSLATIONS and AVAILABLE_LOCALES in src/i18n/index.ts.
 */
export type Locale = 'en' | 'pt-PT';

export interface LocaleMeta {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
  htmlLang: string;
  ogLocale: string;
}

export interface ServiceCopy {
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  whatsappMessage: string;
}

export interface StepCopy {
  number: string;
  title: string;
  description: string;
}

export interface BenefitCopy {
  id: string;
  title: string;
  description: string;
}

export interface FaqItemCopy {
  id: string;
  question: string;
  answer: string;
}

export interface TranslationDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    services: string;
    howItWorks: string;
    whyUs: string;
    faq: string;
    requestForm: string;
    whatsappCta: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageSwitcherAria: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustHighlights: readonly [string, string, string];
    imageAlt: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    requestButton: string;
    requestCustomButton: string;
    useFormLink: string;
    customPriceLabel: string;
    assistanceFeeNote: string;
    items: Record<ServiceId, ServiceCopy>;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: readonly [StepCopy, StepCopy, StepCopy];
  };
  benefits: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: readonly BenefitCopy[];
  };
  form: {
    eyebrow: string;
    title: string;
    subtitle: string;
    privacyBannerTitle: string;
    privacyBannerText: string;
    selectedFeeLabel: string;
    selectedFeeDisclaimer: string;
    customQuoteText: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      nationality: string;
      nationalityPlaceholder: string;
      countryOfResidence: string;
      countryOfResidencePlaceholder: string;
      inPortugal: string;
      inPortugalYes: string;
      inPortugalNo: string;
      requiredService: string;
      requiredServicePlaceholder: string;
      preferredLanguage: string;
      additionalInfo: string;
      additionalInfoPlaceholder: string;
      additionalInfoHint: string;
    };
    languageOptions: {
      en: string;
      pt: string;
    };
    errors: {
      fullNameRequired: string;
      nationalityRequired: string;
      countryRequired: string;
      inPortugalRequired: string;
      serviceRequired: string;
    };
    submitButton: string;
    resultTitle: string;
    resultSubtitle: string;
    openWhatsappButton: string;
    copyMessageButton: string;
    copiedFeedback: string;
    editRequestButton: string;
    whatsappPreview: {
      greeting: string;
      nameLabel: string;
      nationalityLabel: string;
      residenceLabel: string;
      inPortugalLabel: string;
      serviceLabel: string;
      listedFeeLabel: string;
      preferredLanguageLabel: string;
      additionalInfoLabel: string;
      closing: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    imageAlt: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    reviewsTitle: string;
    reviewsSubtitle: string;
    reviewsEmptyTitle: string;
    reviewsEmptyBody: string;
    reviewsCta: string;
    reviewsWhatsappMessage: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directHelpPrompt: string;
    directHelpLink: string;
    items: readonly FaqItemCopy[];
  };
  finalCta: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    primaryButton: string;
    secondaryButton: string;
    imageAlt: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    contactTitle: string;
    legalTitle: string;
    privacyPolicyLink: string;
    disclaimerShort: string;
    pricingNotice: string;
    copyright: string;
  };
  privacyModal: {
    title: string;
    closeAria: string;
    closeButton: string;
    sections: readonly {
      heading: string;
      body: string;
    }[];
  };
  whatsapp: {
    generalGreeting: string;
    floatingLabel: string;
    floatingAria: string;
  };
}
