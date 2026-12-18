import type { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  meta: {
    title: 'Portugal Made Easy | Administrative Services, NIF & NISS Assistance in Portugal',
    description:
      'Professional administrative assistance in Portugal for expats, immigrants, and freelancers. Transparent pricing for NIF, NISS, address change, and self-employment registration.',
  },
  nav: {
    services: 'Services',
    howItWorks: 'How It Works',
    whyUs: 'Why Choose Us',
    faq: 'FAQ',
    requestForm: 'Request Form',
    whatsappCta: 'WhatsApp',
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
    languageSwitcherAria: 'Select language',
  },
  hero: {
    eyebrow: 'Administrative Assistance in Portugal',
    title: 'Your new life in Portugal starts here.',
    subtitle:
      'Professional administrative assistance for expats, immigrants and freelancers. We simplify Portuguese bureaucracy so you can focus on your new life.',
    primaryCta: 'Explore Our Services',
    secondaryCta: 'Contact Us on WhatsApp',
    trustHighlights: [
      'Transparent fixed fees',
      'English & Portuguese support',
      'Direct WhatsApp guidance',
    ],
    imageAlt: 'Golden hour panoramic view over Lisbon rooftops and the Tagus River in Portugal',
  },
  services: {
    eyebrow: 'Services & Pricing',
    title: 'Clear administrative assistance for every step in Portugal',
    subtitle:
      'Select the service you need to start a direct WhatsApp conversation or send your details through our request form.',
    requestButton: 'Request Service',
    requestCustomButton: 'Request Custom Service',
    useFormLink: 'Or complete the request form',
    customPriceLabel: 'Custom request',
    assistanceFeeNote:
      'Prices shown correspond to the private administrative assistance services provided by Portugal Made Easy.',
    items: {
      nif: {
        name: 'NIF – Tax Identification Number',
        shortName: 'NIF',
        subtitle: 'Número de Identificação Fiscal',
        description:
          'Guidance and administrative assistance to obtain your Portuguese tax identification number for banking, rental agreements, work, or daily life in Portugal.',
        whatsappMessage:
          "Hello! I'm interested in the NIF service (€40). Could you please provide more information about the process?",
      },
      niss: {
        name: 'NISS – Social Security Number',
        shortName: 'NISS',
        subtitle: 'Número de Identificação da Segurança Social',
        description:
          'Structured support for requesting your Portuguese Social Security identification number, essential for employment contracts and independent work.',
        whatsappMessage:
          "Hello! I'm interested in the NISS service (€130). Could you please provide more information about the process?",
      },
      'change-address': {
        name: 'Change of Address',
        shortName: 'Change of Address',
        subtitle: 'Official record address update',
        description:
          'Administrative assistance to update your registered address in Portuguese records accurately when moving to or relocating within Portugal.',
        whatsappMessage:
          "Hello! I'm interested in the Change of Address service (€40). Could you please provide more information about the process?",
      },
      'update-social-security': {
        name: 'Update Social Security Details',
        shortName: 'Update Social Security Details',
        subtitle: 'Segurança Social profile updates',
        description:
          'Assistance with correcting or updating your personal and administrative details registered with Portuguese Social Security.',
        whatsappMessage:
          "Hello! I'm interested in the Update Social Security Details service (€20). Could you please provide more information about the process?",
      },
      'self-employment': {
        name: 'Self-Employment Activity Registration',
        shortName: 'Self-Employment Activity Registration',
        subtitle: 'Freelancer & independent worker setup',
        description:
          'Clear guidance to register your independent activity in Portugal so freelancers and sole traders can start invoicing properly.',
        whatsappMessage:
          "Hello! I'm interested in the Self-Employment Activity Registration service (€40). Could you please provide more information about the process?",
      },
      other: {
        name: 'Other Services',
        shortName: 'Other Services',
        subtitle: 'Tailored administrative inquiry',
        description:
          'Need help with a different administrative procedure in Portugal? Describe what you need and we will confirm whether we can assist and share the details.',
        whatsappMessage:
          "Hello! I'm looking for assistance with another administrative service in Portugal. Could you let me know if you can help?",
      },
    },
  },
  howItWorks: {
    eyebrow: 'How It Works',
    title: 'A straightforward three-step process',
    subtitle:
      'Designed for international clients moving to or already living in Portugal who want clarity from the first message.',
    steps: [
      {
        number: '01',
        title: 'Step 1 — Choose your service',
        description:
          'Review our administrative services and pricing, then reach out via WhatsApp or the request form with your inquiry.',
      },
      {
        number: '02',
        title: 'Step 2 — Receive personalized guidance',
        description:
          'We review your situation, clarify what applies to your case, and explain the next steps and required documentation directly.',
      },
      {
        number: '03',
        title: 'Step 3 — Follow the administrative process',
        description:
          'Stay informed throughout your administrative procedure with clear communication until the requested assistance is completed.',
      },
    ],
  },
  benefits: {
    eyebrow: 'Why Choose Us?',
    title: 'Built around clarity, accessibility, and direct human support',
    subtitle:
      'Relocating or working independently in a new country brings unfamiliar procedures. We keep administrative assistance practical and easy to navigate.',
    items: [
      {
        id: 'transparent-pricing',
        title: 'Transparent Pricing',
        description:
          'Clear fixed assistance fees displayed upfront for each listed service, so you know the service cost before getting started.',
      },
      {
        id: 'personalized-assistance',
        title: 'Personalized Assistance',
        description:
          'Every request is reviewed individually according to your residency status, goals, and specific administrative needs in Portugal.',
      },
      {
        id: 'multilingual-support',
        title: 'Multilingual Support',
        description:
          'Full communication in English and European Portuguese, helping international residents understand each step without language barriers.',
      },
      {
        id: 'convenient-communication',
        title: 'Convenient Communication',
        description:
          'Reach us directly on WhatsApp or by phone for responsive, straightforward coordination from abroad or within Portugal.',
      },
      {
        id: 'administrative-guidance',
        title: 'Administrative Guidance',
        description:
          'Step-by-step orientation on Portuguese administrative processes for expats, immigrants, and self-employed professionals.',
      },
    ],
  },
  form: {
    eyebrow: 'Interactive Inquiry',
    title: 'How can we help you?',
    subtitle:
      'Share a few basic details below. We will format your inquiry into a ready-to-send WhatsApp message with the relevant service fee.',
    privacyBannerTitle: 'Privacy-first inquiry',
    privacyBannerText:
      'Please do not enter passport numbers, tax IDs, bank details, or upload personal documents in this form. No form data is stored in a website database.',
    selectedFeeLabel: 'Listed assistance fee',
    selectedFeeDisclaimer:
      'Fee corresponds to private administrative assistance. Any case-specific details are confirmed directly during contact.',
    customQuoteText: 'Confirmed directly after reviewing your request',
    fields: {
      fullName: 'Full name',
      fullNamePlaceholder: 'e.g. Alex Morgan',
      nationality: 'Nationality',
      nationalityPlaceholder: 'e.g. United Kingdom, United States, Brazil',
      countryOfResidence: 'Current country of residence',
      countryOfResidencePlaceholder: 'e.g. Portugal, Germany, Canada',
      inPortugal: 'Are you currently in Portugal?',
      inPortugalYes: 'Yes, I am in Portugal',
      inPortugalNo: 'No, I am currently abroad',
      requiredService: 'Required service',
      requiredServicePlaceholder: 'Select a service',
      preferredLanguage: 'Preferred language',
      additionalInfo: 'Additional information',
      additionalInfoPlaceholder:
        'Briefly describe your situation or questions (please do not include passport or ID numbers).',
      additionalInfoHint: 'Optional — keep sensitive personal numbers out of this message.',
    },
    languageOptions: {
      en: 'English',
      pt: 'Português (Portugal)',
    },
    errors: {
      fullNameRequired: 'Please enter your full name.',
      nationalityRequired: 'Please enter your nationality.',
      countryRequired: 'Please enter your current country of residence.',
      inPortugalRequired: 'Please indicate whether you are currently in Portugal.',
      serviceRequired: 'Please select the service you need.',
    },
    submitButton: 'Send Request via WhatsApp',
    resultTitle: 'Your WhatsApp message is ready',
    resultSubtitle:
      'Review the formatted inquiry below and open WhatsApp to send it directly to +351 924 440 447.',
    openWhatsappButton: 'Open WhatsApp Now',
    copyMessageButton: 'Copy Message',
    copiedFeedback: 'Copied to clipboard',
    editRequestButton: 'Edit details',
    whatsappPreview: {
      greeting: 'Hello Portugal Made Easy! I would like to request administrative assistance:',
      nameLabel: 'Full name',
      nationalityLabel: 'Nationality',
      residenceLabel: 'Current country of residence',
      inPortugalLabel: 'Currently in Portugal',
      serviceLabel: 'Required service',
      listedFeeLabel: 'Listed assistance fee',
      preferredLanguageLabel: 'Preferred language',
      additionalInfoLabel: 'Additional information',
      closing: 'Could you please guide me on the next steps?',
    },
  },
  about: {
    eyebrow: 'About & Transparency',
    title: 'Dedicated private administrative support for international clients in Portugal',
    lead:
      'Portugal Made Easy provides independent administrative assistance tailored to foreigners, expats, immigrants, and freelancers navigating Portuguese paperwork.',
    body:
      'Whether you are preparing your relocation from abroad or settling into life and self-employment in Portugal, we focus on clear communication, transparent service fees, and practical administrative orientation.',
    imageAlt: 'Classic Lisbon architecture with limestone facades and azulejo tiles in sunlit Baixa-Chiado',
    disclaimerTitle: 'Independent Private Service Notice',
    disclaimerBody:
      'Portugal Made Easy is an independent private administrative assistance provider and does not represent, nor is affiliated with, any Portuguese government authority or public institution. All listed prices apply strictly to the private administrative assistance services provided.',
    reviewsTitle: 'Client Feedback',
    reviewsSubtitle:
      'We publish only verified feedback from real clients—never invented reviews, ratings, or estimates.',
    reviewsEmptyTitle: 'Verified client reviews coming soon',
    reviewsEmptyBody:
      'This space is reserved for genuine client testimonials as clients choose to share their experience with Portugal Made Easy.',
    reviewsCta: 'Worked with us? Share your feedback on WhatsApp',
    reviewsWhatsappMessage:
      'Hello Portugal Made Easy! I would like to share feedback about the administrative assistance I received.',
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Common questions about administrative assistance in Portugal',
    subtitle:
      'Clear general answers without guesswork. Because requirements and timelines can vary by individual case, we confirm all specifics personally before you proceed.',
    directHelpPrompt: 'Have a specific question about your situation?',
    directHelpLink: 'Ask us directly on WhatsApp',
    items: [
      {
        id: 'what-is-nif',
        question: 'What is a NIF?',
        answer:
          'A NIF (Número de Identificação Fiscal) is Portugal’s nine-digit tax identification number. It is commonly needed for everyday administrative and financial matters in Portugal, such as signing a lease, opening a bank account, setting up utilities, or registering work activity.',
      },
      {
        id: 'what-is-niss',
        question: 'What is a NISS?',
        answer:
          'A NISS (Número de Identificação da Segurança Social) is Portugal’s Social Security identification number. It identifies individuals within the Portuguese Social Security system and is generally required for employment contracts and self-employed work.',
      },
      {
        id: 'before-arriving',
        question: 'Can I request assistance before arriving in Portugal?',
        answer:
          'You are welcome to contact us before arriving in Portugal. Whether a specific procedure can be initiated remotely depends on the service and your individual situation—message us on WhatsApp and we will confirm what applies to your case.',
      },
      {
        id: 'documents-needed',
        question: 'What documents will I need?',
        answer:
          'Required documentation varies depending on the administrative service, your nationality, and your current residency status. Once you contact us with your chosen service, we will confirm the exact list of documents applicable to your situation. Please do not send sensitive documents through the website form.',
      },
      {
        id: 'how-long',
        question: 'How long does the process take?',
        answer:
          'Processing times depend on the type of service, the completeness of the required information, and the schedules of the relevant Portuguese authorities. Contact us directly on WhatsApp so we can explain the current steps for your specific request.',
      },
      {
        id: 'how-to-pay',
        question: 'How can I pay for the service?',
        answer:
          'Available payment methods and instructions are confirmed directly with you during our WhatsApp consultation before any assistance begins, ensuring full clarity before you commit.',
      },
      {
        id: 'government-fees',
        question: 'Are government fees included?',
        answer:
          'The prices listed on this website correspond solely to the private administrative assistance services provided by Portugal Made Easy. If any official government or third-party fees apply to your specific case, we will clarify that with you directly during personalized guidance.',
      },
    ],
  },
  finalCta: {
    title: 'Ready to start your journey in Portugal?',
    subtitle:
      'Tell us which administrative service you need and receive clear, personalized guidance in English or Portuguese.',
    phoneLabel: 'Direct Phone & WhatsApp',
    primaryButton: 'Get Started',
    secondaryButton: 'Contact on WhatsApp',
    imageAlt: 'Evening view of Praça do Comércio waterfront and the Tagus River in Lisbon, Portugal',
  },
  footer: {
    tagline:
      'Private administrative assistance in Portugal for expats, immigrants, and independent professionals.',
    navigationTitle: 'Navigation',
    contactTitle: 'Direct Contact',
    legalTitle: 'Transparency & Legal',
    privacyPolicyLink: 'Privacy Policy & Legal Notice',
    disclaimerShort:
      'Portugal Made Easy provides private administrative assistance and does not represent any Portuguese government institution.',
    pricingNotice:
      'All displayed prices represent our private administrative assistance fees.',
    copyright: '© Portugal Made Easy. All rights reserved.',
  },
  privacyModal: {
    title: 'Privacy Policy & Legal Notice',
    closeAria: 'Close privacy policy dialog',
    closeButton: 'Close',
    sections: [
      {
        heading: '1. Independent Private Assistance Notice',
        body: 'Portugal Made Easy operates as an independent private administrative assistance service. We are not affiliated with, endorsed by, or acting on behalf of the Portuguese Government, Autoridade Tributária (Finanças), Segurança Social, AIMA, or any other public institution. All prices shown on this website correspond strictly to our private administrative assistance services.',
      },
      {
        heading: '2. How Your Form Information Is Handled',
        body: 'This website does not store your inquiry form submissions in a backend database. When you complete the "How can we help you?" form, your responses are formatted locally in your browser solely to prepare a WhatsApp message that you choose to send to +351 924 440 447.',
      },
      {
        heading: '3. Sensitive Personal Data',
        body: 'Please do not submit passport numbers, identity card numbers, NIF/NISS numbers, bank details, or copies of official documents through the website inquiry form. Any documentation needed for your requested service is discussed only after direct contact.',
      },
      {
        heading: '4. Local Preferences & Cookies',
        body: 'We use your browser’s local storage strictly to remember your preferred website language (English or European Portuguese). We do not run invasive advertising trackers or sell personal information.',
      },
      {
        heading: '5. Direct Contact & Data Questions',
        body: 'If you have questions about how your inquiry is handled once you contact us, please reach out directly via WhatsApp or telephone at +351 924 440 447.',
      },
    ],
  },
  whatsapp: {
    generalGreeting:
      'Hello Portugal Made Easy! I would like to learn more about your administrative assistance services in Portugal.',
    floatingLabel: 'WhatsApp',
    floatingAria: 'Chat with Portugal Made Easy on WhatsApp',
  },
};
