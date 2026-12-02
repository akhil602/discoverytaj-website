import type { Metadata } from "next";
import { tours } from "@/data/tours";
import { generalFaqs } from "@/data/faqs";
import { GoldenTriangle } from "@/components/destinations/GoldenTriangle";
import { TourCard } from "@/components/tours/TourCard";
import { FaqList } from "@/components/common/FaqList";
import { Reveal, Stagger, StaggerItem } from "@/components/common/Reveal";
import { Section, SectionHeading } from "@/components/common/primitives";

export const metadata: Metadata = {
  title: "Golden Triangle Tours",
  description: "Golden Triangle tours from 3 to 14 days, from Delhi, Agra and Jaipur to the painted havelis of Mandawa, Rajasthan, Varanasi, Amritsar and wildlife extensions.",
};

export default function GoldenTrianglePage() {
  const list = tours.filter((t) => t.category === "golden-triangle" || t.slug === "golden-triangle-luxury-7-days");
  return (
    <>
      <div className="pt-24 sm:pt-28">
        <GoldenTriangle standalone />
      </div>
      <Section>
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Choose your pace" title={<>Golden Triangle <span className="italic text-gold">journeys</span></>} className="mb-12" />
          </Reveal>
          <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {list.map((t) => (
              <StaggerItem key={t.slug}>
                <TourCard tour={t} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>
      <Section tone="raised">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <SectionHeading eyebrow="FAQ" title={<>Before you <span className="italic text-gold">go</span></>} />
          </Reveal>
          <FaqList items={generalFaqs} />
        </div>
      </Section>
    </>
  );
}
