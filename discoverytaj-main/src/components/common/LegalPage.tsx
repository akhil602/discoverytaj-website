import type { ReactNode } from "react";
import { PageHeader } from "./PageHeader";

export function LegalPage({ title, crumb, updated, children }: { title: string; crumb: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} crumbs={[{ label: "Home", href: "/" }, { label: crumb }]} />
      <div className="container-x max-w-3xl py-14 sm:py-20">
        <p className="mb-10 rounded-lg border border-gold/30 bg-gold/5 p-4 text-sm text-muted">
          Placeholder text for a demonstration build. Have it reviewed and replaced by qualified legal counsel before launch. Last updated {updated}.
        </p>
        <div className="space-y-10 [&_h2]:font-display [&_h2]:text-3xl [&_p]:mt-3 [&_p]:text-muted [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6 [&_ul]:text-muted">{children}</div>
      </div>
    </>
  );
}
