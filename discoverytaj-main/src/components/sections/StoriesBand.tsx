import { ExternalLink, Star } from "lucide-react";
import { TripAdvisorMark } from "@/components/common/TripAdvisorLogo";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { SafeImage } from "@/components/common/SafeImage";
import { site } from "@/config/site";
import { tripadvisorReviews } from "@/data/testimonials";

/** Band directly under the hero: three guest reviews from Tripadvisor, each linking to the full review there. */
export function StoriesBand() {
  return (
    <section aria-labelledby="stories-title" className="relative border-b border-line bg-bg">
      <div className="container-x py-14 sm:py-20">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-gold">
              <TripAdvisorMark className="size-5" /> Reviewed on Tripadvisor
            </p>
            <h2 id="stories-title" className="mt-4 font-display text-h2 text-balance">
              Real Stories. <span className="italic text-gold">Unforgettable</span> Journeys.
            </h2>
          </div>

          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {tripadvisorReviews.map((r) => (
              <li key={r.href} className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-e2 transition-[transform,box-shadow] duration-300 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-0.5 hover:shadow-e3">
                <div className="relative aspect-[16/10]">
                  <SafeImage name={r.image} alt="" sizes="(min-width: 768px) 30vw, 90vw" />
                  <p className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs text-white backdrop-blur-sm">{r.tour}</p>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="flex gap-0.5 text-gold" role="img" aria-label={`${r.rating} out of 5`}>
                    {Array.from({ length: r.rating }, (_, i) => (
                      <Star key={i} aria-hidden className="size-4 fill-current" />
                    ))}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-tight">{r.title}</h3>
                  <blockquote className="mt-3 flex-1 text-muted">{r.quoted ? <>&ldquo;{r.excerpt}&rdquo;</> : r.excerpt}</blockquote>
                  <p className="mt-5 text-sm">
                    <span className="font-medium">{r.name}</span>
                    <span className="text-muted">
                      {r.from ? `, ${r.from}` : ""} · {r.written}
                    </span>
                  </p>
                  <a
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-gold underline-offset-4 hover:underline"
                  >
                    Read review <ExternalLink aria-hidden className="size-4" />
                    <span className="sr-only"> by {r.name} on Tripadvisor (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex justify-center">
            <ButtonLink href={site.tripadvisor} target="_blank" rel="noopener noreferrer" size="lg" variant="secondary" className="max-w-full whitespace-normal text-center">
              <TripAdvisorMark className="size-6" /> Read all reviews on Tripadvisor <ExternalLink aria-hidden className="size-4" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}