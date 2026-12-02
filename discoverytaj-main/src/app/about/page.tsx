import type { Metadata } from "next";
import { Compass, Handshake, Users } from "lucide-react";
import { AboutHero } from "@/components/about/AboutHero";
import { RouteMap } from "@/components/about/RouteMap";
import { DifferenceSwitcher } from "@/components/about/DifferenceSwitcher";
import { SignatureSelector, type Mood } from "@/components/about/SignatureSelector";
import { MeetHarry } from "@/components/about/MeetHarry";
import { getTour } from "@/data/tours";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { Section, SpotlightCard } from "@/components/common/primitives";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discovery Taj is an Agra-based travel company offering Same Day Agra Tours, Golden Triangle, Rajasthan and Wildlife Adventure tours, with offices across North India.",
};

/** Mood to tour slugs. Tours are resolved from the catalogue so titles and copy never drift. */
const moodDefs: { id: string; label: string; slugs: string[] }[] = [
  { id: "sunrise", label: "Sunrise & Architecture", slugs: ["sunrise-taj-mahal-tour-from-delhi", "same-day-taj-mahal-sunrise-tour-ex-agra", "private-taj-mahal-tour-from-delhi"] },
  { id: "royal", label: "Royal Heritage Hotels", slugs: ["golden-triangle-with-mandawa", "udaipur-jawai-jodhpur-6-days", "golden-triangle-luxury-7-days"] },
  { id: "food-night", label: "Street Food & Night Views", slugs: ["agra-street-food-tuk-tuk-safari", "delhi-night-view-tour", "jaipur-night-view-tour"] },
  { id: "wild", label: "Wild Safaris & Village Life", slugs: ["udaipur-jawai-jodhpur-6-days", "village-tours-in-rajasthan", "royal-rajasthan-18-days"] },
  { id: "spiritual", label: "Spiritual Trails", slugs: ["mathura-vrindavan-tour", "delhi-night-view-tour", "delhi-full-day-city-tour"] },
];

const moods: Mood[] = moodDefs.map((m) => ({
  id: m.id,
  label: m.label,
  tours: m.slugs.flatMap((s) => {
    const t = getTour(s);
    return t ? [{ slug: t.slug, title: t.title, summary: t.summary, duration: t.durationLabel, image: t.image }] : [];
  }),
}));

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MeetHarry />
      <RouteMap />
      <DifferenceSwitcher />
      <SignatureSelector moods={moods} />

      <Section tone="raised">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal>
            <SpotlightCard className="h-full p-9">
              <Compass aria-hidden className="size-8 text-gold" />
              <h2 className="mt-6 font-display text-4xl">What We Specialize In</h2>
              <div className="mt-5 space-y-4 text-muted">
                <p>Four journeys we know by heart: Same Day Agra Tours, Golden Triangle Tours, Rajasthan Tours and Wildlife Adventure Tours. Each one is designed by people who have walked it many times.</p>
              </div>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.08}>
            <SpotlightCard className="h-full p-9">
              <Handshake aria-hidden className="size-8 text-gold" />
              <h2 className="mt-6 font-display text-4xl">Ground Handling in Agra</h2>
              <div className="mt-5 space-y-4 text-muted">
                <p>Other travel companies trust us with their guests too. We provide ground handling in Agra for a few selected Indian travel companies, several of which have won many tourism awards.</p>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="container-x max-w-4xl text-center">
          <Reveal>
            <Users aria-hidden className="mx-auto size-8 text-gold" />
            <h2 className="mt-6 font-display text-h2">Our Strength</h2>
            <div className="mt-6 space-y-5 text-lg text-muted">
              <p>Our strength is people: a team of travel experts, backed by a wide network of Indian tour operators and travel agents who give their best to Indian tourism. When you travel with us, all of them are working for your journey.</p>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact/" size="lg">
                Contact us
              </ButtonLink>
              <ButtonLink href="/tours/" size="lg" variant="secondary">
                Browse tours
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
