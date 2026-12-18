import type { SiteCopy } from '../lib/content';

interface ProcessSectionProps {
  copy: SiteCopy;
}

export function ProcessSection({ copy }: ProcessSectionProps) {
  return (
    <section
      id="como"
      className="border-t border-[var(--border)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <h2 className="text-balance text-[clamp(2rem,3.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.015em] text-[var(--ink)]">
            {copy.process.heading}
          </h2>
          <p className="mt-3 text-base text-[var(--muted)]">
            {copy.process.subtitle}
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {copy.process.steps.map((step) => (
            <li
              key={step.index}
              className="border-t-2 border-[var(--accent)] pt-6"
            >
              <span
                aria-hidden="true"
                className="block font-serif-editorial text-4xl font-bold leading-none tabular-nums text-[var(--accent)]"
              >
                {step.index}
              </span>
              <h3 className="mt-4 font-serif-editorial text-xl font-semibold leading-snug text-[var(--ink)] sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
