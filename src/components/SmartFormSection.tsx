import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Lock,
  MessageCircle,
  AlertCircle,
} from 'lucide-react';
import { formatEuroPrice, SERVICES, type ServiceId } from '../data/services';
import type { Locale, TranslationDictionary } from '../i18n';
import {
  buildInquiryWhatsAppMessage,
  buildInquiryWhatsAppUrl,
  getServiceFeeDisplay,
  hasValidationErrors,
  validateInquiryForm,
  type InquiryFormData,
  type InquiryValidationErrors,
} from '../utils/whatsapp';

interface SmartFormSectionProps {
  locale: Locale;
  t: TranslationDictionary;
  preselectedService: ServiceId | '';
  onOpenPrivacy: () => void;
}

export function SmartFormSection({
  locale,
  t,
  preselectedService,
  onOpenPrivacy,
}: SmartFormSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    nationality: '',
    countryOfResidence: '',
    inPortugal: '',
    serviceId: preselectedService,
    preferredLanguage: locale === 'pt-PT' ? 'pt' : 'en',
    additionalInfo: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync preselected service from service cards
  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, serviceId: preselectedService }));
      setErrors((prev) => ({ ...prev, serviceId: undefined }));
      setSubmittedMessage(null);
      setSubmittedUrl(null);
    }
  }, [preselectedService]);

  // Keep preferred language aligned when user switches site language and hasn't submitted yet
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      preferredLanguage: locale === 'pt-PT' ? 'pt' : 'en',
    }));
  }, [locale]);

  // Re-translate active error messages or preview if site locale changes
  useEffect(() => {
    if (hasValidationErrors(errors)) {
      setErrors(validateInquiryForm(formData, locale));
    }
    if (submittedMessage) {
      setSubmittedMessage(buildInquiryWhatsAppMessage(formData, locale));
      setSubmittedUrl(buildInquiryWhatsAppUrl(formData, locale));
    }
  }, [locale]);

  const selectedFee = getServiceFeeDisplay(formData.serviceId, locale);
  const selectedServiceCopy = formData.serviceId
    ? t.services.items[formData.serviceId]
    : null;
  const isCustomService = formData.serviceId === 'other';

  const handleFieldChange = <K extends keyof InquiryFormData>(
    key: K,
    value: InquiryFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (submittedMessage) {
      setSubmittedMessage(null);
      setSubmittedUrl(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm(formData, locale);
    setErrors(validation);

    if (hasValidationErrors(validation)) {
      return;
    }

    const message = buildInquiryWhatsAppMessage(formData, locale);
    const url = buildInquiryWhatsAppUrl(formData, locale);
    setSubmittedMessage(message);
    setSubmittedUrl(url);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="request-form"
      className="bg-[#F7F9FB] py-20 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left column: context, dynamic price summary, and privacy notice */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#057A55]">{t.form.eyebrow}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0B1C34] sm:text-4xl">
                {t.form.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {t.form.subtitle}
              </p>
            </div>

            {/* Dynamic Service Fee Preview Card */}
            <div
              data-testid="selected-service-price-card"
              aria-live="polite"
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <p className="text-xs font-semibold text-slate-500">
                {t.form.selectedFeeLabel}
              </p>
              {selectedFee && selectedServiceCopy ? (
                <div className="mt-2">
                  <p className="font-display text-lg font-semibold text-[#0B1C34]">
                    {selectedServiceCopy.name}
                  </p>
                  <p className="mt-2 font-display text-3xl font-semibold text-[#057A55] tabular-nums">
                    {selectedFee}
                  </p>
                  {isCustomService && (
                    <p className="mt-1.5 text-sm text-slate-600">
                      {t.form.customQuoteText}
                    </p>
                  )}
                </div>
              ) : (
                <p className="mt-2 text-sm text-slate-500">
                  {t.form.fields.requiredServicePlaceholder}
                </p>
              )}
              <p className="mt-4 pt-4 border-t border-slate-100 text-xs leading-relaxed text-slate-500">
                {t.form.selectedFeeDisclaimer}
              </p>
            </div>

            {/* Privacy assurance panel */}
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#057A55]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#0B1C34]">
                    {t.form.privacyBannerTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {t.form.privacyBannerText}
                  </p>
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="mt-2.5 text-xs font-semibold text-[#057A55] underline underline-offset-2 hover:text-[#046C4E] cursor-pointer"
                  >
                    {t.footer.privacyPolicyLink}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Interactive Form or Ready WhatsApp Message Panel */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              {submittedMessage && submittedUrl ? (
                <div data-testid="whatsapp-ready-panel" className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1C34]">
                      {t.form.resultTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{t.form.resultSubtitle}</p>
                  </div>

                  <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-[#F7F9FB] p-4 font-sans text-sm leading-relaxed text-[#0B1C34]">
                    {submittedMessage}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#057A55] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#046C4E] transition-colors duration-150"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t.form.openWhatsappButton}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0B1C34] whitespace-nowrap hover:bg-slate-50 transition-colors duration-150 cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#057A55]" aria-hidden="true" />
                          <span>{t.form.copiedFeedback}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>{t.form.copyMessageButton}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedMessage(null);
                      setSubmittedUrl(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#0B1C34] cursor-pointer"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    <span>{t.form.editRequestButton}</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="inquiry-full-name"
                        className="block text-sm font-semibold text-[#0B1C34]"
                      >
                        {t.form.fields.fullName}
                      </label>
                      <input
                        id="inquiry-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder={t.form.fields.fullNamePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                        className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-[#0B1C34] placeholder:text-slate-400 focus:border-[#057A55] focus:outline-none ${
                          errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="error-full-name"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Nationality */}
                    <div>
                      <label
                        htmlFor="inquiry-nationality"
                        className="block text-sm font-semibold text-[#0B1C34]"
                      >
                        {t.form.fields.nationality}
                      </label>
                      <input
                        id="inquiry-nationality"
                        name="nationality"
                        type="text"
                        required
                        value={formData.nationality}
                        onChange={(e) => handleFieldChange('nationality', e.target.value)}
                        placeholder={t.form.fields.nationalityPlaceholder}
                        aria-invalid={Boolean(errors.nationality)}
                        aria-describedby={errors.nationality ? 'error-nationality' : undefined}
                        className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-[#0B1C34] placeholder:text-slate-400 focus:border-[#057A55] focus:outline-none ${
                          errors.nationality ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.nationality && (
                        <p
                          id="error-nationality"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.nationality}</span>
                        </p>
                      )}
                    </div>

                    {/* Current country of residence */}
                    <div>
                      <label
                        htmlFor="inquiry-country"
                        className="block text-sm font-semibold text-[#0B1C34]"
                      >
                        {t.form.fields.countryOfResidence}
                      </label>
                      <input
                        id="inquiry-country"
                        name="countryOfResidence"
                        type="text"
                        autoComplete="country-name"
                        required
                        value={formData.countryOfResidence}
                        onChange={(e) =>
                          handleFieldChange('countryOfResidence', e.target.value)
                        }
                        placeholder={t.form.fields.countryOfResidencePlaceholder}
                        aria-invalid={Boolean(errors.countryOfResidence)}
                        aria-describedby={
                          errors.countryOfResidence ? 'error-country' : undefined
                        }
                        className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-[#0B1C34] placeholder:text-slate-400 focus:border-[#057A55] focus:outline-none ${
                          errors.countryOfResidence
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.countryOfResidence && (
                        <p
                          id="error-country"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.countryOfResidence}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Are you currently in Portugal? */}
                  <fieldset>
                    <legend className="block text-sm font-semibold text-[#0B1C34]">
                      {t.form.fields.inPortugal}
                    </legend>
                    <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(
                        [
                          { value: 'yes', label: t.form.fields.inPortugalYes },
                          { value: 'no', label: t.form.fields.inPortugalNo },
                        ] as const
                      ).map((option) => {
                        const checked = formData.inPortugal === option.value;
                        return (
                          <label
                            key={option.value}
                            className={`flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ${
                              checked
                                ? 'border-[#057A55] bg-[#ECFDF5] text-[#0B1C34]'
                                : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                            }`}
                          >
                            <input
                              type="radio"
                              name="inPortugal"
                              value={option.value}
                              checked={checked}
                              onChange={() => handleFieldChange('inPortugal', option.value)}
                              className="h-4 w-4 accent-[#057A55]"
                            />
                            <span>{option.label}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.inPortugal && (
                      <p
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.inPortugal}</span>
                      </p>
                    )}
                  </fieldset>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Required service */}
                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-sm font-semibold text-[#0B1C34]"
                      >
                        {t.form.fields.requiredService}
                      </label>
                      <select
                        id="inquiry-service"
                        name="serviceId"
                        required
                        value={formData.serviceId}
                        onChange={(e) =>
                          handleFieldChange('serviceId', e.target.value as ServiceId | '')
                        }
                        aria-invalid={Boolean(errors.serviceId)}
                        aria-describedby={errors.serviceId ? 'error-service' : undefined}
                        className={`mt-1.5 block w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm text-[#0B1C34] focus:border-[#057A55] focus:outline-none ${
                          errors.serviceId ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                        }`}
                      >
                        <option value="">{t.form.fields.requiredServicePlaceholder}</option>
                        {SERVICES.map((service) => {
                          const serviceCopy = t.services.items[service.id];
                          const feeSuffix =
                            service.priceEur !== null
                              ? ` (${formatEuroPrice(service.priceEur)})`
                              : ` (${t.services.customPriceLabel})`;
                          return (
                            <option key={service.id} value={service.id}>
                              {serviceCopy.name}
                              {feeSuffix}
                            </option>
                          );
                        })}
                      </select>
                      {errors.serviceId && (
                        <p
                          id="error-service"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.serviceId}</span>
                        </p>
                      )}
                    </div>

                    {/* Preferred language */}
                    <div>
                      <label
                        htmlFor="inquiry-language"
                        className="block text-sm font-semibold text-[#0B1C34]"
                      >
                        {t.form.fields.preferredLanguage}
                      </label>
                      <select
                        id="inquiry-language"
                        name="preferredLanguage"
                        value={formData.preferredLanguage}
                        onChange={(e) =>
                          handleFieldChange(
                            'preferredLanguage',
                            e.target.value as 'en' | 'pt',
                          )
                        }
                        className="mt-1.5 block w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1C34] focus:border-[#057A55] focus:outline-none"
                      >
                        <option value="en">{t.form.languageOptions.en}</option>
                        <option value="pt">{t.form.languageOptions.pt}</option>
                      </select>
                    </div>
                  </div>

                  {/* Additional information */}
                  <div>
                    <label
                      htmlFor="inquiry-additional-info"
                      className="block text-sm font-semibold text-[#0B1C34]"
                    >
                      {t.form.fields.additionalInfo}
                    </label>
                    <textarea
                      id="inquiry-additional-info"
                      name="additionalInfo"
                      rows={4}
                      value={formData.additionalInfo}
                      onChange={(e) => handleFieldChange('additionalInfo', e.target.value)}
                      placeholder={t.form.fields.additionalInfoPlaceholder}
                      aria-describedby="hint-additional-info"
                      className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1C34] placeholder:text-slate-400 focus:border-[#057A55] focus:outline-none"
                    />
                    <p id="hint-additional-info" className="mt-1.5 text-xs text-slate-500">
                      {t.form.fields.additionalInfoHint}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#057A55] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#046C4E] transition-colors duration-150 cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.form.submitButton}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
