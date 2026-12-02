import type { Metadata } from "next";
import Link from "@/components/common/Link";
import { notFound } from "next/navigation";
import { AlertCircle, Check, X } from "lucide-react";
import { getTour, relatedTours, tours } from "@/data/tours";
import { generalFaqs } from "@/data/faqs";
import { tourRedirects } from "@/data/redirects";
import { RedirectNotice } from "@/components/common/RedirectNotice";
import { img } from "@/config/images";
import { TripAdvisorLogo } from "@/components/common/TripAdvisorLogo";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/common/Button";
import { TourHero } from "@/components/tours/TourHero";
import { ItineraryTimeline } from "@/components/tours/ItineraryTimeline";
import { Gallery } from "@/components/tours/Gallery";
import { BookingCard, MobileEnquiry, StickyBookingBar } from "@/components/tours/StickyBooking";
import { TourCard } from "@/components/tours/TourCard";
import { FaqList } from "@/components/common/FaqList";
import { Reveal, Stagger, StaggerItem } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/primitives";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...tours.map((t) => t.slug), ...Object.keys(tourRedirects)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const t = getTour(slug);
  if (!t) return tourRedirects[slug] ? { title: "Page moved", robots: { index: false, follow: true }, alternates: { canonical: tourRedirects[slug] } } : {};
  return {
    title: t.title,
    description: t.summary,
    alternates: { canonical: `/tours/${t.slug}/` },
    openGraph: { title: t.title, description: t.summary, type: "website", url: `/tours/${t.slug}/`, images: [img(t.image).src] },
    twitter: { card: "summary_large_image", title: t.title, description: t.summary, images: [img(t.image).src] },
  };
}

export default async function TourPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = getTour(slug);
  if (!tour && tourRedirects[slug]) return <RedirectNotice to={tourRedirects[slug]} />;
  if (!tour) notFound();
  const related = relatedTours(tour, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.title,
    description: tour.summary,
    url: `${site.url}/tours/${tour.slug}/`,
    image: `${site.url}${img(tour.image).src}`,
    provider: { "@type": "TravelAgency", name: site.name, url: site.url, telephone: site.phone, email: site.email },
    touristType: tour.styles,
    itinerary: tour.itinerary.map((i) => ({ "@type": "TouristAttraction", name: i.title })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TourHero tour={tour} />

      <div className="container-x grid gap-14 py-16 sm:py-24 lg:grid-cols-[1fr_380px] lg:gap-16">
        <div className="min-w-0 space-y-24">
          <Reveal>
            <section aria-labelledby="overview">
              <h2 id="overview" className="font-display text-4xl sm:text-5xl">
                Overview
              </h2>
              <p className="mt-6 max-w-[64ch] text-lg text-muted">{tour.description}</p>
              <h3 className="mb-4 mt-10 text-xs font-medium uppercase tracking-[0.2em] text-gold">Highlights</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 rounded-md border border-line bg-surface px-4 py-3.5">
                    <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                      <Check className="size-3.5" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <ItineraryTimeline items={tour.itinerary} heading={tour.days > 1 ? "Day by day" : "How the day unfolds"} />

          <Reveal>
            <Gallery keys={tour.gallery} />
          </Reveal>

          {(tour.included.length > 0 || tour.excluded.length > 0) && (
          <Reveal>
            <section aria-label="What is included" className="grid gap-8 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-surface p-7">
                <h2 className="font-display text-3xl">Included</h2>
                <ul className="mt-5 space-y-3">
                  {tour.included.map((x) => (
                    <li key={x} className="flex gap-3 text-[0.95rem]">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-emerald" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-lg border border-line bg-surface p-7">
                <h2 className="font-display text-3xl">Not included</h2>
                <ul className="mt-5 space-y-3">
                  {tour.excluded.map((x) => (
                    <li key={x} className="flex gap-3 text-[0.95rem] text-muted">
                      <X aria-hidden className="mt-1 size-4 shrink-0 text-rose" /> {x}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Reveal>
          )}

          {tour.important.length > 0 && (
          <Reveal>
            <section aria-labelledby="important" className="rounded-lg border border-gold/30 bg-gold/5 p-7 sm:p-9">
              <h2 id="important" className="flex items-center gap-3 font-display text-3xl">
                <AlertCircle aria-hidden className="size-6 text-gold" /> Important information
              </h2>
              <ul className="mt-5 list-disc space-y-2.5 pl-5 text-muted marker:text-gold">
                {tour.important.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </section>
          </Reveal>
          )}

          <section aria-labelledby="reviews" className="rounded-lg border border-line bg-surface p-7 sm:p-9">
            <h2 id="reviews" className="font-display text-3xl sm:text-4xl">
              Traveller reviews
            </h2>
            <p className="mt-4 max-w-[60ch] text-muted">Read what guests say about Discovery Taj on TripAdvisor.</p>
            <ButtonLink href={site.tripadvisor} target="_blank" rel="noopener noreferrer" variant="secondary" className="mt-6">
              Read reviews on <TripAdvisorLogo markClassName="size-5" />
            </ButtonLink>
          </section>

          <MobileEnquiry tour={tour} />

          <section aria-labelledby="faqs">
            <h2 id="faqs" className="font-display text-4xl sm:text-5xl">
              Questions, answered
            </h2>
            <FaqList items={generalFaqs.slice(0, 5)} className="mt-8" />
          </section>
        </div>

        <div className="hidden lg:block">
          <BookingCard tour={tour} />
        </div>
      </div>

      <section aria-labelledby="related" className="border-t border-line bg-surface/40 py-20 sm:py-28">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="You may also like" title={<span id="related">Related journeys</span>} className="mb-12" />
          </Reveal>
          <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {related.map((t) => (
              <StaggerItem key={t.slug}>
                <TourCard tour={t} />
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-10 text-center">
            <Link href="/tours/" className="text-gold underline underline-offset-4">
              Browse all tours
            </Link>
          </p>
        </div>
      </section>

      <StickyBookingBar tour={tour} />
    </>
  );
}
