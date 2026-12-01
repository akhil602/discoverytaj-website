import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/common/PageHeader";
import { Skeleton, Section, SectionHeading } from "@/components/common/primitives";
import { Reveal } from "@/components/common/Reveal";
import { PlannerApp } from "@/components/ai/PlannerApp";
import { BudgetOptimizer } from "@/components/ai/BudgetOptimizer";
import { TravelMatch } from "@/components/ai/TravelMatch";

export const metadata: Metadata = {
  title: "AI Trip Planner",
  description: "Sketch a personalised India itinerary in six quick steps. A demo planner that is clearly labelled and ready for a real AI service.",
};

export default function PlannerPage() {
  return (
    <>
      <PageHeader
        eyebrow="AI Trip Planner · Demo"
        title={<>Design your journey, <span className="italic text-gradient">in minutes</span></>}
        lead="Tell us where, how long, who with and what you love. We will sketch a day-by-day plan with costs. Results are demo recommendations produced by simple rules on structured data, not by a live AI model."
        crumbs={[{ label: "Home", href: "/" }, { label: "AI Trip Planner" }]}
      />

      <div id="planner" className="container-x scroll-mt-24 py-12 sm:py-16">
        <Suspense fallback={<Skeleton className="h-[600px] rounded-xl" />}>
          <PlannerApp />
        </Suspense>
      </div>

      <Section tone="raised" id="budget-optimizer">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="AI Budget Optimizer · Demo" title={<>See where every <span className="italic text-gold">dollar</span> goes</>} lead="Change anything and the allocation recalculates instantly." className="mb-12" />
          </Reveal>
          <Reveal>
            <BudgetOptimizer />
          </Reveal>
        </div>
      </Section>

      <Section id="travel-match">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="AI Travel Match · Demo" title={<>Not sure where to start? <span className="italic text-gold">Match a tour.</span></>} lead="Three quick questions, then the tours that fit." className="mb-12" />
          </Reveal>
          <Reveal>
            <TravelMatch />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
