import { CheckCircle2, Compass, MessageSquareText } from 'lucide-react';
import type { ProcessStepItem, SiteCopy } from '../lib/content';

interface ProcessSectionProps {
  copy: SiteCopy;
}

function StepIcon({ icon }: { icon: ProcessStepItem['icon'] }) {
  const iconClass = 'h-5 w-5 text-[var(--emerald)]';
  switch (icon) {
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'message-square':
      return <MessageSquareText className={iconClass} aria-hidden="true" />;
    case 'check-circle':
      return <CheckCircle2 className={iconClass} aria-hidden="true" />;
  }
}

export function ProcessSection({ copy }: ProcessSectionProps) {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--emerald)]">
            {copy.processSection.kicker}
          </p>
          <h2 className="mt-2.5 text-balance font-editorial text-[clamp(2rem,3.4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.015em] text-[var(--navy)]">
            {copy.processSection.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--navy-muted)]">
            {copy.processSection.intro}
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
          {copy.processSection.steps.map((step) => (
            <li
              key={step.number}
              className="border-t border-[var(--border-strong)] pt-7"
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="font-editorial text-3xl font-medium tabular-nums text-[var(--emerald)]"
                >
                  {step.number}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--emerald-soft)]">
                  <StepIcon icon={step.icon} />
                </div>
              </div>

              <h3 className="mt-6 font-editorial text-2xl font-medium leading-snug text-[var(--navy)]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--navy-muted)] sm:text-[0.95rem]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
