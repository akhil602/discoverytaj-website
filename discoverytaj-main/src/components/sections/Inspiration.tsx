import Link from "@/components/common/Link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/data/articles";
import { SafeImage } from "@/components/common/SafeImage";
import { Reveal, Stagger, StaggerItem } from "@/components/common/Reveal";
import { Section, SectionHeading } from "@/components/common/primitives";

export function Inspiration() {
  const [lead, ...rest] = articles.slice(0, 5);
  return (
    <Section tone="raised">
      <div className="container-x">
        <Reveal>
          <SectionHeading eyebrow="The Journal" title={<>Inspiration for Your Next <span className="italic text-gold">Journey</span></>} className="mb-14" />
        </Reveal>

        <Stagger className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
          <StaggerItem className="min-w-0 lg:col-span-7">
            <Link href={`/journal/${lead.slug}/`} className="group block">
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line">
                <SafeImage name={lead.image} alt="" sizes="(min-width: 1024px) 58vw, 100vw" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <p className="mt-6 text-xs uppercase tracking-[0.2em] text-gold">
                {lead.category} · {lead.readMinutes} min read
              </p>
              <h3 className="mt-3 font-display text-4xl sm:text-5xl">
                <span className="bg-gradient-to-r from-current to-current bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">{lead.title}</span>
              </h3>
              <p className="mt-4 max-w-[56ch] text-muted">{lead.excerpt}</p>
            </Link>
          </StaggerItem>

          <div className="min-w-0 lg:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              {rest.map((a) => (
                <li key={a.slug}>
                  <StaggerItem>
                    <Link href={`/journal/${a.slug}/`} className="group flex items-center gap-5 py-5">
                      <div className="relative size-24 shrink-0 overflow-hidden rounded-md sm:size-28">
                        <SafeImage name={a.image} alt="" sizes="112px" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.03]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs uppercase tracking-[0.18em] text-muted">
                          {a.category} · {a.readMinutes} min
                        </p>
                        <h3 className="mt-1.5 font-display text-[1.65rem] leading-tight transition-colors group-hover:text-gold">{a.title}</h3>
                      </div>
                      <ArrowUpRight aria-hidden className="size-5 shrink-0 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                    </Link>
                  </StaggerItem>
                </li>
              ))}
            </ul>
          </div>
        </Stagger>
      </div>
    </Section>
  );
}
