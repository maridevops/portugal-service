import { CONTACT_INFO, formatEuroPrice, getServiceById, type ServiceId } from '../data/services';
import { getTranslation, type Locale } from '../i18n';

export type PreferredLanguageOption = 'en' | 'pt';
export type InPortugalOption = '' | 'yes' | 'no';

export interface InquiryFormData {
  fullName: string;
  nationality: string;
  countryOfResidence: string;
  inPortugal: InPortugalOption;
  serviceId: ServiceId | '';
  preferredLanguage: PreferredLanguageOption;
  additionalInfo: string;
}

export type InquiryValidationErrors = Partial<
  Record<'fullName' | 'nationality' | 'countryOfResidence' | 'inPortugal' | 'serviceId', string>
>;

export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim();
  const base = `https://wa.me/${CONTACT_INFO.whatsappDigits}`;
  if (!trimmed) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(trimmed)}`;
}

export function buildGeneralWhatsAppUrl(locale: Locale): string {
  const t = getTranslation(locale);
  return buildWhatsAppUrl(t.whatsapp.generalGreeting);
}

export function buildServiceWhatsAppMessage(serviceId: ServiceId, locale: Locale): string {
  const t = getTranslation(locale);
  return t.services.items[serviceId].whatsappMessage;
}

export function buildServiceWhatsAppUrl(serviceId: ServiceId, locale: Locale): string {
  return buildWhatsAppUrl(buildServiceWhatsAppMessage(serviceId, locale));
}

export function validateInquiryForm(
  data: InquiryFormData,
  locale: Locale,
): InquiryValidationErrors {
  const t = getTranslation(locale);
  const errors: InquiryValidationErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = t.form.errors.fullNameRequired;
  }
  if (!data.nationality.trim()) {
    errors.nationality = t.form.errors.nationalityRequired;
  }
  if (!data.countryOfResidence.trim()) {
    errors.countryOfResidence = t.form.errors.countryRequired;
  }
  if (data.inPortugal !== 'yes' && data.inPortugal !== 'no') {
    errors.inPortugal = t.form.errors.inPortugalRequired;
  }
  if (!data.serviceId) {
    errors.serviceId = t.form.errors.serviceRequired;
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getServiceFeeDisplay(serviceId: ServiceId | '', locale: Locale): string | null {
  if (!serviceId) {
    return null;
  }
  const service = getServiceById(serviceId);
  if (service.priceEur !== null) {
    return formatEuroPrice(service.priceEur);
  }
  const t = getTranslation(locale);
  return t.services.customPriceLabel;
}

export function buildInquiryWhatsAppMessage(data: InquiryFormData, locale: Locale): string {
  const t = getTranslation(locale);
  const p = t.form.whatsappPreview;
  const serviceId: ServiceId = data.serviceId || 'other';
  const service = getServiceById(serviceId);
  const serviceCopy = t.services.items[serviceId];
  const feeText =
    service.priceEur !== null ? formatEuroPrice(service.priceEur) : t.services.customPriceLabel;
  const inPortugalText =
    data.inPortugal === 'yes' ? t.form.fields.inPortugalYes : t.form.fields.inPortugalNo;
  const preferredLanguageText =
    data.preferredLanguage === 'pt' ? t.form.languageOptions.pt : t.form.languageOptions.en;

  const lines: string[] = [
    p.greeting,
    '',
    `- ${p.nameLabel}: ${data.fullName.trim()}`,
    `- ${p.nationalityLabel}: ${data.nationality.trim()}`,
    `- ${p.residenceLabel}: ${data.countryOfResidence.trim()}`,
    `- ${p.inPortugalLabel}: ${inPortugalText}`,
    `- ${p.serviceLabel}: ${serviceCopy.name}`,
    `- ${p.listedFeeLabel}: ${feeText}`,
    `- ${p.preferredLanguageLabel}: ${preferredLanguageText}`,
  ];

  const extra = data.additionalInfo.trim();
  if (extra) {
    lines.push(`- ${p.additionalInfoLabel}: ${extra}`);
  }

  lines.push('', p.closing);

  return lines.join('\n');
}

export function buildInquiryWhatsAppUrl(data: InquiryFormData, locale: Locale): string {
  return buildWhatsAppUrl(buildInquiryWhatsAppMessage(data, locale));
}
