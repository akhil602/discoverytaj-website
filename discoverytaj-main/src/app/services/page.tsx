import type { Metadata } from "next";
import Link from "@/components/common/Link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { PageHeader } from "@/components/common/PageHeader";
import { SafeImage } from "@/components/common/SafeImage";
import { Stagger, StaggerItem } from "@/components/common/Reveal";
import { Section } from "@/components/common/primitives";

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
        <div className="container-x">
          <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((s) => (
              <StaggerItem key={s.slug}>
                <article className="group/card relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-e1 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-e2 focus-within:border-gold/50">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <SafeImage name={s.image} alt="" sizes="(min-width: 1280px) 26vw, (min-width: 768px) 45vw, 100vw" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover/card:scale-[1.03]" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-3xl leading-[1.1]">
                      <Link href={`/services/${s.slug}/`} className="after:absolute after:inset-0 after:content-['']">
                        {s.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-muted">{s.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-gold">
                      Learn more <ArrowUpRight aria-hidden className="size-4" />
                    </span>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>
    </>
  );
}
