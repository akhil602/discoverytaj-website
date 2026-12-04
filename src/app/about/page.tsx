import type { Metadata } from "next";
import { ArrowUpRight, Handshake, Users, Briefcase, Route, ShieldCheck } from "lucide-react";
import { AboutHero } from "@/components/about/AboutHero";
import { HarryIntro } from "@/components/about/HarryIntro";
import { HarryStory } from "@/components/about/HarryStory";
import { RouteMap } from "@/components/about/RouteMap";
import { DifferenceSwitcher } from "@/components/about/DifferenceSwitcher";
import { SignatureSelector, type Mood } from "@/components/about/SignatureSelector";
import { getTour } from "@/data/tours";
import { ButtonLink } from "@/components/common/Button";
import Link from "@/components/common/Link";
import { Reveal } from "@/components/common/Reveal";
import { Section, SectionHeading, SpotlightCard } from "@/components/common/primitives";
import { SafeImage } from "@/components/common/SafeImage";
import type { ImageKey } from "@/config/images";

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

const promises = [
  { icon: Briefcase, title: "Everything under one roof", body: "Car rental, hotels, guides, escorts and ground handling, all from one team. One conversation replaces a dozen, and nothing falls between the cracks." },
  { icon: Route, title: "People who know the road", body: "Every route we sell has been walked many times by the people who plan it. You get answers from experience, not from a brochure." },
  { icon: ShieldCheck, title: "Memories without loose ends", body: "A tour should be full of stories and free of surprises. We handle the details quietly so your attention stays on India." },
];

const journeys: { title: string; body: string; image: ImageKey; focal: string; href: string }[] = [
  { title: "Same Day Agra Tours", body: "The Taj Mahal, Agra Fort and more, with your guide and car, and home by evening.", image: "taj-front", focal: "50% 40%", href: "/tours/?category=day-tour" },
  { title: "Golden Triangle Tours", body: "Delhi, Agra and Jaipur: India's classic circuit, the way it should be done.", image: "hawa-mahal", focal: "50% 40%", href: "/tours/?category=golden-triangle" },
  { title: "Rajasthan Tours", body: "Forts, palaces and desert towns, from the frescoed havelis to the lake city.", image: "amber-hd", focal: "50% 50%", href: "/tours/?category=rajasthan" },
  { title: "Wildlife Adventure Tours", body: "Tigers, leopards and open-jeep safaris, paired with the heritage around them.", image: "ranthambore", focal: "50% 50%", href: "/tours/?category=wildlife" },
];

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <HarryIntro />
      <HarryStory />

      <Section tone="raised">
        <div className="container-x">
          <Reveal>
            <SectionHeading align="center" eyebrow="What we stand for" title={<>Three promises. <span className="italic text-gold">Kept on every trip.</span></>} lead="Hariom Sharma started Discovery Taj so a traveller never has to stitch a journey together alone." />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="h-full">
                <SpotlightCard className="h-full p-7 sm:p-8">
                  <span className="grid size-12 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold">
                    <p.icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl leading-tight">{p.title}</h3>
                  <p className="mt-3 text-muted">{p.body}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <RouteMap />
      <DifferenceSwitcher />

      <Section>
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="What we specialise in" title={<>Four journeys we <span className="italic text-gold">know by heart</span></>} lead="Not a thousand tours. Four we have walked so often that the planning is instinct." />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journeys.map((j, i) => (
              <li key={j.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <article className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-2xl border border-line shadow-e2">
                    <SafeImage name={j.image} alt="" focal={j.focal} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw" className="transition-transform duration-500 [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.04]" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                    <div className="relative p-6 text-white">
                      <h3 className="font-display text-3xl leading-tight">
                        <Link href={j.href} className="after:absolute after:inset-0 after:content-['']">{j.title}</Link>
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-snug text-white/85">{j.body}</p>
                      <ArrowUpRight aria-hidden className="mt-3 size-5 text-gold" />
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="raised">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <Reveal className="h-full">
            <SpotlightCard className="h-full p-8 sm:p-9">
              <Handshake aria-hidden className="size-8 text-gold" />
              <h2 className="mt-6 font-display text-4xl leading-tight">Trusted by other travel companies</h2>
              <p className="mt-4 text-lg text-muted">Some of India&apos;s travel companies hand their own guests to us. We provide ground handling in Agra for a few selected Indian travel companies, several of them multiple-award winners in tourism.</p>
              <p className="mt-4 text-lg text-muted">When the professionals trust us with their guests, you can trust us with yours.</p>
            </SpotlightCard>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <SpotlightCard className="h-full p-8 sm:p-9">
              <Users aria-hidden className="size-8 text-gold" />
              <h2 className="mt-6 font-display text-4xl leading-tight">Our strength is people</h2>
              <p className="mt-4 text-lg text-muted">A team of travel experts, backed by a wide network of Indian tour operators and travel agents who give their best to Indian tourism.</p>
              <p className="mt-4 text-lg text-muted">When you travel with Discovery Taj, all of them are working for your journey.</p>
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>

      <SignatureSelector moods={moods} />

      <Section>
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <h2 className="font-display text-h2">Let&apos;s walk your <span className="italic text-gold">road</span> together</h2>
            <p className="mx-auto mt-5 max-w-[50ch] text-lg text-muted">Tell us what you love and we will plan around it. A real person replies, never a script.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/contact/" size="lg">Talk to our team</ButtonLink>
              <ButtonLink href="/tours/" size="lg" variant="secondary">Browse tours</ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
