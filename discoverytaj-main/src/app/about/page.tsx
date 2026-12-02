import type { Metadata } from "next";
import { Compass, Handshake, Users } from "lucide-react";
import { AboutHero } from "@/components/about/AboutHero";
import { RouteMap } from "@/components/about/RouteMap";
import { DifferenceSwitcher } from "@/components/about/DifferenceSwitcher";
import { SignatureSelector, type Mood } from "@/components/about/SignatureSelector";
import { getTour } from "@/data/tours";
import { ButtonLink } from "@/components/common/Button";
import { SafeImage } from "@/components/common/SafeImage";
import { Reveal } from "@/components/common/Reveal";
import { Section, SectionHeading, SpotlightCard } from "@/components/common/primitives";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discovery Taj is an Agra-based travel company offering Same Day Agra Tours, Golden Triangle, Rajasthan and Wildlife Adventure tours, with offices across North India.",
};

/** Mood to tour slugs. Tours are resolved from the catalogue so titles and copy never drift. */
const moodDefs: { id: string; label: string; slugs: string[] }[] = [
  { id: "sunrise", label: "Sunrise & Architecture", slugs: ["sunrise-taj-mahal-tour-from-delhi", "same-day-taj-mahal-sunrise-tour-ex-agra", "private-taj-mahal-tour-from-delhi"] },
  { id: "royal", label: "Royal Heritage Hotels", slugs: ["golden-triangle-with-mandawa", "udaipur-jawai-jodhpur-6-days", "golden-triangle-luxury-7-days"] },
  { id: "food-night", label: "Street Food & Night Views", slugs: ["agra-street-food-tuk-tuk-safari", "delhi-night-view-tour", "jaipur-night-view-tour"] },
  { id: "wild", label: "Wild Safaris & Village Life", slugs: ["udaipur-jawai-jodhpur-6-days", "village-tours-in-rajasthan", "rural-rajasthan-18-days"] },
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
      <RouteMap />
      <DifferenceSwitcher />
      <SignatureSelector moods={moods} />

      <Section>
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Our story" title={<>From tour executive to <span className="italic text-gold">Discovery Taj</span></>} />
            <div className="mt-8 space-y-5 text-lg text-muted">
              <p>I&apos;m Harry. I started my career as a professional tour executive and explored many places across India. Through this exploration I met many people from different countries. My friends and colleagues suggested that I share my experience through a travel company.</p>
              <p>With the help of my business partner, we started our travel company under the name &ldquo;Discovery Taj&rdquo;. Our objective is to give all possible services to make a tour with memories.</p>
              <p>Now, with years of experience, I am doing well in this field and have repeat guests from all over the world. Our head office is in Agra, and we have associate offices in Khajuraho, Varanasi and Rajasthan.</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-line shadow-e3">
              <SafeImage name="taj-mehtab" sizes="(min-width: 1024px) 45vw, 100vw" alt="The Taj Mahal viewed across the Yamuna from Mehtab Bagh" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="raised">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal>
            <SpotlightCard className="h-full p-9">
              <Compass aria-hidden className="size-8 text-gold" />
              <h2 className="mt-6 font-display text-4xl">What We Specialize In</h2>
              <div className="mt-5 space-y-4 text-muted">
                <p>We specialize in Same Day Agra Tours, Golden Triangle Tours, Rajasthan Tours and Wildlife Adventure Tours.</p>
              </div>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.08}>
            <SpotlightCard className="h-full p-9">
              <Handshake aria-hidden className="size-8 text-gold" />
              <h2 className="mt-6 font-display text-4xl">Ground Handling in Agra</h2>
              <div className="mt-5 space-y-4 text-muted">
                <p>We also provide ground handling services in Agra to a few selected Indian travel companies, several of which have won many tourism awards.</p>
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
              <p>Our strength is our team of travel experts and our wide network of Indian tour operators and travel agents, who are committed to giving their best for the Indian tourism industry.</p>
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
