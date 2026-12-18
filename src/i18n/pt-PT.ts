import type { TranslationDictionary } from './types';

export const ptPT: TranslationDictionary = {
  meta: {
    title: 'Portugal Made Easy | Serviços Administrativos, NIF e NISS em Portugal',
    description:
      'Assistência administrativa profissional em Portugal para expatriados, imigrantes e trabalhadores independentes. Preços transparentes para NIF, NISS, mudança de morada e registo de atividade.',
  },
  nav: {
    services: 'Serviços',
    howItWorks: 'Como Funciona',
    whyUs: 'Porquê Nós',
    faq: 'Perguntas Frequentes',
    requestForm: 'Pedido',
    whatsappCta: 'WhatsApp',
    openMenuAria: 'Abrir menu de navegação',
    closeMenuAria: 'Fechar menu de navegação',
    languageSwitcherAria: 'Selecionar idioma',
  },
  hero: {
    eyebrow: 'Assistência Administrativa em Portugal',
    title: 'A sua nova vida em Portugal começa aqui.',
    subtitle:
      'Assistência administrativa profissional para expatriados, imigrantes e trabalhadores independentes. Simplificamos a burocracia portuguesa para que se possa focar na sua nova vida.',
    primaryCta: 'Explorar os Nossos Serviços',
    secondaryCta: 'Contactar no WhatsApp',
    trustHighlights: [
      'Preços fixos transparentes',
      'Atendimento em Inglês e Português',
      'Acompanhamento direto por WhatsApp',
    ],
    imageAlt: 'Vista panorâmica ao pôr do sol sobre os telhados de Lisboa e o rio Tejo em Portugal',
  },
  services: {
    eyebrow: 'Serviços e Preços',
    title: 'Assistência administrativa clara para cada etapa em Portugal',
    subtitle:
      'Escolha o serviço de que precisa para iniciar uma conversa direta no WhatsApp ou envie os seus dados através do nosso formulário.',
    requestButton: 'Solicitar Serviço',
    requestCustomButton: 'Solicitar Serviço Personalizado',
    useFormLink: 'Ou preencher o formulário de pedido',
    customPriceLabel: 'Sob consulta',
    assistanceFeeNote:
      'Os preços apresentados correspondem exclusivamente aos serviços privados de assistência administrativa prestados pela Portugal Made Easy.',
    items: {
      nif: {
        name: 'NIF – Número de Identificação Fiscal',
        shortName: 'NIF',
        subtitle: 'Tax Identification Number',
        description:
          'Orientação e assistência administrativa para obter o seu Número de Identificação Fiscal em Portugal, essencial para arrendamento, conta bancária, trabalho ou dia a dia.',
        whatsappMessage:
          'Olá! Tenho interesse no serviço de NIF (€40). Poderia fornecer mais informações sobre o processo?',
      },
      niss: {
        name: 'NISS – Número de Segurança Social',
        shortName: 'NISS',
        subtitle: 'Número de Identificação da Segurança Social',
        description:
          'Apoio estruturado no pedido do seu Número de Identificação da Segurança Social em Portugal, fundamental para contratos de trabalho e atividade independente.',
        whatsappMessage:
          'Olá! Tenho interesse no serviço de NISS (€130). Poderia fornecer mais informações sobre o processo?',
      },
      'change-address': {
        name: 'Mudança de Morada',
        shortName: 'Mudança de Morada',
        subtitle: 'Atualização da morada nos registos',
        description:
          'Assistência administrativa para atualizar corretamente a sua morada fiscal ou registada ao mudar-se para Portugal ou alterar de residência.',
        whatsappMessage:
          'Olá! Tenho interesse no serviço de Mudança de Morada (€40). Poderia fornecer mais informações sobre o processo?',
      },
      'update-social-security': {
        name: 'Atualização de Dados da Segurança Social',
        shortName: 'Atualização de Dados da Segurança Social',
        subtitle: 'Alteração ou correção de dados',
        description:
          'Apoio na correção ou atualização dos seus dados pessoais e administrativos registados junto da Segurança Social portuguesa.',
        whatsappMessage:
          'Olá! Tenho interesse no serviço de Atualização de Dados da Segurança Social (€20). Poderia fornecer mais informações sobre o processo?',
      },
      'self-employment': {
        name: 'Registo de Atividade Independente',
        shortName: 'Registo de Atividade Independente',
        subtitle: 'Início de atividade por conta própria',
        description:
          'Orientação clara para o registo de atividade como trabalhador independente em Portugal, permitindo-lhe organizar o início da sua atividade profissional.',
        whatsappMessage:
          'Olá! Tenho interesse no serviço de Registo de Atividade Independente (€40). Poderia fornecer mais informações sobre o processo?',
      },
      other: {
        name: 'Outros Serviços',
        shortName: 'Outros Serviços',
        subtitle: 'Pedido administrativo personalizado',
        description:
          'Precisa de apoio noutro procedimento administrativo em Portugal? Descreva o que necessita e confirmamos se conseguimos ajudar e quais os passos seguintes.',
        whatsappMessage:
          'Olá! Procuro assistência para outro serviço administrativo em Portugal. Poderia confirmar se consegue ajudar?',
      },
    },
  },
  howItWorks: {
    eyebrow: 'Como Funciona',
    title: 'Um processo simples em três etapas',
    subtitle:
      'Pensado para clientes internacionais que estão a mudar-se ou já vivem em Portugal e valorizam clareza desde a primeira mensagem.',
    steps: [
      {
        number: '01',
        title: 'Passo 1 — Escolha o seu serviço',
        description:
          'Consulte os nossos serviços administrativos e respetivos valores e envie o seu pedido por WhatsApp ou através do formulário.',
      },
      {
        number: '02',
        title: 'Passo 2 — Receba orientação personalizada',
        description:
          'Analisamos a sua situação, esclarecemos o que se aplica ao seu caso e indicamos diretamente os passos e elementos necessários.',
      },
      {
        number: '03',
        title: 'Passo 3 — Acompanhe o processo administrativo',
        description:
          'Mantenha-se informado ao longo do procedimento administrativo com comunicação clara até à conclusão da assistência solicitada.',
      },
    ],
  },
  benefits: {
    eyebrow: 'Porquê Escolher-nos?',
    title: 'Clareza, proximidade e apoio humano direto',
    subtitle:
      'Viver ou trabalhar por conta própria num novo país envolve procedimentos desconhecidos. Tornamos a assistência administrativa prática e acessível.',
    items: [
      {
        id: 'transparent-pricing',
        title: 'Preços Transparentes',
        description:
          'Valores fixos de assistência apresentados de forma clara para cada serviço listado, sem surpresas antes de começar.',
      },
      {
        id: 'personalized-assistance',
        title: 'Assistência Personalizada',
        description:
          'Cada pedido é avaliado individualmente tendo em conta a sua situação de residência, objetivos e necessidades administrativas em Portugal.',
      },
      {
        id: 'multilingual-support',
        title: 'Apoio Multilingue',
        description:
          'Comunicação completa em Inglês e Português de Portugal, ajudando residentes internacionais a compreender cada etapa sem barreiras linguísticas.',
      },
      {
        id: 'convenient-communication',
        title: 'Comunicação Conveniente',
        description:
          'Contacto direto por WhatsApp ou telefone para coordenação simples e acessível, esteja no estrangeiro ou já em Portugal.',
      },
      {
        id: 'administrative-guidance',
        title: 'Orientação Administrativa',
        description:
          'Acompanhamento passo a passo nos procedimentos administrativos portugueses para expatriados, imigrantes e trabalhadores independentes.',
      },
    ],
  },
  form: {
    eyebrow: 'Pedido Interativo',
    title: 'Como podemos ajudar?',
    subtitle:
      'Partilhe alguns dados básicos abaixo. Organizamos automaticamente o seu pedido numa mensagem profissional de WhatsApp com o valor do serviço selecionado.',
    privacyBannerTitle: 'Pedido focado na sua privacidade',
    privacyBannerText:
      'Por favor, não introduza números de passaporte, números fiscais, dados bancários nem envie documentos pessoais neste formulário. Nenhum dado é guardado em base de dados.',
    selectedFeeLabel: 'Valor de assistência indicado',
    selectedFeeDisclaimer:
      'O valor corresponde à assistência administrativa privada. Detalhes específicos do seu caso são confirmados diretamente no contacto.',
    customQuoteText: 'Confirmado diretamente após análise do seu pedido',
    fields: {
      fullName: 'Nome completo',
      fullNamePlaceholder: 'ex.: Sofia Almeida',
      nationality: 'Nacionalidade',
      nationalityPlaceholder: 'ex.: Reino Unido, Estados Unidos, Brasil',
      countryOfResidence: 'País de residência atual',
      countryOfResidencePlaceholder: 'ex.: Portugal, Alemanha, Canadá',
      inPortugal: 'Encontra-se atualmente em Portugal?',
      inPortugalYes: 'Sim, estou em Portugal',
      inPortugalNo: 'Não, estou atualmente no estrangeiro',
      requiredService: 'Serviço pretendido',
      requiredServicePlaceholder: 'Selecione um serviço',
      preferredLanguage: 'Idioma preferido',
      additionalInfo: 'Informações adicionais',
      additionalInfoPlaceholder:
        'Descreva brevemente a sua situação ou dúvidas (não inclua números de passaporte nem documentos de identificação).',
      additionalInfoHint: 'Opcional — não partilhe números pessoais sensíveis nesta mensagem.',
    },
    languageOptions: {
      en: 'English',
      pt: 'Português (Portugal)',
    },
    errors: {
      fullNameRequired: 'Por favor, indique o seu nome completo.',
      nationalityRequired: 'Por favor, indique a sua nacionalidade.',
      countryRequired: 'Por favor, indique o seu país de residência atual.',
      inPortugalRequired: 'Por favor, indique se se encontra atualmente em Portugal.',
      serviceRequired: 'Por favor, selecione o serviço pretendido.',
    },
    submitButton: 'Enviar Pedido via WhatsApp',
    resultTitle: 'A sua mensagem de WhatsApp está pronta',
    resultSubtitle:
      'Confirme o resumo abaixo e abra o WhatsApp para enviar diretamente para +351 924 440 447.',
    openWhatsappButton: 'Abrir WhatsApp Agora',
    copyMessageButton: 'Copiar Mensagem',
    copiedFeedback: 'Copiado para a área de transferência',
    editRequestButton: 'Editar dados',
    whatsappPreview: {
      greeting: 'Olá Portugal Made Easy! Gostaria de solicitar assistência administrativa:',
      nameLabel: 'Nome completo',
      nationalityLabel: 'Nacionalidade',
      residenceLabel: 'País de residência atual',
      inPortugalLabel: 'Atualmente em Portugal',
      serviceLabel: 'Serviço pretendido',
      listedFeeLabel: 'Valor de assistência indicado',
      preferredLanguageLabel: 'Idioma preferido',
      additionalInfoLabel: 'Informações adicionais',
      closing: 'Poderia orientar-me sobre os próximos passos?',
    },
  },
  about: {
    eyebrow: 'Sobre Nós e Transparência',
    title: 'Assistência administrativa privada dedicada a clientes internacionais em Portugal',
    lead:
      'A Portugal Made Easy presta assistência administrativa independente a estrangeiros, expatriados, imigrantes e trabalhadores independentes que necessitam de apoio com documentação em Portugal.',
    body:
      'Quer esteja a preparar a mudança a partir do estrangeiro ou já a organizar a sua vida e atividade profissional em Portugal, privilegiamos comunicação clara, preços transparentes e orientação prática.',
    imageAlt: 'Arquitetura tradicional de Lisboa com fachadas de calcário e azulejos na Baixa-Chiado',
    disclaimerTitle: 'Aviso de Serviço Privado Independente',
    disclaimerBody:
      'A Portugal Made Easy é um prestador privado e independente de assistência administrativa e não representa nem possui afiliação com qualquer instituição governamental ou entidade pública portuguesa. Os preços apresentados correspondem exclusivamente aos serviços de assistência prestados.',
    reviewsTitle: 'Avaliações de Clientes',
    reviewsSubtitle:
      'Publicamos apenas opiniões verificadas de clientes reais — nunca depoimentos, classificações ou números inventados.',
    reviewsEmptyTitle: 'Avaliações de clientes reais brevemente',
    reviewsEmptyBody:
      'Esta área está preparada para partilhar avaliações autênticas à medida que os clientes escolham deixar o seu testemunho sobre a Portugal Made Easy.',
    reviewsCta: 'Já trabalhou connosco? Partilhe a sua opinião no WhatsApp',
    reviewsWhatsappMessage:
      'Olá Portugal Made Easy! Gostaria de partilhar a minha opinião sobre a assistência administrativa que recebi.',
  },
  faq: {
    eyebrow: 'Perguntas Frequentes',
    title: 'Dúvidas comuns sobre assistência administrativa em Portugal',
    subtitle:
      'Respostas claras e honestas. Como os requisitos e prazos podem variar consoante cada caso, confirmamos sempre os detalhes pessoalmente antes de avançar.',
    directHelpPrompt: 'Tem uma dúvida específica sobre a sua situação?',
    directHelpLink: 'Fale connosco diretamente no WhatsApp',
    items: [
      {
        id: 'what-is-nif',
        question: 'O que é o NIF?',
        answer:
          'O NIF (Número de Identificação Fiscal) é o número fiscal de nove dígitos em Portugal. É habitualmente necessário para diversos atos administrativos e do dia a dia, como assinar contratos de arrendamento, abrir conta bancária, contratar serviços essenciais ou iniciar atividade.',
      },
      {
        id: 'what-is-niss',
        question: 'O que é o NISS?',
        answer:
          'O NISS (Número de Identificação da Segurança Social) é o número que identifica cada cidadão perante o sistema de Segurança Social em Portugal, sendo geralmente necessário para contratos de trabalho ou exercício de atividade independente.',
      },
      {
        id: 'before-arriving',
        question: 'Posso solicitar assistência antes de chegar a Portugal?',
        answer:
          'Sim, pode entrar em contacto connosco antes de viajar para Portugal. A possibilidade de iniciar determinado procedimento à distância depende do serviço e da sua situação específica — envie-nos mensagem no WhatsApp para confirmarmos o que se aplica ao seu caso.',
      },
      {
        id: 'documents-needed',
        question: 'Que documentos vou precisar?',
        answer:
          'A documentação necessária varia conforme o serviço pretendido, a sua nacionalidade e a sua situação de residência. Após o contacto inicial, confirmaremos a lista exata aplicável ao seu caso. Por favor, não envie documentos sensíveis através do formulário do site.',
      },
      {
        id: 'how-long',
        question: 'Quanto tempo demora o processo?',
        answer:
          'Os prazos variam consoante o tipo de serviço, a disponibilidade dos elementos necessários e os tempos de resposta das entidades portuguesas competentes. Contacte-nos diretamente no WhatsApp para explicarmos os passos atuais para o seu pedido.',
      },
      {
        id: 'how-to-pay',
        question: 'Como posso pagar o serviço?',
        answer:
          'Os métodos e condições de pagamento disponíveis são confirmados diretamente consigo durante o atendimento personalizado no WhatsApp, antes de qualquer serviço ser iniciado.',
      },
      {
        id: 'government-fees',
        question: 'As taxas públicas estão incluídas?',
        answer:
          'Os valores apresentados neste site correspondem apenas aos serviços privados de assistência administrativa da Portugal Made Easy. Caso existam eventuais taxas oficiais ou custos externos aplicáveis ao seu caso concreto, essa informação será esclarecida diretamente durante o atendimento personalizado.',
      },
    ],
  },
  finalCta: {
    title: 'Pronto para começar o seu percurso em Portugal?',
    subtitle:
      'Indique-nos o serviço administrativo de que precisa e receba orientação clara e personalizada em Português ou Inglês.',
    phoneLabel: 'Telefone Direto e WhatsApp',
    primaryButton: 'Começar Agora',
    secondaryButton: 'Contactar no WhatsApp',
    imageAlt: 'Vista ao entardecer da Praça do Comércio e do rio Tejo em Lisboa, Portugal',
  },
  footer: {
    tagline:
      'Assistência administrativa privada em Portugal para expatriados, imigrantes e profissionais independentes.',
    navigationTitle: 'Navegação',
    contactTitle: 'Contacto Direto',
    legalTitle: 'Transparência e Informação Legal',
    privacyPolicyLink: 'Política de Privacidade e Aviso Legal',
    disclaimerShort:
      'A Portugal Made Easy presta assistência administrativa privada e não representa qualquer instituição governamental portuguesa.',
    pricingNotice:
      'Todos os preços apresentados correspondem aos nossos serviços privados de assistência administrativa.',
    copyright: '© Portugal Made Easy. Todos os direitos reservados.',
  },
  privacyModal: {
    title: 'Política de Privacidade e Aviso Legal',
    closeAria: 'Fechar janela da política de privacidade',
    closeButton: 'Fechar',
    sections: [
      {
        heading: '1. Aviso de Assistência Administrativa Privada',
        body: 'A Portugal Made Easy atua como prestador privado e independente de assistência administrativa. Não representa, não é afiliada nem atua em nome do Governo Português, Autoridade Tributária (Finanças), Segurança Social, AIMA ou qualquer outra entidade pública. Todos os valores apresentados neste site referem-se exclusivamente aos serviços privados de assistência prestados.',
      },
      {
        heading: '2. Tratamento dos Dados do Formulário',
        body: 'Este site não armazena os pedidos submetidos no formulário em qualquer base de dados. Ao preencher o formulário "Como podemos ajudar?", as respostas são formatadas localmente no seu navegador apenas para preparar uma mensagem de WhatsApp que decide enviar para +351 924 440 447.',
      },
      {
        heading: '3. Dados Pessoais Sensíveis',
        body: 'Por favor, não introduza números de passaporte, cartão de cidadão, NIF/NISS, dados bancários nem cópias de documentos oficiais no formulário do site. Qualquer documentação necessária para o serviço é tratada apenas após contacto direto.',
      },
      {
        heading: '4. Preferências Locais e Cookies',
        body: 'Utilizamos o armazenamento local do navegador (localStorage) exclusivamente para memorizar o idioma escolhido (Inglês ou Português de Portugal). Não utilizamos rastreadores invasivos nem vendemos dados pessoais.',
      },
      {
        heading: '5. Contacto Direto',
        body: 'Para qualquer questão relacionada com o tratamento do seu pedido após o contacto inicial, fale diretamente connosco por WhatsApp ou telefone através do número +351 924 440 447.',
      },
    ],
  },
  whatsapp: {
    generalGreeting:
      'Olá Portugal Made Easy! Gostaria de obter mais informações sobre os vossos serviços de assistência administrativa em Portugal.',
    floatingLabel: 'WhatsApp',
    floatingAria: 'Falar com a Portugal Made Easy no WhatsApp',
  },
};
