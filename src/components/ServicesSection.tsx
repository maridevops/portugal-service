import {
  ArrowRight,
  Briefcase,
  FileText,
  MapPin,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import {
  SERVICES,
  formatEuroPrice,
  type ClientProfile,
  type Locale,
  type ServiceDefinition,
  type ServiceId,
  type SiteCopy,
} from '../lib/content';

interface ServicesSectionProps {
  copy: SiteCopy;
  locale: Locale;
  activeProfile: ClientProfile | null;
  onClearProfileFilter: () => void;
  onRequestService: (serviceId: ServiceId) => void;
}

function ServiceIcon({ icon }: { icon: ServiceDefinition['icon'] }) {
  const iconClass = 'h-5 w-5 text-[var(--emerald)]';
  switch (icon) {
    case 'file-text':
      return <FileText className={iconClass} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={iconClass} aria-hidden="true" />;
    case 'user-check':
      return <UserCheck className={iconClass} aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({
  copy,
  locale,
  activeProfile,
  onClearProfileFilter,
  onRequestService,
}: ServicesSectionProps) {
  const visibleServices = activeProfile
    ? SERVICES.filter((service) =>
        activeProfile.relatedServiceIds.includes(service.id),
      )
    : SERVICES;

  return (
    <section
      id="services"
      className="border-y border-[var(--border-subtle)] bg-[var(--surface-beige)] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--emerald)]">
              {copy.servicesSection.kicker}
            </p>
            <h2 className="mt-2.5 text-balance font-editorial text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--navy)]">
              {copy.servicesSection.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--navy-muted)]">
              {copy.servicesSection.intro}
            </p>
          </div>

          {activeProfile && (
            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4 lg:border-0 lg:pt-0">
              <p className="text-sm text-[var(--navy-muted)]">
                {copy.servicesSection.filteredNoticePrefix}{' '}
                <span className="font-semibold text-[var(--navy)]">
                  {activeProfile.title[locale]}
                </span>
              </p>
              <button
                type="button"
                onClick={onClearProfileFilter}
                className="min-h-[38px] rounded-lg border border-[var(--border-strong)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--navy)] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
              >
                {copy.servicesSection.filterResetLabel}
              </button>
            </div>
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
          {visibleServices.map((service, index) => {
            const spanClass =
              visibleServices.length === 5
                ? index < 3
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3'
                : visibleServices.length === 2
                  ? 'lg:col-span-3'
                  : 'lg:col-span-2';

            const price = formatEuroPrice(service.priceEur);

            return (
              <article
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-white p-6 sm:p-7 ${spanClass}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--emerald-soft)] shrink-0">
                      <ServiceIcon icon={service.icon} />
                    </div>

                    <div className="text-right">
                      <p className="font-editorial text-3xl font-medium leading-none tabular-nums text-[var(--navy)]">
                        {price}
                      </p>
                      <p className="mt-1 text-xs text-[var(--navy-muted)]">
                        {copy.servicesSection.fixedFeeNote}
                      </p>
                    </div>
                  </div>

                  <h3 className="mt-6 font-editorial text-[1.45rem] font-medium leading-snug text-[var(--navy)]">
                    {service.name[locale]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--navy-muted)]">
                    {service.summary[locale]}
                  </p>

                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                    <p className="text-xs font-semibold text-[var(--navy)]">
                      {copy.servicesSection.howWeHelpHeading}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--navy-muted)]">
                      {service.assistanceExplanation[locale]}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                    <p className="text-xs font-semibold text-[var(--navy)]">
                      {copy.servicesSection.purposesHeading}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-[var(--navy-muted)]">
                      {service.purposes[locale].map((purpose) => (
                        <li key={purpose} className="flex items-baseline gap-2.5">
                          <span
                            aria-hidden="true"
                            className="h-px w-2.5 shrink-0 translate-y-[-3px] bg-[var(--emerald)]"
                          />
                          <span>{purpose}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onRequestService(service.id)}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--navy)] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap cursor-pointer transition-colors duration-150 hover:bg-[var(--emerald)]"
                  >
                    <span>{copy.servicesSection.requestButton}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
