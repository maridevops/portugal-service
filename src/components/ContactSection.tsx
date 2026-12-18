import {
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import {
  CONTACT_INFO,
  SERVICES,
  buildDirectWhatsAppUrl,
  formatEuroPrice,
  getServiceById,
  type FormServiceOption,
  type Locale,
  type SiteCopy,
} from '../lib/content';
import {
  submitLeadRequest,
  validateLeadForm,
  type LeadFormErrors,
  type LeadFormValues,
  type LeadSubmissionResult,
} from '../lib/leadEngine';

interface ContactSectionProps {
  copy: SiteCopy;
  locale: Locale;
  selectedServiceId: FormServiceOption;
  onServiceChange: (serviceId: FormServiceOption) => void;
}

const LEAD_ENGINE_PROXY_PATH = import.meta.env.VITE_LEAD_ENGINE_PROXY_PATH as
  | string
  | undefined;

export function ContactSection({
  copy,
  locale,
  selectedServiceId,
  onServiceChange,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [nationality, setNationality] = useState('');
  const [countryOfResidence, setCountryOfResidence] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<Locale>(locale);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<LeadSubmissionResult | null>(null);

  useEffect(() => {
    setPreferredLanguage(locale);
  }, [locale]);

  useEffect(() => {
    if (submission) {
      setSubmission(null);
    }
    // Reset confirmation view if user selects a different service card from above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedServiceId]);

  const selectedService = getServiceById(selectedServiceId);
  const displayedFee = selectedService
    ? formatEuroPrice(selectedService.priceEur)
    : copy.contactSection.form.customFeeLabel;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formValues: LeadFormValues = {
      fullName,
      nationality,
      serviceId: selectedServiceId,
      countryOfResidence,
      preferredLanguage,
      message,
    };

    const validationErrors = validateLeadForm(formValues, locale);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    try {
      const result = await submitLeadRequest(
        formValues,
        locale,
        LEAD_ENGINE_PROXY_PATH,
      );
      setSubmission(result);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] bg-[var(--surface-beige)] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[var(--emerald)]">
                {copy.contactSection.kicker}
              </p>
              <h2 className="mt-2.5 text-balance font-editorial text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--navy)]">
                {copy.contactSection.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--navy-muted)]">
                {copy.contactSection.intro}
              </p>

              <div className="mt-10 border-t border-[var(--border-strong)] pt-7">
                <h3 className="font-editorial text-xl font-medium text-[var(--navy)]">
                  {copy.contactSection.directHeading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--navy-muted)]">
                  {copy.contactSection.directDescription}
                </p>

                <div className="mt-5 space-y-3">
                  <div>
                    <p className="text-xs font-medium text-[var(--navy-muted)]">
                      {copy.contactSection.phoneLabel}
                    </p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="mt-1 inline-flex items-center gap-2 font-editorial text-2xl font-medium tabular-nums text-[var(--navy)] transition-colors duration-150 hover:text-[var(--emerald)]"
                    >
                      <Phone className="h-4 w-4 text-[var(--emerald)] shrink-0" aria-hidden="true" />
                      <span>{CONTACT_INFO.phoneDisplay}</span>
                    </a>
                  </div>

                  <div>
                    <a
                      href={buildDirectWhatsAppUrl(locale)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[var(--emerald)] transition-colors duration-150 hover:text-[var(--emerald-hover)]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.contactSection.whatsappDirectLabel}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-[var(--border-subtle)] pt-5 text-xs leading-relaxed text-[var(--navy-muted)]">
              {copy.contactSection.privateNotice}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 sm:p-9">
              {submission ? (
                <div className="space-y-6" aria-live="polite">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--emerald-soft)] text-[var(--emerald)] shrink-0">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-2xl font-medium text-[var(--navy)]">
                        {copy.contactSection.form.confirmation.heading}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--navy-muted)]">
                        {copy.contactSection.form.confirmation.description}
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-beige)] px-5 py-2 text-sm">
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-[var(--navy-muted)]">
                        {copy.contactSection.form.confirmation.summaryServiceLabel}
                      </dt>
                      <dd className="text-right font-semibold text-[var(--navy)]">
                        {submission.payload.service.label}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-[var(--navy-muted)]">
                        {copy.contactSection.form.confirmation.summaryFeeLabel}
                      </dt>
                      <dd className="font-editorial text-lg font-medium tabular-nums text-[var(--emerald)]">
                        {submission.payload.service.estimatedPriceEur !== null
                          ? formatEuroPrice(submission.payload.service.estimatedPriceEur)
                          : copy.contactSection.form.customFeeLabel}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-[var(--navy-muted)]">
                        {copy.contactSection.form.confirmation.summaryNameLabel}
                      </dt>
                      <dd className="text-right font-medium text-[var(--navy)]">
                        {submission.payload.lead.fullName}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-[var(--navy-muted)]">
                        {copy.contactSection.form.confirmation.summaryCountryLabel}
                      </dt>
                      <dd className="text-right font-medium text-[var(--navy)]">
                        {submission.payload.lead.countryOfResidence}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={submission.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--emerald)] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[var(--emerald-hover)] sm:text-base"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.contactSection.form.confirmation.openWhatsAppButton}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmission(null)}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[var(--border-strong)] bg-white px-5 py-3 text-sm font-semibold text-[var(--navy)] whitespace-nowrap cursor-pointer transition-colors duration-150 hover:border-[var(--navy)]"
                    >
                      <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.contactSection.form.confirmation.editRequestButton}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                    <h3 className="font-editorial text-2xl font-medium text-[var(--navy)]">
                      {copy.contactSection.form.title}
                    </h3>
                    <div className="text-right">
                      <span className="block text-xs text-[var(--navy-muted)]">
                        {copy.contactSection.form.selectedFeeLabel}
                      </span>
                      <span
                        data-testid="selected-service-price"
                        className="font-editorial text-2xl font-medium tabular-nums text-[var(--emerald)]"
                      >
                        {displayedFee}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-sm font-medium text-[var(--navy)]"
                      >
                        {copy.contactSection.form.nameLabel} *
                      </label>
                      <input
                        id="lead-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) {
                            setErrors((prev) => ({ ...prev, fullName: undefined }));
                          }
                        }}
                        placeholder={copy.contactSection.form.namePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'lead-name-error' : undefined}
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] placeholder:text-[var(--navy-muted)]/60 transition-colors focus:border-[var(--emerald)] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p id="lead-name-error" className="mt-1.5 text-xs font-medium text-red-700">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <label
                          htmlFor="lead-nationality"
                          className="block text-sm font-medium text-[var(--navy)]"
                        >
                          {copy.contactSection.form.nationalityLabel}
                        </label>
                        <span className="text-xs text-[var(--navy-muted)]">
                          {copy.contactSection.form.nationalityOptional}
                        </span>
                      </div>
                      <input
                        id="lead-nationality"
                        name="nationality"
                        type="text"
                        value={nationality}
                        onChange={(e) => setNationality(e.target.value)}
                        placeholder={copy.contactSection.form.nationalityPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] placeholder:text-[var(--navy-muted)]/60 transition-colors focus:border-[var(--emerald)] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-service"
                      className="block text-sm font-medium text-[var(--navy)]"
                    >
                      {copy.contactSection.form.serviceLabel} *
                    </label>
                    <select
                      id="lead-service"
                      name="serviceId"
                      value={selectedServiceId}
                      onChange={(e) =>
                        onServiceChange(e.target.value as FormServiceOption)
                      }
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] transition-colors focus:border-[var(--emerald)] focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name[locale]} — {formatEuroPrice(service.priceEur)}
                        </option>
                      ))}
                      <option value="other">
                        {copy.contactSection.form.otherServiceOption}
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="lead-country"
                        className="block text-sm font-medium text-[var(--navy)]"
                      >
                        {copy.contactSection.form.countryLabel} *
                      </label>
                      <input
                        id="lead-country"
                        name="countryOfResidence"
                        type="text"
                        autoComplete="country-name"
                        required
                        value={countryOfResidence}
                        onChange={(e) => {
                          setCountryOfResidence(e.target.value);
                          if (errors.countryOfResidence) {
                            setErrors((prev) => ({
                              ...prev,
                              countryOfResidence: undefined,
                            }));
                          }
                        }}
                        placeholder={copy.contactSection.form.countryPlaceholder}
                        aria-invalid={Boolean(errors.countryOfResidence)}
                        aria-describedby={
                          errors.countryOfResidence ? 'lead-country-error' : undefined
                        }
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] placeholder:text-[var(--navy-muted)]/60 transition-colors focus:border-[var(--emerald)] focus:outline-none"
                      />
                      {errors.countryOfResidence && (
                        <p
                          id="lead-country-error"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.countryOfResidence}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-language"
                        className="block text-sm font-medium text-[var(--navy)]"
                      >
                        {copy.contactSection.form.languageLabel}
                      </label>
                      <select
                        id="lead-language"
                        name="preferredLanguage"
                        value={preferredLanguage}
                        onChange={(e) => setPreferredLanguage(e.target.value as Locale)}
                        className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] transition-colors focus:border-[var(--emerald)] focus:outline-none"
                      >
                        <option value="en">
                          {copy.contactSection.form.languageOptions.en}
                        </option>
                        <option value="pt">
                          {copy.contactSection.form.languageOptions.pt}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="lead-message"
                        className="block text-sm font-medium text-[var(--navy)]"
                      >
                        {copy.contactSection.form.messageLabel}
                      </label>
                      <span className="text-xs text-[var(--navy-muted)]">
                        {copy.contactSection.form.messageOptional}
                      </span>
                    </div>
                    <textarea
                      id="lead-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={copy.contactSection.form.messagePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-[var(--border-strong)] bg-white px-3.5 py-2.5 text-sm text-[var(--navy)] placeholder:text-[var(--navy-muted)]/60 transition-colors focus:border-[var(--emerald)] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--emerald)] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-[var(--emerald-hover)] disabled:opacity-60 sm:text-base"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{copy.contactSection.form.submitLabel}</span>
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
