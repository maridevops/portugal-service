import { useState } from 'react';
import { SITE_IMAGES, type SiteCopy } from '../lib/content';

interface AboutSectionProps {
  copy: SiteCopy;
}

export function AboutSection({ copy }: AboutSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="border-y border-[var(--border-subtle)] bg-[var(--surface-beige)] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative h-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-sand)] aspect-[4/3] lg:aspect-auto lg:min-h-[440px]">
              {!imageError ? (
                <img
                  src={SITE_IMAGES.aboutStudio}
                  alt={copy.aboutSection.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[var(--surface-sand)] p-8 text-center">
                  <p className="font-editorial text-xl text-[var(--navy)]">
                    Portugal Made Easy
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[var(--emerald)]">
              {copy.aboutSection.kicker}
            </p>
            <h2 className="mt-2.5 text-balance font-editorial text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--navy)]">
              {copy.aboutSection.heading}
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[var(--navy-muted)]">
              {copy.aboutSection.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {copy.aboutSection.pillars.map((pillar) => (
                <div key={pillar.title} className="py-4">
                  <dt className="text-sm font-semibold text-[var(--navy)]">
                    {pillar.title}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[var(--navy-muted)]">
                    {pillar.text}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
