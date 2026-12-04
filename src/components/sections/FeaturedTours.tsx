import { featuredTours } from "@/data/tours";
import { TourCard } from "@/components/tours/TourCard";
import { ButtonLink } from "@/components/common/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/common/Reveal";
import { Section, SectionHeading } from "@/components/common/primitives";
import { ArrowRight } from "lucide-react";

export function FeaturedTours() {
  return (
    <Section id="featured">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading eyebrow="Featured journeys" title={<>Explore Our Most <span className="italic text-gold">Loved</span> Journeys</>} lead="Private tours across Delhi, Agra, Jaipur, Rajasthan and India's wildlife parks. Ask for a quote and we will tailor it to your dates." />
          </Reveal>
          <Reveal delay={0.1}>
            <ButtonLink href="/tours/" variant="secondary">
              View all tours <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredTours.map((t, i) => (
            <StaggerItem key={t.slug}>
              <TourCard tour={t} priority={i < 2} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
