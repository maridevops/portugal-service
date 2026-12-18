export type Locale = 'pt' | 'en';
export type Theme = 'light' | 'dark';

export interface ServiceItem {
  id: string;
  index: string;
  priceEur: number;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface SiteCopy {
  documentTitle: string;
  htmlLang: string;
  brand: string;
  skipToContent: string;
  nav: {
    services: string;
    howItWorks: string;
    contact: string;
  };
  controls: {
    languageGroupLabel: string;
    switchToDark: string;
    switchToLight: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    summaryHeading: string;
    summaryItems: {
      coverageLabel: string;
      coverageValue: string;
      scopeLabel: string;
      scopeValue: string;
      pricingLabel: string;
      pricingDetail: string;
      directLineLabel: string;
      copyNumber: string;
      copied: string;
      viewPrices: string;
    };
  };
  services: {
    heading: string;
    subtitle: string;
    requestAction: string;
    requestAriaPrefix: string;
    customNote: string;
    customLinkLabel: string;
  };
  process: {
    heading: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  contact: {
    heading: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    copyNumber: string;
    copied: string;
  };
  footer: {
    copyright: string;
    backToTop: string;
  };
}

export const CONTACT = {
  phoneDisplay: '+351 924 440 447',
  phoneHref: 'tel:+351924440447',
  whatsappNumber: '351924440447',
} as const;

export const SERVICES: readonly ServiceItem[] = [
  {
    id: 'nif',
    index: '01',
    priceEur: 40,
    name: {
      pt: 'NIF',
      en: 'NIF',
    },
    description: {
      pt: 'Número de Identificação Fiscal',
      en: 'Tax Identification Number',
    },
  },
  {
    id: 'niss',
    index: '02',
    priceEur: 130,
    name: {
      pt: 'NISS',
      en: 'NISS',
    },
    description: {
      pt: 'Número de Segurança Social',
      en: 'Social Security Number',
    },
  },
  {
    id: 'morada',
    index: '03',
    priceEur: 40,
    name: {
      pt: 'Mudança de morada',
      en: 'Change of address',
    },
    description: {
      pt: 'Atualização da morada nos registos',
      en: 'Updating your address in official records',
    },
  },
  {
    id: 'seguranca-social',
    index: '04',
    priceEur: 20,
    name: {
      pt: 'Atualização de dados da Segurança Social',
      en: 'Update Social Security details',
    },
    description: {
      pt: 'Correção ou alteração dos seus dados',
      en: 'Correcting or changing your details',
    },
  },
  {
    id: 'atividade-independente',
    index: '05',
    priceEur: 40,
    name: {
      pt: 'Registo de atividade independente',
      en: 'Self-employment activity registration',
    },
    description: {
      pt: 'Início de atividade como trabalhador por conta própria',
      en: 'Starting activity as a self-employed worker',
    },
  },
] as const;

export const SITE_COPY: Record<Locale, SiteCopy> = {
  pt: {
    documentTitle: 'Serviços Administrativos em Portugal',
    htmlLang: 'pt-PT',
    brand: 'Serviços Administrativos',
    skipToContent: 'Ir para o conteúdo principal',
    nav: {
      services: 'Serviços',
      howItWorks: 'Como funciona',
      contact: 'Contacto',
    },
    controls: {
      languageGroupLabel: 'Idioma',
      switchToDark: 'Ativar modo escuro',
      switchToLight: 'Ativar modo claro',
    },
    hero: {
      eyebrow: 'Apoio administrativo à distância em Portugal',
      headline: 'Portugal sem burocracia.',
      lead: 'Tratamos do NIF, do NISS, da mudança de morada e do registo de atividade para que comece a vida em Portugal sem filas nem formulários.',
      primaryCta: 'Falar no WhatsApp',
      secondaryCta: 'Ligar agora',
      summaryHeading: 'Resumo do atendimento',
      summaryItems: {
        coverageLabel: 'Formato',
        coverageValue: '100% à distância · Portugal',
        scopeLabel: 'Serviços incluídos',
        scopeValue: 'NIF · NISS · Morada · Segurança Social · Atividade',
        pricingLabel: 'Valores fixos',
        pricingDetail: 'Sem surpresas por processo',
        directLineLabel: 'Linha direta e WhatsApp',
        copyNumber: 'Copiar número',
        copied: 'Número copiado',
        viewPrices: 'Ver tabela de preços',
      },
    },
    services: {
      heading: 'Serviços e preços',
      subtitle: 'Valores fixos por serviço, sem surpresas.',
      requestAction: 'Pedir',
      requestAriaPrefix: 'Pedir informações por WhatsApp sobre',
      customNote: 'Precisa de outro serviço? Diga-me o que precisa e confirmo se consigo ajudar.',
      customLinkLabel: 'Enviar pedido por WhatsApp',
    },
    process: {
      heading: 'Como funciona',
      subtitle: 'Três passos, tudo à distância.',
      steps: [
        {
          index: '01',
          title: 'Envie uma mensagem',
          description: 'Diga-nos qual o serviço de que precisa.',
        },
        {
          index: '02',
          title: 'Confirmamos os detalhes',
          description: 'Indicamos os documentos necessários e o valor.',
        },
        {
          index: '03',
          title: 'Tratamos do processo',
          description: 'Acompanhamos o pedido até à conclusão.',
        },
      ],
    },
    contact: {
      heading: 'Vamos começar?',
      description: 'Envie uma mensagem com o serviço que procura e respondemos com os próximos passos.',
      primaryCta: 'Abrir WhatsApp',
      secondaryCta: 'Ligar',
      copyNumber: 'Copiar número',
      copied: 'Copiado',
    },
    footer: {
      copyright: '© Serviços Administrativos em Portugal',
      backToTop: 'Voltar ao topo',
    },
  },
  en: {
    documentTitle: 'Administrative Services in Portugal',
    htmlLang: 'en',
    brand: 'Administrative Services',
    skipToContent: 'Skip to main content',
    nav: {
      services: 'Services',
      howItWorks: 'How it works',
      contact: 'Contact',
    },
    controls: {
      languageGroupLabel: 'Language',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
    },
    hero: {
      eyebrow: 'Remote administrative support in Portugal',
      headline: 'Portugal, minus the red tape.',
      lead: 'We handle your NIF, NISS, change of address and activity registration so you can start your life in Portugal without queues or paperwork.',
      primaryCta: 'Chat on WhatsApp',
      secondaryCta: 'Call now',
      summaryHeading: 'At a glance',
      summaryItems: {
        coverageLabel: 'Format',
        coverageValue: '100% remote · Portugal',
        scopeLabel: 'Services covered',
        scopeValue: 'NIF · NISS · Address · Social Security · Activity',
        pricingLabel: 'Fixed fees',
        pricingDetail: 'Transparent rate per service',
        directLineLabel: 'Direct line & WhatsApp',
        copyNumber: 'Copy number',
        copied: 'Number copied',
        viewPrices: 'View price table',
      },
    },
    services: {
      heading: 'Services and prices',
      subtitle: 'Fixed price per service, no surprises.',
      requestAction: 'Inquire',
      requestAriaPrefix: 'Inquire on WhatsApp about',
      customNote:
        'Need another service? Let me know what you need, and I’ll confirm whether I can assist.',
      customLinkLabel: 'Message on WhatsApp',
    },
    process: {
      heading: 'How it works',
      subtitle: 'Three steps, all done remotely.',
      steps: [
        {
          index: '01',
          title: 'Send a message',
          description: 'Tell us which service you need.',
        },
        {
          index: '02',
          title: 'We confirm the details',
          description: 'We list the documents required and the price.',
        },
        {
          index: '03',
          title: 'We handle the process',
          description: 'We follow your request through to completion.',
        },
      ],
    },
    contact: {
      heading: 'Ready to start?',
      description:
        'Send a message with the service you need and we’ll reply with the next steps.',
      primaryCta: 'Open WhatsApp',
      secondaryCta: 'Call',
      copyNumber: 'Copy number',
      copied: 'Copied',
    },
    footer: {
      copyright: '© Administrative Services in Portugal',
      backToTop: 'Back to top',
    },
  },
};

export function resolveInitialLocale(stored: string | null | undefined): Locale {
  return stored === 'en' ? 'en' : 'pt';
}

export function resolveInitialTheme(
  stored: string | null | undefined,
  prefersDark: boolean,
): Theme {
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return prefersDark ? 'dark' : 'light';
}

export function formatEuroPrice(amount: number): string {
  return `€${amount}`;
}

export function getPriceRangeLabel(services: readonly ServiceItem[]): string {
  if (services.length === 0) {
    return '€0';
  }
  const prices = services.map((service) => service.priceEur);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? formatEuroPrice(min) : `${formatEuroPrice(min)} – ${formatEuroPrice(max)}`;
}

export function buildWhatsAppUrl(
  locale: Locale,
  target?: ServiceItem | 'custom',
): string {
  const baseUrl = `https://wa.me/${CONTACT.whatsappNumber}`;

  if (!target) {
    return baseUrl;
  }

  let message: string;
  if (target === 'custom') {
    message =
      locale === 'en'
        ? 'Hello, I need help with another administrative service in Portugal.'
        : 'Olá, preciso de ajuda com outro serviço administrativo em Portugal.';
  } else {
    const serviceName = target.name[locale];
    const price = formatEuroPrice(target.priceEur);
    message =
      locale === 'en'
        ? `Hello, I would like information about ${serviceName} (${price}).`
        : `Olá, gostaria de informações sobre o serviço de ${serviceName} (${price}).`;
  }

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
