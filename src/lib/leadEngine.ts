import {
  CONTACT_INFO,
  SITE_COPY,
  formatEuroPrice,
  getServiceById,
  type FormServiceOption,
  type Locale,
} from './content';

export interface LeadFormValues {
  fullName: string;
  nationality: string;
  serviceId: FormServiceOption;
  countryOfResidence: string;
  preferredLanguage: Locale;
  message: string;
}

export interface LeadFormErrors {
  fullName?: string;
  countryOfResidence?: string;
}

/**
 * Structured payload designed for future integration with the
 * Portugal Made Easy Lead Engine (FastAPI -> Supabase -> n8n).
 * Never stores or transmits API keys, secrets, or tokens in the browser.
 */
export interface LeadEnginePayload {
  schemaVersion: '1.0';
  source: 'portugal_made_easy_web';
  submittedAt: string;
  uiLocale: Locale;
  lead: {
    fullName: string;
    nationality: string | null;
    countryOfResidence: string;
    preferredLanguage: Locale;
    message: string | null;
  };
  service: {
    id: FormServiceOption;
    label: string;
    estimatedPriceEur: number | null;
  };
}

export interface LeadSubmissionResult {
  status: 'ready_for_whatsapp' | 'synced_and_ready';
  payload: LeadEnginePayload;
  whatsappUrl: string;
  whatsappMessage: string;
}

export function validateLeadForm(
  values: LeadFormValues,
  locale: Locale,
): LeadFormErrors {
  const errors: LeadFormErrors = {};
  const copy = SITE_COPY[locale].contactSection.form.errors;

  if (!values.fullName.trim()) {
    errors.fullName = copy.nameRequired;
  }

  if (!values.countryOfResidence.trim()) {
    errors.countryOfResidence = copy.countryRequired;
  }

  return errors;
}

export function buildLeadEnginePayload(
  values: LeadFormValues,
  uiLocale: Locale,
  now: Date = new Date(),
): LeadEnginePayload {
  const service = getServiceById(values.serviceId);
  const serviceLabel = service
    ? service.name[values.preferredLanguage]
    : SITE_COPY[values.preferredLanguage].contactSection.form.otherServiceOption;

  return {
    schemaVersion: '1.0',
    source: 'portugal_made_easy_web',
    submittedAt: now.toISOString(),
    uiLocale,
    lead: {
      fullName: values.fullName.trim(),
      nationality: values.nationality.trim() || null,
      countryOfResidence: values.countryOfResidence.trim(),
      preferredLanguage: values.preferredLanguage,
      message: values.message.trim() || null,
    },
    service: {
      id: values.serviceId,
      label: serviceLabel,
      estimatedPriceEur: service ? service.priceEur : null,
    },
  };
}

export function buildLeadWhatsAppMessage(values: LeadFormValues): string {
  const lang = values.preferredLanguage;
  const service = getServiceById(values.serviceId);
  const serviceLabel = service
    ? service.name[lang]
    : SITE_COPY[lang].contactSection.form.otherServiceOption;
  const feeDisplay = service
    ? formatEuroPrice(service.priceEur)
    : SITE_COPY[lang].contactSection.form.customFeeLabel;

  const lines: string[] =
    lang === 'pt'
      ? [
          'Olá Portugal Made Easy, gostaria de solicitar apoio administrativo:',
          '',
          `• Serviço: ${serviceLabel}`,
          `• Valor indicado: ${feeDisplay}`,
          `• Nome: ${values.fullName.trim()}`,
          ...(values.nationality.trim()
            ? [`• Nacionalidade: ${values.nationality.trim()}`]
            : []),
          `• País de residência: ${values.countryOfResidence.trim()}`,
          '• Idioma de preferência: Português',
          ...(values.message.trim()
            ? ['', `Mensagem adicional: ${values.message.trim()}`]
            : []),
        ]
      : [
          'Hello Portugal Made Easy, I would like to request administrative assistance:',
          '',
          `• Service: ${serviceLabel}`,
          `• Listed fee: ${feeDisplay}`,
          `• Name: ${values.fullName.trim()}`,
          ...(values.nationality.trim()
            ? [`• Nationality: ${values.nationality.trim()}`]
            : []),
          `• Country of residence: ${values.countryOfResidence.trim()}`,
          '• Preferred language: English',
          ...(values.message.trim()
            ? ['', `Additional message: ${values.message.trim()}`]
            : []),
        ];

  return lines.join('\n');
}

export function buildLeadWhatsAppUrl(values: LeadFormValues): string {
  const message = buildLeadWhatsAppMessage(values);
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Prepares the lead payload and optionally forwards it to a same-origin
 * backend proxy route (e.g. FastAPI / Supabase / n8n gateway) when configured
 * via a relative proxy path. Zero credentials or keys exist in client code.
 */
export async function submitLeadRequest(
  values: LeadFormValues,
  uiLocale: Locale,
  proxyEndpoint?: string,
): Promise<LeadSubmissionResult> {
  const payload = buildLeadEnginePayload(values, uiLocale);
  const whatsappMessage = buildLeadWhatsAppMessage(values);
  const whatsappUrl = buildLeadWhatsAppUrl(values);

  if (proxyEndpoint && proxyEndpoint.startsWith('/')) {
    try {
      const response = await fetch(proxyEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) {
        return {
          status: 'synced_and_ready',
          payload,
          whatsappUrl,
          whatsappMessage,
        };
      }
    } catch {
      // Backend proxy not yet active; proceed seamlessly with WhatsApp handoff.
    }
  }

  return {
    status: 'ready_for_whatsapp',
    payload,
    whatsappUrl,
    whatsappMessage,
  };
}
