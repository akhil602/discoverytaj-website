import type { Metadata } from "next";
import { dayTours } from "@/data/tours";
import { PageHeader } from "@/components/common/PageHeader";
import { TourCard } from "@/components/tours/TourCard";
import { Stagger, StaggerItem } from "@/components/common/Reveal";
import { ButtonLink } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Day Tours",
  description: "Seven well-paced day and half-day tours from Agra, Delhi and Jaipur.",
};

export default function DayToursPage() {
  return (
    <>
      <PageHeader
        eyebrow="Day tours"
        title={<>Discover more in a <span className="italic text-gold">day</span></>}
        lead="Short on time? Each of these runs privately, with a licensed guide and a driver, starting from your hotel."
        crumbs={[{ label: "Home", href: "/" }, { label: "Day Tours" }]}
      >
        <ButtonLink href="/tours/?duration=1" variant="secondary">
          Filter all one-day tours
        </ButtonLink>
      </PageHeader>
      <div className="container-x py-14 sm:py-20">
        <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {dayTours.map((t) => (
            <StaggerItem key={t.slug}>
              <TourCard tour={t} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </>
  );
}
