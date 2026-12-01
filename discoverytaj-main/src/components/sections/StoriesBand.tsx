import { ArrowRight, ExternalLink, Quote } from "lucide-react";
import { TripAdvisorMark } from "@/components/common/TripAdvisorLogo";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { site } from "@/config/site";
import { guestQuotes } from "@/data/testimonials";

/**
 * Slim band directly under the hero: a heading, one quote and the two ways to read more.
 * The quote is a real guest's when `guestQuotes` has one; otherwise it is plainly the team's own statement.
 */
export function StoriesBand() {
  const guest = guestQuotes[0];
  const quote = guest?.quote ?? "Every journey is private, planned around you, and led by people who grew up on these roads.";
  const by = guest ? `${guest.name}, ${guest.country}` : "The Discovery Taj team, Agra";

  return (
    <section aria-labelledby="stories-title" className="relative border-b border-line bg-bg">
      <div className="container-x py-14 sm:py-20">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-gold">
              <TripAdvisorMark className="size-5" /> Real stories
            </p>
            <h2 id="stories-title" className="mt-4 font-display text-h2 text-balance">
              Real Stories. <span className="italic text-gold">Unforgettable</span> Journeys.
            </h2>

            <figure className="mt-10">
              <Quote aria-hidden className="mx-auto size-8 rotate-180 text-gold/60" />
              <blockquote className="mt-4 font-display text-2xl leading-snug text-balance sm:text-3xl">{quote}</blockquote>
              <figcaption className="mt-4 text-sm text-muted">{by}</figcaption>
            </figure>

            <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={site.tripadvisor} target="_blank" rel="noopener noreferrer" size="lg">
                <TripAdvisorMark className="size-6" /> Read all reviews on Tripadvisor <ExternalLink aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href="/journal/" size="lg" variant="secondary">
                Read all stories <ArrowRight aria-hidden className="size-5" />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
