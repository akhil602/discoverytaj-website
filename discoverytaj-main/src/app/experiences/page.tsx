import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Experiences",
  description: "Heritage, food, spiritual, photography, royal, sunrise, shopping and local-life experiences across India.",
};

export default function ExperiencesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Experiences"
        title={<>Experience India <span className="italic text-gold">beyond</span> the ordinary</>}
        lead="Choose a theme to see the tours that lean into it, or let the planner weave several together."
        crumbs={[{ label: "Home", href: "/" }, { label: "Experiences" }]}
      />
      <ExperiencesSection heading={false} />
      <FinalCTA />
    </>
  );
}
