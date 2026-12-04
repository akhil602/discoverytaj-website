import type { Metadata } from "next";
import Link from "@/components/common/Link";
import { ArrowUpRight } from "lucide-react";
import { destinations } from "@/data/destinations";
import { tours } from "@/data/tours";
import { PageHeader } from "@/components/common/PageHeader";
import { SafeImage } from "@/components/common/SafeImage";
import { Section } from "@/components/common/primitives";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Delhi, Agra, Jaipur, Fatehpur Sikri, Mathura and Vrindavan: what to see and the tours that visit each.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Destinations"
        title={<>Where your journey <span className="italic text-gold">could take you</span></>}
        lead="Start with a place, then see every tour that visits it."
        crumbs={[{ label: "Home", href: "/" }, { label: "Destinations" }]}
      />
      <Section>
        <div className="container-x">
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {destinations.map((d) => {
              const count = tours.filter((t) => t.destinations.includes(d.id)).length;
              return (
                <li key={d.id}>
                  <article className="group/card relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-e1 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-e2 focus-within:border-gold/50">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <SafeImage name={d.image} alt="" sizes="(min-width: 1280px) 26vw, (min-width: 768px) 45vw, 100vw" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover/card:scale-[1.03]" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-display text-3xl leading-[1.1]">
                        <Link href={`/destinations/${d.id}/`} className="after:absolute after:inset-0 after:content-['']">
                          {d.name}
                        </Link>
                      </h2>
                      <p className="mt-2 text-muted">{d.blurb}</p>
                      <span className="mt-auto flex items-center justify-between pt-6 text-sm">
                        <span className="text-muted">
                          {count} {count === 1 ? "tour" : "tours"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-medium text-gold">
                          Explore <ArrowUpRight aria-hidden className="size-4" />
                        </span>
                      </span>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
