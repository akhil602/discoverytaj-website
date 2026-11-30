import { Hero } from "@/components/hero/Hero";
import { StatsStrip } from "@/components/sections/StatsStrip";
import { FeaturedTours } from "@/components/sections/FeaturedTours";
import { GoldenTriangle } from "@/components/destinations/GoldenTriangle";
import { DayTours } from "@/components/sections/DayTours";
import { WhyUs } from "@/components/sections/WhyUs";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { Inspiration } from "@/components/sections/Inspiration";
import { ReviewsTrust } from "@/components/sections/ReviewsTrust";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <FeaturedTours />
      <GoldenTriangle />
      <DayTours />
      <WhyUs />
      <ExperiencesSection />
      <Inspiration />
      <ReviewsTrust />
      <FinalCTA />
    </>
  );
}
