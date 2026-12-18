import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import {
  CLIENT_PROFILES,
  getServiceById,
  type ClientProfile,
  type Locale,
  type SiteCopy,
} from '../lib/content';

interface ProfilesSectionProps {
  copy: SiteCopy;
  locale: Locale;
  onSelectProfile: (profile: ClientProfile) => void;
}

function ProfileImage({ src, alt, fallbackTitle }: { src: string; alt: string; fallbackTitle: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[var(--surface-sand)] p-6 text-center">
        <span className="font-editorial text-lg text-[var(--navy)]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function ProfilesSection({ copy, locale, onSelectProfile }: ProfilesSectionProps) {
  return (
    <section className="bg-white py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--emerald)]">
            {copy.profilesSection.kicker}
          </p>
          <h2 className="mt-2.5 text-balance font-editorial text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--navy)]">
            {copy.profilesSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--navy-muted)]">
            {copy.profilesSection.intro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {CLIENT_PROFILES.map((profile) => {
            const relatedNames = profile.relatedServiceIds
              .map((id) => getServiceById(id)?.shortLabel[locale])
              .filter(Boolean)
              .join(' · ');

            return (
              <article
                key={profile.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white transition-colors duration-200 hover:border-[var(--border-strong)]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[var(--surface-beige)]">
                  <ProfileImage
                    src={profile.image}
                    alt={profile.imageAlt[locale]}
                    fallbackTitle={profile.title[locale]}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-editorial text-2xl font-medium leading-snug text-[var(--navy)]">
                      {profile.title[locale]}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--navy-muted)] sm:text-[0.95rem]">
                      {profile.description[locale]}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <p className="text-xs text-[var(--navy-muted)]">
                      <span>{copy.profilesSection.relatedLabel}: </span>
                      <span className="font-medium text-[var(--navy)]">{relatedNames}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => onSelectProfile(profile)}
                      className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--emerald)] whitespace-nowrap cursor-pointer transition-colors duration-150 hover:text-[var(--emerald-hover)]"
                    >
                      <span>{profile.ctaLabel[locale]}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
