import Link from "@/components/common/Link";
import { ArrowRight, MapPin } from "lucide-react";
import { destinationById } from "@/data/destinations";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { SafeImage } from "@/components/common/SafeImage";
import { Section, SectionHeading } from "@/components/common/primitives";

const route = [
  { id: "delhi" as const, leg: null },
  { id: "agra" as const, leg: "≈ 3.5 h drive" },
  { id: "jaipur" as const, leg: "≈ 5 h drive" },
];

/**
 * The route line and travelling marker are driven by CSS scroll timelines (`.vt-gt` in globals.css):
 * no scroll listeners, springs or React state. Without scroll-driven animation support the route simply shows complete.
 */
export function GoldenTriangle({ standalone = false }: { standalone?: boolean }) {
  return (
    <Section tone={standalone ? "base" : "raised"} className="overflow-hidden">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            as={standalone ? "h1" : "h2"}
            align="center"
            eyebrow="The Golden Triangle"
            title={<>India&apos;s Most <span className="italic text-gold">Iconic</span> Journey</>}
            lead="Delhi → Agra → Jaipur: three cities, one unforgettable arc through Mughal and Rajput India."
          />
        </Reveal>

        <div className="vt-gt relative mt-16 lg:mt-24">
          {/* Desktop route: horizontal line, drawn by scroll, with a travelling marker */}
          <div className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-0 hidden h-8 lg:block" aria-hidden>
            <div className="absolute left-0 right-0 top-1/2 h-px bg-line-strong" />
            <div className="draw-x absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-gradient-to-r from-gold via-rose to-indigo" />
            {/* zero-height lane as wide as the route; translating it by 100% of its own width carries the marker end to end */}
            <div className="travel-x absolute left-0 top-1/2 h-0 w-full will-change-transform">
              <span className="absolute left-0 top-0 -ml-2.5 -mt-2.5 block size-5 rounded-full bg-gold shadow-[0_0_0_6px_color-mix(in_oklab,var(--gold)_25%,transparent)]" />
            </div>
            <span className="absolute left-1/4 top-[-1.6rem] -translate-x-1/2 text-xs text-muted">{route[1].leg}</span>
            <span className="absolute left-3/4 top-[-1.6rem] -translate-x-1/2 text-xs text-muted">{route[2].leg}</span>
          </div>

          {/* Mobile route: vertical line */}
          <div className="pointer-events-none absolute bottom-0 left-4 top-0 w-px bg-line-strong lg:hidden" aria-hidden>
            <div className="draw-y h-full w-0.5 -translate-x-1/4 bg-gradient-to-b from-gold via-rose to-indigo" />
          </div>

          <ol className="grid gap-10 pl-12 lg:grid-cols-3 lg:gap-8 lg:pl-0 lg:pt-12">
            {route.map((r, i) => {
              const d = destinationById[r.id];
              return (
                <li key={r.id} className="reveal relative">
                  <span aria-hidden className="absolute -left-[2.35rem] top-6 grid size-5 place-items-center rounded-full border-2 border-gold bg-bg lg:hidden">
                    <span className="size-1.5 rounded-full bg-gold" />
                  </span>
                  <span aria-hidden className="absolute left-1/2 top-[-3rem] hidden size-5 -translate-x-1/2 place-items-center rounded-full border-2 border-gold bg-bg lg:grid">
                    <span className="size-1.5 rounded-full bg-gold" />
                  </span>

                  <article className="group relative overflow-hidden rounded-xl border border-line bg-surface shadow-e1 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-e2">
                    <div className="relative aspect-[4/4.4] overflow-hidden">
                      <SafeImage name={d.image} alt={`${d.name}: ${d.blurb}`} sizes="(min-width: 1024px) 30vw, 90vw" className="transition-transform duration-[1200ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.06]" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                        <p className="mb-2 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gold">
                          <MapPin aria-hidden className="size-3.5" /> Stop {i + 1}
                        </p>
                        <h3 className="font-display text-5xl">{d.name}</h3>
                        <p className="mt-2 max-w-[28ch] text-white/85">{d.blurb}</p>
                        <p className="mt-4 inline-flex items-center rounded-full border border-white/25 bg-black/30 px-3 py-1 text-xs">{d.experiences} experiences</p>
                        <ul className="mt-4 max-h-0 overflow-hidden text-sm text-white/80 opacity-0 transition-[max-height,opacity] duration-500 group-hover:max-h-24 group-hover:opacity-100 group-focus-within:max-h-24 group-focus-within:opacity-100 max-lg:max-h-24 max-lg:opacity-100">
                          {d.attractions.slice(0, 4).map((a) => (
                            <li key={a} className="flex items-center gap-2 py-0.5">
                              <span aria-hidden className="size-1 rounded-full bg-gold" /> {a}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <Link href={`/tours/?destination=${d.id}`} className="absolute inset-0" aria-label={`Browse ${d.name} tours`} />
                  </article>
                  {r.leg && (
                    <p className="mt-3 text-center text-xs text-muted lg:hidden">
                      {r.leg} from {destinationById[route[i - 1].id].name}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-14 flex justify-center">
          <ButtonLink href={standalone ? "/tours/?category=golden-triangle" : "/golden-triangle/"} size="lg">
            {standalone ? "See Golden Triangle tours" : "Explore Golden Triangle"} <ArrowRight aria-hidden className="size-5" />
          </ButtonLink>
        </Reveal>
      </div>
    </Section>
  );
}
