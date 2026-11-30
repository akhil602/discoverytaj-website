import { Bed, MapPin, Route, Utensils } from "lucide-react";
import type { ItineraryStop } from "@/data/types";
import { Badge } from "@/components/common/primitives";

/**
 * Server-rendered. The progress line is a CSS scroll timeline (`.vt-tl`, `.draw-y-tl`) and each stop
 * reveals with the shared CSS `.reveal`, so this component ships no JavaScript and does no work per scroll frame.
 */
export function ItineraryTimeline({ items, heading = "Itinerary" }: { items: ItineraryStop[]; heading?: string }) {
  return (
    <div>
      <h2 className="font-display text-4xl sm:text-5xl">{heading}</h2>
      <ol className="vt-tl relative mt-10 space-y-10 pl-10 sm:pl-14">
        <span aria-hidden className="absolute bottom-2 left-[15px] top-2 w-px bg-line-strong sm:left-[19px]" />
        <span
          aria-hidden
          className="draw-y-tl absolute bottom-2 left-[14px] top-2 w-0.5 bg-gradient-to-b from-gold via-rose to-indigo will-change-transform sm:left-[18px]"
        />
        {items.map((it, i) => (
          <li key={it.title + i} className="reveal relative">
            <span aria-hidden className="absolute -left-10 top-0 grid size-8 place-items-center rounded-full border-2 border-gold bg-bg text-[0.65rem] font-semibold text-gold sm:-left-14 sm:size-10 sm:text-xs">
              {i + 1}
            </span>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">{it.label}</p>
            <h3 className="mt-1 font-display text-3xl sm:text-4xl">{it.title}</h3>
            <p className="mt-3 max-w-[62ch] text-muted">{it.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stops">
              {it.stops.map((s) => (
                <li key={s}>
                  <Badge className="gap-1.5">
                    <MapPin aria-hidden className="size-3 text-gold" /> {s}
                  </Badge>
                </li>
              ))}
            </ul>
            {(it.distance || it.meals || it.stay) && (
              <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
                {it.distance && (
                  <span className="inline-flex items-center gap-1.5">
                    <Route aria-hidden className="size-4" /> {it.distance}
                  </span>
                )}
                {it.meals && (
                  <span className="inline-flex items-center gap-1.5">
                    <Utensils aria-hidden className="size-4" /> {it.meals}
                  </span>
                )}
                {it.stay && (
                  <span className="inline-flex items-center gap-1.5">
                    <Bed aria-hidden className="size-4" /> Stay in {it.stay}
                  </span>
                )}
              </p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
