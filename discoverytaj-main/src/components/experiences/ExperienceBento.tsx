import Link from "@/components/common/Link";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experiences";
import { liveHeritageHotels } from "@/data/heritageHotels";
import { SafeImage } from "@/components/common/SafeImage";
import { Stagger, StaggerItem } from "@/components/common/Reveal";

export function ExperienceBento() {
  return (
    <Stagger className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {experiences.map((e) => (
        <StaggerItem key={e.id} className="h-full">
          <Link
            href={`/tours/?interest=${e.interest}`}
            className="group relative flex h-full min-h-[26rem] overflow-hidden rounded-lg border border-line bg-surface shadow-e1 transition-[transform,box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1 hover:border-gold/50 hover:shadow-e2"
          >
            <SafeImage name={e.image} alt="" sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw" className="transition-transform duration-[1100ms] [transition-timing-function:var(--ease-out-expo)] group-hover:scale-[1.06]" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/5" />
            <div className="relative mt-auto w-full p-6 text-white">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold">{e.title}</p>
              <h3 className="mt-2 font-display text-3xl leading-tight">{e.headline}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">{e.blurb}</p>
              {e.id === "royal" && liveHeritageHotels.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Featured heritage hotels">
                  {liveHeritageHotels.map((h) => (
                    <li key={h.id} className="rounded-full border border-gold/50 bg-black/30 px-3 py-1 text-xs text-gold">{h.name}</li>
                  ))}
                </ul>
              )}
              <span aria-hidden className="mt-5 inline-flex size-10 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-colors duration-300 group-hover:bg-gold group-hover:text-gold-fg">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
