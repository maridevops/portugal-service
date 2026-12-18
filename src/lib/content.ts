export type Locale = 'en' | 'pt';

export type ServiceId =
  | 'nif'
  | 'niss'
  | 'change-of-address'
  | 'social-security-update'
  | 'activity-registration';

export type FormServiceOption = ServiceId | 'other';

export interface ServiceDefinition {
  id: ServiceId;
  icon: 'file-text' | 'shield-check' | 'map-pin' | 'user-check' | 'briefcase';
  priceEur: number;
  shortLabel: Record<Locale, string>;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  summary: Record<Locale, string>;
  assistanceExplanation: Record<Locale, string>;
  purposes: Record<Locale, string[]>;
}

export interface ClientProfile {
  id: 'moving' | 'working' | 'freelancers';
  image: string;
  imageAlt: Record<Locale, string>;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  relatedServiceIds: ServiceId[];
  ctaLabel: Record<Locale, string>;
}

export interface ProcessStepItem {
  number: string;
  icon: 'compass' | 'message-square' | 'check-circle';
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SiteCopy {
  seo: {
    title: string;
    description: string;
    htmlLang: string;
  };
  brand: string;
  skipToContent: string;
  nav: {
    home: string;
    services: string;
    howItWorks: string;
    about: string;
    faq: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  servicesSection: {
    kicker: string;
    heading: string;
    intro: string;
    purposesHeading: string;
    howWeHelpHeading: string;
    requestButton: string;
    fixedFeeNote: string;
    filterResetLabel: string;
    filteredNoticePrefix: string;
  };
  profilesSection: {
    kicker: string;
    heading: string;
    intro: string;
    relatedLabel: string;
  };
  aboutSection: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    pillars: {
      title: string;
      text: string;
    }[];
    imageAlt: string;
  };
  processSection: {
    kicker: string;
    heading: string;
    intro: string;
    steps: ProcessStepItem[];
  };
  faqSection: {
    kicker: string;
    heading: string;
    intro: string;
    items: FaqItem[];
    assessmentPrompt: string;
    assessmentCta: string;
  };
  contactSection: {
    kicker: string;
    heading: string;
    intro: string;
    directHeading: string;
    directDescription: string;
    phoneLabel: string;
    whatsappDirectLabel: string;
    privateNotice: string;
    form: {
      title: string;
      nameLabel: string;
      namePlaceholder: string;
      nationalityLabel: string;
      nationalityOptional: string;
      nationalityPlaceholder: string;
      serviceLabel: string;
      otherServiceOption: string;
      countryLabel: string;
      countryPlaceholder: string;
      languageLabel: string;
      languageOptions: {
        en: string;
        pt: string;
      };
      messageLabel: string;
      messageOptional: string;
      messagePlaceholder: string;
      selectedFeeLabel: string;
      customFeeLabel: string;
      submitLabel: string;
      errors: {
        nameRequired: string;
        countryRequired: string;
      };
      confirmation: {
        heading: string;
        description: string;
        openWhatsAppButton: string;
        editRequestButton: string;
        summaryServiceLabel: string;
        summaryFeeLabel: string;
        summaryNameLabel: string;
        summaryCountryLabel: string;
      };
    };
  };
  floatingWhatsApp: {
    ariaLabel: string;
    tooltip: string;
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    contactHeading: string;
    legalHeading: string;
    privacyPolicyButton: string;
    disclaimer: string;
    copyright: string;
  };
  privacyModal: {
    title: string;
    closeLabel: string;
    paragraphs: string[];
  };
}

export const BRAND_NAME = 'Portugal Made Easy';

export const CONTACT_INFO = {
  phoneDisplay: '+351 924 440 447',
  phoneHref: 'tel:+351924440447',
  whatsappNumber: '351924440447',
} as const;

export const SITE_IMAGES = {
  heroLisbon: '/src/assets/images/hero_lisbon_alfama_1797602982208.jpg',
  profileMoving: '/src/assets/images/profile_moving_portugal_1797602984558.jpg',
  profileWorking: '/src/assets/images/profile_working_portugal_1797602985065.jpg',
  profileFreelancers: '/src/assets/images/profile_freelancers_portugal_1797602985463.jpg',
  aboutStudio: '/src/assets/images/about_lisbon_studio_1797602985895.jpg',
} as const;

export const SERVICES: readonly ServiceDefinition[] = [
  {
    id: 'nif',
    icon: 'file-text',
    priceEur: 40,
    shortLabel: { en: 'NIF', pt: 'NIF' },
    name: {
      en: 'NIF — Tax Identification Number',
      pt: 'NIF — Número de Identificação Fiscal',
    },
    subtitle: {
      en: 'Tax Identification Number',
      pt: 'Identificação Fiscal em Portugal',
    },
    summary: {
      en: 'The Portuguese Tax Identification Number is used for tax and financial identification in Portugal. It is commonly required for activities such as opening a bank account, signing contracts and managing tax obligations.',
      pt: 'O Número de Identificação Fiscal (NIF) é utilizado para identificação fiscal e financeira em Portugal. É frequentemente necessário para abrir conta bancária, celebrar contratos e gerir obrigações fiscais.',
    },
    assistanceExplanation: {
      en: 'We guide you step by step through the administrative preparation of your NIF request, review your situation individually, and explain each stage clearly so you know what to expect.',
      pt: 'Acompanhamos a preparação administrativa do seu pedido de NIF passo a passo, avaliamos o seu caso de forma personalizada e explicamos cada etapa com clareza.',
    },
    purposes: {
      en: [
        'Opening a Portuguese bank account',
        'Signing rental, utility, or service contracts',
        'Managing personal tax identification in Portugal',
      ],
      pt: [
        'Abertura de conta bancária em Portugal',
        'Celebração de contratos de arrendamento ou serviços',
        'Gestão da identificação fiscal pessoal em Portugal',
      ],
    },
  },
  {
    id: 'niss',
    icon: 'shield-check',
    priceEur: 130,
    shortLabel: { en: 'NISS', pt: 'NISS' },
    name: {
      en: 'NISS — Social Security Identification Number',
      pt: 'NISS — Número de Identificação da Segurança Social',
    },
    subtitle: {
      en: 'Social Security Identification Number',
      pt: 'Identificação na Segurança Social',
    },
    summary: {
      en: 'The NISS identifies individuals within the Portuguese Social Security system and is commonly relevant to employment and social security contributions.',
      pt: 'O NISS identifica os cidadãos no sistema de Segurança Social português e é habitualmente relevante para relações laborais e contribuições sociais.',
    },
    assistanceExplanation: {
      en: 'We assist you in organizing your administrative request, clarify the appropriate pathway for your personal context, and keep you informed throughout the submission process.',
      pt: 'Auxiliamos na organização do pedido administrativo, esclarecemos o enquadramento adequado à sua situação e mantemo-lo informado ao longo do acompanhamento.',
    },
    purposes: {
      en: [
        'Employment onboarding in Portugal',
        'Social Security registration and contributions',
        'Self-employed professional administration',
      ],
      pt: [
        'Integração em contratos de trabalho em Portugal',
        'Registo e contribuições na Segurança Social',
        'Enquadramento administrativo de trabalhadores independentes',
      ],
    },
  },
  {
    id: 'change-of-address',
    icon: 'map-pin',
    priceEur: 40,
    shortLabel: { en: 'Change of Address', pt: 'Alteração de Morada' },
    name: {
      en: 'Change of Address',
      pt: 'Alteração de Morada',
    },
    subtitle: {
      en: 'Official Record Address Update',
      pt: 'Atualização de Morada nos Registos',
    },
    summary: {
      en: 'Administrative assistance with updating your registered address when moving to a new residence in Portugal.',
      pt: 'Apoio administrativo na atualização da sua morada registada quando muda para uma nova residência em Portugal.',
    },
    assistanceExplanation: {
      en: 'We help organize the administrative update of your residence details and guide you through the confirmation steps so your records remain consistent.',
      pt: 'Ajudamos a organizar a atualização administrativa dos seus dados de residência e orientamos nos passos de confirmação para manter os registos atualizados.',
    },
    purposes: {
      en: [
        'Moving from abroad to a Portuguese address',
        'Relocating to a new home within Portugal',
        'Keeping administrative correspondence up to date',
      ],
      pt: [
        'Mudança de morada do estrangeiro para Portugal',
        'Alteração para uma nova habitação em Portugal',
        'Manutenção da correspondência administrativa atualizada',
      ],
    },
  },
  {
    id: 'social-security-update',
    icon: 'user-check',
    priceEur: 20,
    shortLabel: { en: 'Social Security Update', pt: 'Segurança Social' },
    name: {
      en: 'Social Security Details Update',
      pt: 'Atualização de Dados da Segurança Social',
    },
    subtitle: {
      en: 'Personal Information Correction',
      pt: 'Correção ou Atualização de Registo',
    },
    summary: {
      en: 'Assistance with correcting or updating personal information registered with the Portuguese Social Security system.',
      pt: 'Apoio na correção ou atualização de dados pessoais registados no sistema de Segurança Social em Portugal.',
    },
    assistanceExplanation: {
      en: 'We review which personal details need to be corrected or updated and guide you through submitting the administrative request cleanly.',
      pt: 'Verificamos quais os dados pessoais que necessitam de atualização ou correção e orientamos na submissão administrativa do pedido.',
    },
    purposes: {
      en: [
        'Updating contact or identification details',
        'Correcting personal record discrepancies',
        'Keeping Social Security profile details current',
      ],
      pt: [
        'Atualização de contactos ou elementos de identificação',
        'Correção de divergências no registo pessoal',
        'Manutenção dos dados da Segurança Social atualizados',
      ],
    },
  },
  {
    id: 'activity-registration',
    icon: 'briefcase',
    priceEur: 40,
    shortLabel: { en: 'Activity Registration', pt: 'Abertura de Atividade' },
    name: {
      en: 'Self-Employment Activity Registration',
      pt: 'Abertura de Atividade',
    },
    subtitle: {
      en: 'Independent Professional Registration',
      pt: 'Registo de Trabalhador Independente',
    },
    summary: {
      en: 'Administrative assistance for freelancers and independent professionals who need to register their professional activity in Portugal.',
      pt: 'Apoio administrativo para freelancers e profissionais independentes que precisam de registar a sua atividade profissional em Portugal.',
    },
    assistanceExplanation: {
      en: 'We support you with the administrative steps involved in registering independent activity and clarify the practical information needed for your situation.',
      pt: 'Apoiamos nos passos administrativos do registo de atividade independente e esclarecemos as informações práticas necessárias ao seu enquadramento.',
    },
    purposes: {
      en: [
        'Starting freelance or consulting work in Portugal',
        'Registering independent professional activity',
        'Structuring administrative setup for independent billing',
      ],
      pt: [
        'Início de trabalho freelance ou consultoria em Portugal',
        'Registo administrativo de atividade por conta própria',
        'Organização administrativa para emissão de faturas',
      ],
    },
  },
] as const;

export const CLIENT_PROFILES: readonly ClientProfile[] = [
  {
    id: 'moving',
    image: SITE_IMAGES.profileMoving,
    imageAlt: {
      en: 'Sunlit cobblestone street in Lisbon with traditional Portuguese facades and a classic yellow tram',
      pt: 'Rua soalheira de calçada em Lisboa com fachadas tradicionais portuguesas e um elétrico amarelo clássico',
    },
    title: {
      en: 'Moving to Portugal',
      pt: 'Mudar para Portugal',
    },
    description: {
      en: 'For individuals and families planning a move to Portugal who want clear, organized administrative support from the very first step.',
      pt: 'Para pessoas e famílias que planeiam mudar-se para Portugal e procuram apoio administrativo claro e organizado desde o início.',
    },
    relatedServiceIds: ['nif', 'change-of-address'],
    ctaLabel: {
      en: 'View relocation services',
      pt: 'Ver serviços para mudança',
    },
  },
  {
    id: 'working',
    image: SITE_IMAGES.profileWorking,
    imageAlt: {
      en: 'Two international professionals collaborating at a bright wooden office table in Lisbon beside sunlit arched windows',
      pt: 'Dois profissionais internacionais a trabalhar numa mesa luminosa em Lisboa junto a janelas em arco soalheiras',
    },
    title: {
      en: 'Working in Portugal',
      pt: 'Trabalhar em Portugal',
    },
    description: {
      en: 'For employees and relocated professionals who need straightforward assistance with tax and Social Security administrative registrations.',
      pt: 'Para profissionais com atividade laboral em Portugal que necessitam de apoio objetivo nos registos fiscais e da Segurança Social.',
    },
    relatedServiceIds: ['nif', 'niss', 'social-security-update'],
    ctaLabel: {
      en: 'View employment services',
      pt: 'Ver serviços para trabalho',
    },
  },
  {
    id: 'freelancers',
    image: SITE_IMAGES.profileFreelancers,
    imageAlt: {
      en: 'Independent professional working on a laptop on a sunny Lisbon stone terrace overlooking terracotta rooftops',
      pt: 'Profissional independente a trabalhar no portátil num terraço soalheiro em Lisboa com vista sobre os telhados',
    },
    title: {
      en: 'Freelancers & Self-Employed',
      pt: 'Freelancers e Independentes',
    },
    description: {
      en: 'For independent professionals and remote workers preparing to register and manage their self-employed administrative setup in Portugal.',
      pt: 'Para profissionais independentes e trabalhadores remotos interessados em iniciar e organizar a sua atividade em Portugal.',
    },
    relatedServiceIds: ['nif', 'activity-registration', 'niss'],
    ctaLabel: {
      en: 'View freelancer services',
      pt: 'Ver serviços para independentes',
    },
  },
] as const;

export const SITE_COPY: Record<Locale, SiteCopy> = {
  en: {
    seo: {
      title: 'Portugal Made Easy – Administrative Assistance in Portugal',
      description:
        'Personalized administrative assistance in Portugal for foreigners, expats, and freelancers. Support with NIF, NISS, change of address, Social Security updates, and self-employment registration.',
      htmlLang: 'en',
    },
    brand: BRAND_NAME,
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      services: 'Services',
      howItWorks: 'How It Works',
      about: 'About Us',
      faq: 'FAQ',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Language selector',
    },
    hero: {
      kicker: 'Private Administrative Assistance · Portugal',
      headline: 'Your new life in Portugal starts here.',
      subtitle:
        'Personalized administrative assistance for foreigners, expats and freelancers. Let us help you navigate Portuguese paperwork with confidence.',
      primaryCta: 'Explore Our Services',
      secondaryCta: 'Contact Us',
      imageAlt:
        'Panoramic view of Lisbon and Alfama terracotta rooftops overlooking the sunlit Tagus River in Portugal',
    },
    servicesSection: {
      kicker: 'Services & Transparent Fees',
      heading: 'Clear support for every administrative step',
      intro:
        'Each service is handled with personalized attention and a clear fixed assistance fee. Select a service to request guidance tailored to your situation.',
      purposesHeading: 'Common purposes',
      howWeHelpHeading: 'How we assist',
      requestButton: 'Request Service',
      fixedFeeNote: 'Fixed administrative assistance fee',
      filterResetLabel: 'Show all 5 services',
      filteredNoticePrefix: 'Showing recommended services for',
    },
    profilesSection: {
      kicker: 'Tailored Pathways',
      heading: 'How can we help you?',
      intro:
        'Whether you are preparing your arrival, starting a role in Portugal, or working independently, explore the administrative services aligned with your plans.',
      relatedLabel: 'Related services',
    },
    aboutSection: {
      kicker: 'About Portugal Made Easy',
      heading: 'Calm, personal guidance through Portuguese paperwork',
      paragraphs: [
        'Portugal Made Easy is a private administrative assistance service dedicated to helping international residents, newcomers, and independent professionals understand and handle administrative procedures in Portugal.',
        'Dealing with unfamiliar systems in another language can feel overwhelming. Our purpose is to bring clarity, structure, and human communication to every request—helping you understand each step before moving forward.',
      ],
      pillars: [
        {
          title: 'Personalized attention',
          text: 'Every situation is unique. We listen to your context first and outline practical next steps tailored to your needs.',
        },
        {
          title: 'Clear communication',
          text: 'Bilingual support in English and Portuguese, without jargon or unnecessary complexity.',
        },
        {
          title: 'Transparent assistance fees',
          text: 'Straightforward pricing for private administrative support, confirmed before any process begins.',
        },
      ],
      imageAlt:
        'Bright limestone consultation studio in Lisbon with warm oak desk, neatly organized cream folders, and Mediterranean sunlight',
    },
    processSection: {
      kicker: 'Simple Three-Step Flow',
      heading: 'How It Works',
      intro:
        'A straightforward, transparent workflow designed to keep your administrative request organized from start to finish.',
      steps: [
        {
          number: '01',
          icon: 'compass',
          title: 'Choose your service',
          description:
            'Explore the administrative service you need and send your request with a brief overview of your situation.',
        },
        {
          number: '02',
          icon: 'message-square',
          title: 'Receive personalized guidance',
          description:
            'We review your request individually, explain the applicable steps, and confirm the details before moving forward.',
        },
        {
          number: '03',
          icon: 'check-circle',
          title: 'Follow your administrative process',
          description:
            'Stay informed with clear updates as we assist and follow your administrative request through to completion.',
        },
      ],
    },
    faqSection: {
      kicker: 'Frequently Asked Questions',
      heading: 'Clear answers before you begin',
      intro:
        'Because administrative situations vary by nationality, residency status, and personal context, we provide honest general answers and confirm specifics through a personalized review.',
      items: [
        {
          id: 'faq-nif',
          question: 'What is a NIF and how can Portugal Made Easy help?',
          answer:
            'The NIF (Número de Identificação Fiscal) is Portugal’s tax identification number, widely used for banking, contracts, and tax identification. We provide private administrative assistance to help you prepare and follow your NIF request clearly. For details specific to your situation, request a personalized assessment.',
        },
        {
          id: 'faq-niss',
          question: 'When is a NISS needed and how does your assistance work?',
          answer:
            'The NISS (Número de Identificação da Segurança Social) identifies individuals within the Portuguese Social Security system and is commonly relevant to employment or independent contributions. We help organize your administrative request and guide you through the process according to your personal context.',
        },
        {
          id: 'faq-activity',
          question: 'Can you assist with self-employment activity registration?',
          answer:
            'Yes. We offer administrative assistance for freelancers and independent professionals registering their professional activity in Portugal. Because individual tax and professional circumstances differ, we review your case with you before starting.',
        },
        {
          id: 'faq-remote',
          question: 'Can I request administrative assistance remotely?',
          answer:
            'Yes, you can start your request from anywhere in the world or from within Portugal. Depending on the service and your specific circumstances, we will clarify during our initial guidance what can be coordinated remotely.',
        },
        {
          id: 'faq-documents',
          question: 'What information or documents will I need to provide?',
          answer:
            'Required details depend on the specific service and your individual profile, such as residency status or country of origin. Rather than publishing a one-size-fits-all checklist, we confirm what applies to your case after reviewing your personalized request.',
        },
        {
          id: 'faq-payment',
          question: 'What do the listed prices cover and how does payment work?',
          answer:
            'The listed prices correspond strictly to the private administrative assistance provided by Portugal Made Easy. Before you commit to anything, we confirm the scope of assistance, total fee, and payment instructions directly with you.',
        },
        {
          id: 'faq-tracking',
          question: 'How will I follow the progress of my request?',
          answer:
            'Once your administrative process is underway, we keep communication open and share clear updates on key milestones directly via your preferred channel. Because processing depends on each case and public entities, we provide realistic guidance without making unverified timeline promises.',
        },
      ],
      assessmentPrompt:
        'Have a specific situation not covered above? Request a personalized assessment and we will clarify how we can help.',
      assessmentCta: 'Request a personalized assessment',
    },
    contactSection: {
      kicker: 'Start Your Request',
      heading: 'Tell us how we can assist you',
      intro:
        'Complete the form below to receive personalized administrative guidance. Once submitted, your structured request is ready to send directly via WhatsApp.',
      directHeading: 'Direct Contact',
      directDescription:
        'Prefer to reach out directly? Contact us by phone or WhatsApp and share which service you are inquiring about.',
      phoneLabel: 'Phone & WhatsApp',
      whatsappDirectLabel: 'Chat directly on WhatsApp',
      privateNotice:
        'Portugal Made Easy is an independent private administrative assistance service and is not affiliated with the Portuguese government.',
      form: {
        title: 'Service Request Form',
        nameLabel: 'Full Name',
        namePlaceholder: 'Your full name',
        nationalityLabel: 'Nationality',
        nationalityOptional: 'Optional',
        nationalityPlaceholder: 'e.g. United States, Brazil, United Kingdom',
        serviceLabel: 'Desired Service',
        otherServiceOption: 'Other administrative inquiry',
        countryLabel: 'Country of Residence',
        countryPlaceholder: 'Where do you currently live?',
        languageLabel: 'Preferred Language',
        languageOptions: {
          en: 'English',
          pt: 'Português',
        },
        messageLabel: 'Additional Message',
        messageOptional: 'Optional',
        messagePlaceholder: 'Briefly share your context or any questions you have...',
        selectedFeeLabel: 'Administrative assistance fee',
        customFeeLabel: 'Confirmed after personalized review',
        submitLabel: 'Prepare WhatsApp Request',
        errors: {
          nameRequired: 'Please enter your name so we know how to address you.',
          countryRequired: 'Please enter your current country of residence.',
        },
        confirmation: {
          heading: 'Your request is ready to send',
          description:
            'Review your organized summary below and open WhatsApp to send it directly to our team for personalized guidance.',
          openWhatsAppButton: 'Send Request on WhatsApp',
          editRequestButton: 'Edit details',
          summaryServiceLabel: 'Service',
          summaryFeeLabel: 'Assistance fee',
          summaryNameLabel: 'Name',
          summaryCountryLabel: 'Country of residence',
        },
      },
    },
    floatingWhatsApp: {
      ariaLabel: 'Chat with Portugal Made Easy on WhatsApp',
      tooltip: 'WhatsApp',
    },
    footer: {
      tagline:
        'Personalized private administrative assistance helping international clients settle, work, and thrive in Portugal.',
      navigationHeading: 'Navigation',
      contactHeading: 'Contact',
      legalHeading: 'Important Notice',
      privacyPolicyButton: 'Privacy Policy',
      disclaimer:
        'Portugal Made Easy is an independent private administrative assistance service. We do not represent the Portuguese government, Finanças, Segurança Social, or any public authority. All displayed prices correspond strictly to the private administrative assistance provided.',
      copyright: '© Portugal Made Easy. All rights reserved.',
    },
    privacyModal: {
      title: 'Privacy Policy',
      closeLabel: 'Close privacy policy',
      paragraphs: [
        'Portugal Made Easy collects only the information you voluntarily provide when submitting a service request or contacting us directly (such as your name, optional nationality, country of residence, preferred language, selected service, and message).',
        'This information is used solely to respond to your inquiry, provide personalized administrative guidance, and coordinate the assistance you request. We do not sell or share your personal details with third parties for marketing purposes.',
        'When you choose to continue your inquiry via WhatsApp, your message is transmitted directly through WhatsApp under their privacy terms. You may request access to, correction of, or deletion of your inquiry details at any time by contacting us directly.',
      ],
    },
  },
  pt: {
    seo: {
      title: 'Portugal Made Easy – Apoio Administrativo em Portugal',
      description:
        'Apoio administrativo personalizado em Portugal para estrangeiros e trabalhadores independentes. Assistência com NIF, NISS, alteração de morada, Segurança Social e abertura de atividade.',
      htmlLang: 'pt-PT',
    },
    brand: BRAND_NAME,
    skipToContent: 'Ir para o conteúdo principal',
    nav: {
      home: 'Início',
      services: 'Serviços',
      howItWorks: 'Como Funciona',
      about: 'Sobre Nós',
      faq: 'FAQ',
      contact: 'Contacto',
      openMenu: 'Abrir menu de navegação',
      closeMenu: 'Fechar menu de navegação',
      languageLabel: 'Seletor de idioma',
    },
    hero: {
      kicker: 'Assistência Administrativa Privada · Portugal',
      headline: 'A sua nova vida em Portugal começa aqui.',
      subtitle:
        'Apoio administrativo personalizado para estrangeiros e trabalhadores independentes. Ajudamos a simplificar os processos administrativos da sua vida em Portugal.',
      primaryCta: 'Explorar Serviços',
      secondaryCta: 'Contacte-nos',
      imageAlt:
        'Vista panorâmica de Lisboa e dos telhados de Alfama sobre o Rio Tejo num dia ensolarado em Portugal',
    },
    servicesSection: {
      kicker: 'Serviços e Valores Transparentes',
      heading: 'Apoio claro em cada etapa administrativa',
      intro:
        'Cada serviço é acompanhado com atenção personalizada e um valor fixo transparente de assistência administrativa. Escolha o serviço pretendido para receber orientação adaptada ao seu caso.',
      purposesHeading: 'Principais finalidades',
      howWeHelpHeading: 'Como podemos ajudar',
      requestButton: 'Solicitar Serviço',
      fixedFeeNote: 'Valor fixo de assistência administrativa',
      filterResetLabel: 'Mostrar todos os 5 serviços',
      filteredNoticePrefix: 'A mostrar serviços relacionados com',
    },
    profilesSection: {
      kicker: 'Caminhos Personalizados',
      heading: 'Como podemos ajudar?',
      intro:
        'Quer esteja a planear a sua mudança, a iniciar atividade laboral ou a trabalhar por conta própria em Portugal, descubra os serviços adequados ao seu perfil.',
      relatedLabel: 'Serviços relacionados',
    },
    aboutSection: {
      kicker: 'Sobre a Portugal Made Easy',
      heading: 'Acompanhamento próximo e sereno nos processos portugueses',
      paragraphs: [
        'A Portugal Made Easy é um serviço privado de apoio administrativo dedicado a ajudar estrangeiros, recém-chegados e profissionais independentes a compreender e lidar com processos administrativos em Portugal.',
        'Navegar procedimentos num novo país pode gerar dúvidas e insegurança. O nosso propósito é oferecer clareza, organização e atendimento humano em cada pedido, explicando cada passo antes de avançar.',
      ],
      pillars: [
        {
          title: 'Atenção personalizada',
          text: 'Cada situação tem as suas particularidades. Ouvimos o seu contexto primeiro e apresentamos os próximos passos adequados.',
        },
        {
          title: 'Comunicação clara',
          text: 'Acompanhamento bilingue em português e inglês, com linguagem objetiva e acessível.',
        },
        {
          title: 'Valores transparentes',
          text: 'Preços claros correspondentes à assistência administrativa privada, confirmados antes de iniciar qualquer processo.',
        },
      ],
      imageAlt:
        'Escritório luminoso de atendimento em Lisboa com paredes em pedra clara, secretária de carvalho, pastas organizadas e luz solar mediterrânica',
    },
    processSection: {
      kicker: 'Processo Simples em Três Etapas',
      heading: 'Como Funciona',
      intro:
        'Um processo claro e organizado para que saiba sempre em que etapa se encontra o seu pedido administrativo.',
      steps: [
        {
          number: '01',
          icon: 'compass',
          title: 'Escolha o seu serviço',
          description:
            'Consulte o serviço administrativo de que precisa e envie o seu pedido com uma breve nota sobre a sua situação.',
        },
        {
          number: '02',
          icon: 'message-square',
          title: 'Receba orientação personalizada',
          description:
            'Analisamos o seu pedido individualmente, explicamos os passos aplicáveis e confirmamos todos os detalhes antes de avançar.',
        },
        {
          number: '03',
          icon: 'check-circle',
          title: 'Acompanhe o seu processo administrativo',
          description:
            'Receba atualizações claras enquanto prestamos apoio e acompanhamos o seu pedido administrativo.',
        },
      ],
    },
    faqSection: {
      kicker: 'Perguntas Frequentes',
      heading: 'Respostas claras antes de começar',
      intro:
        'Como cada situação administrativa varia consoante o país de residência, a nacionalidade e o enquadramento pessoal, partilhamos respostas objetivas e confirmamos os detalhes numa avaliação personalizada.',
      items: [
        {
          id: 'faq-nif',
          question: 'O que é o NIF e como funciona o apoio da Portugal Made Easy?',
          answer:
            'O NIF (Número de Identificação Fiscal) identifica fiscalmente os contribuintes em Portugal, sendo habitualmente necessário para abrir conta bancária, celebrar contratos e gerir obrigações fiscais. Prestamos assistência administrativa privada na preparação e acompanhamento do pedido. Para detalhes específicos do seu caso, solicite uma avaliação personalizada.',
        },
        {
          id: 'faq-niss',
          question: 'Para que serve o NISS e como podemos ajudar?',
          answer:
            'O NISS (Número de Identificação da Segurança Social) identifica o cidadão junto da Segurança Social portuguesa e é relevante para trabalho dependente ou contribuições sociais. Ajudamos a organizar o pedido administrativo e orientamos todo o processo de acordo com o seu contexto.',
        },
        {
          id: 'faq-activity',
          question: 'Prestam apoio na abertura de atividade independente?',
          answer:
            'Sim. Prestamos apoio administrativo a freelancers e profissionais independentes que precisam de registar a sua atividade profissional em Portugal. Como cada situação profissional é diferente, revemos o seu enquadramento consigo antes de avançar.',
        },
        {
          id: 'faq-remote',
          question: 'O atendimento pode ser feito à distância?',
          answer:
            'Sim, pode iniciar o seu pedido a partir do estrangeiro ou já em Portugal. Durante a orientação inicial, esclarecemos exatamente o que pode ser tratado de forma remota no seu caso específico.',
        },
        {
          id: 'faq-documents',
          question: 'Que documentos ou informações são necessários?',
          answer:
            'Os elementos necessários variam conforme o serviço escolhido e a sua situação individual. Em vez de apresentar listas genéricas que podem não se aplicar ao seu caso, confirmamos o que é necessário após uma avaliação personalizada do seu pedido.',
        },
        {
          id: 'faq-payment',
          question: 'O que está incluído nos preços apresentados e como funciona o pagamento?',
          answer:
            'Os valores apresentados correspondem exclusivamente à assistência administrativa privada prestada pela Portugal Made Easy. Antes de iniciar qualquer processo, confirmamos consigo o âmbito do apoio, o valor total e os detalhes de pagamento.',
        },
        {
          id: 'faq-tracking',
          question: 'Como funciona o acompanhamento do pedido?',
          answer:
            'Mantemos comunicação direta e transparente ao longo do seu processo administrativo, informando-o sobre cada atualização relevante. Como os tempos de resposta dependem de cada caso e das entidades envolvidas, prestamos orientação realista sem promessas de prazos não confirmados.',
        },
      ],
      assessmentPrompt:
        'Tem uma dúvida específica sobre a sua situação? Solicite uma avaliação personalizada e esclarecemos como podemos ajudar.',
      assessmentCta: 'Solicitar avaliação personalizada',
    },
    contactSection: {
      kicker: 'Inicie o Seu Pedido',
      heading: 'Diga-nos como podemos ajudar',
      intro:
        'Preencha o formulário abaixo para receber orientação administrativa personalizada. Ao submeter, a sua mensagem fica organizada e pronta a enviar pelo WhatsApp.',
      directHeading: 'Contacto Direto',
      directDescription:
        'Prefere falar diretamente connosco? Contacte-nos por telefone ou WhatsApp e indique qual o serviço que procura.',
      phoneLabel: 'Telefone e WhatsApp',
      whatsappDirectLabel: 'Conversar diretamente no WhatsApp',
      privateNotice:
        'A Portugal Made Easy é um serviço privado independente de assistência administrativa e não representa o governo português.',
      form: {
        title: 'Formulário de Atendimento',
        nameLabel: 'Nome completo',
        namePlaceholder: 'O seu nome completo',
        nationalityLabel: 'Nacionalidade',
        nationalityOptional: 'Opcional',
        nationalityPlaceholder: 'Ex.: Brasileira, Americana, Britânica',
        serviceLabel: 'Serviço desejado',
        otherServiceOption: 'Outro pedido administrativo',
        countryLabel: 'País de residência',
        countryPlaceholder: 'Em que país reside atualmente?',
        languageLabel: 'Idioma de preferência',
        languageOptions: {
          en: 'English',
          pt: 'Português',
        },
        messageLabel: 'Mensagem adicional',
        messageOptional: 'Opcional',
        messagePlaceholder: 'Partilhe brevemente o seu contexto ou questões...',
        selectedFeeLabel: 'Valor de assistência administrativa',
        customFeeLabel: 'Confirmado após avaliação personalizada',
        submitLabel: 'Preparar Pedido para WhatsApp',
        errors: {
          nameRequired: 'Por favor, indique o seu nome para podermos responder.',
          countryRequired: 'Por favor, indique o seu país de residência atual.',
        },
        confirmation: {
          heading: 'O seu pedido está pronto para envio',
          description:
            'Reveja o resumo organizado abaixo e abra o WhatsApp para enviar a sua solicitação diretamente para atendimento personalizado.',
          openWhatsAppButton: 'Enviar Pedido no WhatsApp',
          editRequestButton: 'Editar dados',
          summaryServiceLabel: 'Serviço',
          summaryFeeLabel: 'Valor de assistência',
          summaryNameLabel: 'Nome',
          summaryCountryLabel: 'País de residência',
        },
      },
    },
    floatingWhatsApp: {
      ariaLabel: 'Falar com a Portugal Made Easy no WhatsApp',
      tooltip: 'WhatsApp',
    },
    footer: {
      tagline:
        'Apoio administrativo privado e personalizado para ajudar clientes internacionais a viver, trabalhar e empreender em Portugal.',
      navigationHeading: 'Navegação',
      contactHeading: 'Contacto',
      legalHeading: 'Aviso Importante',
      privacyPolicyButton: 'Política de Privacidade',
      disclaimer:
        'A Portugal Made Easy é um serviço privado e independente de assistência administrativa. Não representamos o governo português, a Autoridade Tributária, a Segurança Social nem qualquer entidade pública. Os preços apresentados correspondem exclusivamente à assistência administrativa privada prestada.',
      copyright: '© Portugal Made Easy. Todos os direitos reservados.',
    },
    privacyModal: {
      title: 'Política de Privacidade',
      closeLabel: 'Fechar política de privacidade',
      paragraphs: [
        'A Portugal Made Easy recolhe apenas os dados que fornece voluntariamente ao preencher o formulário de atendimento ou ao contactar-nos diretamente (como nome, nacionalidade opcional, país de residência, idioma de preferência, serviço pretendido e mensagem).',
        'Estas informações são utilizadas exclusivamente para responder ao seu pedido, prestar orientação administrativa personalizada e coordenar a assistência solicitada. Não vendemos nem partilhamos os seus dados pessoais com terceiros para fins comerciais.',
        'Ao optar por enviar o pedido através do WhatsApp, a mensagem é transmitida diretamente por essa plataforma sob os respetivos termos de privacidade. Pode solicitar o acesso, retificação ou eliminação dos seus dados de contacto a qualquer momento.',
      ],
    },
  },
};

export function resolveInitialLocale(stored: string | null | undefined): Locale {
  return stored === 'pt' ? 'pt' : 'en';
}

export function getServiceById(id: FormServiceOption): ServiceDefinition | undefined {
  if (id === 'other') {
    return undefined;
  }
  return SERVICES.find((service) => service.id === id);
}

export function formatEuroPrice(amount: number): string {
  return `€${amount}`;
}

export function buildDirectWhatsAppUrl(locale: Locale): string {
  const text =
    locale === 'pt'
      ? 'Olá Portugal Made Easy, gostaria de solicitar orientação sobre apoio administrativo em Portugal.'
      : 'Hello Portugal Made Easy, I would like to inquire about administrative assistance in Portugal.';
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
