import type { Metadata } from "next";
import { Compass, Handshake, Users } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ButtonLink } from "@/components/common/Button";
import { SafeImage } from "@/components/common/SafeImage";
import { Reveal } from "@/components/common/Reveal";
import { Section, SectionHeading, SpotlightCard } from "@/components/common/primitives";

export const metadata: Metadata = {
  title: "About Us",
  description: "Discovery Taj is an Agra-based travel company offering Same Day Agra Tours, Golden Triangle, Rajasthan and Wildlife Adventure tours, with offices across North India.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title={<>Tours made with <span className="italic text-gold">memories</span></>}
        lead="Discovery Taj gives you every possible service to make a tour you will remember."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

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
