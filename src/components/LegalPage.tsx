import type { ReactNode } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { RECHTSTEXTE_STAND } from '@/lib/company';
import './LegalPage.css';

/** Lesefreundlicher Rahmen für Impressum, AGB und Datenschutz. */
export default function LegalPage({ title, description = '', children }: { title: string; description?: string; children: ReactNode }) {
  usePageMeta(`YanuGroup - ${title}`, description);

  return (
    <div className="page-legal">
      <article className="legal-article">
        <h1>{title}</h1>
        <div className="legal-content">{children}</div>
        <p className="legal-stand">Stand: {RECHTSTEXTE_STAND}</p>
      </article>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
