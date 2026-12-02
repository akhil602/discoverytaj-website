import type { Metadata } from "next";
import Link from "@/components/common/Link";
import { ArrowUpRight, Clock } from "lucide-react";
import { articles } from "@/data/articles";
import { PageHeader } from "@/components/common/PageHeader";
import { SafeImage } from "@/components/common/SafeImage";
import { Section } from "@/components/common/primitives";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Journal",
  description: "Practical guides for planning India: when to go, how many days you need, and what to do beyond the famous monuments.",
};

export default function JournalPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title={<>Ideas for your next <span className="italic text-gold">journey</span></>}
        lead="Short, practical reads from our team in Agra."
        crumbs={[{ label: "Home", href: "/" }, { label: "Journal" }]}
      />
      <Section>
        <div className="container-x space-y-10">
          <article className="group/card relative grid overflow-hidden rounded-xl border border-line bg-surface shadow-e1 transition-[box-shadow,border-color] duration-500 hover:border-gold/50 hover:shadow-e2 lg:grid-cols-[1.2fr_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[360px]">
              <SafeImage name={lead.image} priority alt="" sizes="(min-width: 1024px) 55vw, 100vw" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover/card:scale-[1.04]" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">Latest · {lead.category}</p>
              <h2 className="mt-3 font-display text-h2 leading-[1.05]">
                <Link href={`/journal/${lead.slug}/`} className="after:absolute after:inset-0 after:content-['']">
                  {lead.title}
                </Link>
              </h2>
              <p className="mt-4 text-lg text-muted">{lead.excerpt}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
                <Clock aria-hidden className="size-4" /> {lead.readMinutes} min read
              </p>
            </div>
          </article>

          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rest.map((a) => (
              <li key={a.slug}>
                <article className="group/card relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-e1 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-e2 focus-within:border-gold/50">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <SafeImage name={a.image} alt="" sizes="(min-width: 1280px) 26vw, (min-width: 768px) 45vw, 100vw" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover/card:scale-[1.05]" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold">{a.category}</p>
                    <h3 className="mt-2 font-display text-2xl leading-[1.15]">
                      <Link href={`/journal/${a.slug}/`} className="after:absolute after:inset-0 after:content-['']">
                        {a.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-muted">{a.excerpt}</p>
                    <span className="mt-auto flex items-center justify-between pt-6 text-sm">
                      <span className="inline-flex items-center gap-2 text-muted">
                        <Clock aria-hidden className="size-4" /> {a.readMinutes} min read
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium text-gold">
                        Read <ArrowUpRight aria-hidden className="size-4" />
                      </span>
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
