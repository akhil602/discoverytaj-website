import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { destinations, destinationById } from "@/data/destinations";
import { tours } from "@/data/tours";
import type { DestinationId } from "@/data/types";
import { img } from "@/config/images";
import { PageHeader } from "@/components/common/PageHeader";
import { SafeImage } from "@/components/common/SafeImage";
import { Section, SectionHeading } from "@/components/common/primitives";
import { ButtonLink } from "@/components/common/Button";
import { TourCard } from "@/components/tours/TourCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = destinationById[slug as DestinationId];
  if (!d) return {};
  return { title: d.name, description: `${d.blurb} See what to visit in ${d.name} and the tours that include it.`, openGraph: { images: [img(d.image).src] } };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = destinationById[slug as DestinationId];
  if (!d) notFound();
  const here = tours.filter((t) => t.destinations.includes(d.id));

  return (
    <>
      <PageHeader eyebrow="Destination" title={d.name} lead={d.blurb} crumbs={[{ label: "Home", href: "/" }, { label: "Destinations", href: "/destinations/" }, { label: d.name }]} />

      <Section>
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
            <SafeImage name={d.image} priority sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div>
            <h2 className="font-display text-h2">Don&apos;t miss</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {d.attractions.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-lg border border-line bg-surface px-4 py-3">
                  <MapPin aria-hidden className="size-4 shrink-0 text-gold" /> {a}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/tours/?destination=${d.id}`}>See all {d.name} tours</ButtonLink>
              <ButtonLink href="/ai-trip-planner/" variant="secondary">
                Plan with AI
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>

      {here.length > 0 && (
        <Section tone="raised">
          <div className="container-x">
            <SectionHeading eyebrow={`Tours including ${d.name}`} title={<>Journeys that <span className="italic text-gold">visit</span> {d.name}</>} className="mb-12" />
            <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {here.slice(0, 6).map((t) => (
                <li key={t.slug}>
                  <TourCard tour={t} />
                </li>
              ))}
            </ul>
            {here.length > 6 && (
              <div className="mt-10 text-center">
                <ButtonLink href={`/tours/?destination=${d.id}`} variant="secondary">
                  View all {here.length} tours
                </ButtonLink>
              </div>
            )}
          </div>
        </Section>
      )}
      <FinalCTA />
    </>
  );
}
