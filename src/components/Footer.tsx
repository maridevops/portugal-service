import { ArrowUp } from 'lucide-react';
import type { SiteCopy } from '../lib/content';

interface FooterProps {
  copy: SiteCopy;
}

export function Footer({ copy }: FooterProps) {
  return (
    <footer className="border-t border-[var(--border)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>{copy.footer.copyright}</p>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="#servicos"
            className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--ink)]"
          >
            {copy.nav.services}
          </a>
          <a
            href="#como"
            className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--ink)]"
          >
            {copy.nav.howItWorks}
          </a>
          <a
            href="#contacto"
            className="whitespace-nowrap transition-colors duration-150 hover:text-[var(--ink)]"
          >
            {copy.nav.contact}
          </a>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[var(--ink)] transition-colors duration-150 hover:text-[var(--accent)]"
          >
            <span>{copy.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
