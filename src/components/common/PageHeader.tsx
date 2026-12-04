import Link from "@/components/common/Link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { AuroraBackground } from "./primitives";

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
}) {
  return (
    <header className="relative isolate overflow-hidden border-b border-line pb-14 pt-36 sm:pb-20 sm:pt-44">
      <AuroraBackground className="-z-10 opacity-70" />
      <div className="container-x">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1">
                  {c.href ? (
                    <Link href={c.href} className="inline-flex min-h-11 min-w-11 items-center transition-colors hover:text-fg">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-fg">
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight aria-hidden className="size-3.5" />}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="animate-rise">
          {eyebrow && <p className="mb-5 text-xs font-medium uppercase tracking-[0.22em] text-gold">{eyebrow}</p>}
          <h1 className="font-display text-h1 max-w-4xl">{title}</h1>
          {lead && <p className="mt-6 max-w-[58ch] text-lg text-muted sm:text-xl">{lead}</p>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </header>
  );
}
