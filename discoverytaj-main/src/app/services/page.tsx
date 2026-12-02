import type { Metadata } from "next";
import Link from "@/components/common/Link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { PageHeader } from "@/components/common/PageHeader";
import { SafeImage } from "@/components/common/SafeImage";
import { Reveal } from "@/components/common/Reveal";
import { Section } from "@/components/common/primitives";
import { ButtonLink } from "@/components/common/Button";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Car rental, hotel booking, tour guide, tour escort and ground handling services from Discovery Taj in Agra.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title={<>Everything around your <span className="italic text-gold">journey</span></>}
        lead="Transport, hotels, guides and escorts, arranged by the same team that plans your tour."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
      <Section>
        <div className="container-x space-y-20 sm:space-y-28">
          {services.map((s, i) => {
            const flip = i % 2 === 1;
            const offers = s.points[0]?.items.slice(0, 5) ?? [];
            return (
              <Reveal key={s.slug}>
                <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div className={cn("relative aspect-[4/3] overflow-hidden rounded-xl border border-gold/40 shadow-e3", flip && "lg:order-2")}>
                    <SafeImage name={s.image} alt="" sizes="(min-width: 1024px) 45vw, 100vw" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">What we arrange</p>
                    <h2 className="mt-3 font-display text-h2 leading-[1.05]">{s.title}</h2>
                    <p className="mt-4 max-w-[52ch] text-lg text-muted">{s.summary}</p>
                    {offers.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                        {offers.map((o) => (
                          <li key={o} className="inline-flex items-center gap-2">
                            <Check aria-hidden className="size-4 text-gold" /> {o}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <ButtonLink href={`/contact/?service=${s.slug}`}>Request a quote</ButtonLink>
                      <Link href={`/services/${s.slug}/`} className="inline-flex min-h-11 items-center gap-2 px-2 font-medium text-gold underline-offset-4 hover:underline">
                        Learn more <ArrowRight aria-hidden className="size-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>
    </>
  );
}