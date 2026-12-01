"use client";

import Link from "@/components/common/Link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import type { Tour } from "@/data/types";
import { cn } from "@/lib/cn";
import { hasPrice, money } from "@/lib/format";
import { useCurrency } from "@/lib/currencyStore";
import { SafeImage } from "@/components/common/SafeImage";
import { DiagonalCollage } from "@/components/common/DiagonalCollage";
import { Badge, Rating } from "@/components/common/primitives";

interface Props {
  tour: Tour;
  variant?: "default" | "compact";
  priority?: boolean;
  className?: string;
}

/** Server-renderable card. All hover motion is CSS (transform/opacity only). */
export function TourCard({ tour, variant = "default", priority, className }: Props) {
  useCurrency();
  const compact = variant === "compact";
  return (
    <article
      className={cn(
        "group/card relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-e1 transition-[transform,box-shadow,border-color] duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1.5 hover:border-gold/50 hover:shadow-e2 focus-within:-translate-y-1.5 focus-within:border-gold/50",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden", compact ? "aspect-[4/3]" : "aspect-[4/3.1]")}>
        {tour.collage ? (
          <DiagonalCollage
            photos={tour.collage.map((name, i) => ({ name, alt: "", focal: i === 1 ? "50% 40%" : "50% 50%" }))}
            slant={18}
            gap={1.2}
            priority={priority}
            sizes={compact ? "(min-width: 1024px) 24vw, 80vw" : "(min-width: 1280px) 26vw, (min-width: 768px) 45vw, 100vw"}
            className="h-full w-full"
          />
        ) : (
          <SafeImage
            name={tour.image}
            alt=""
            priority={priority}
            sizes={compact ? "(min-width: 1024px) 24vw, 80vw" : "(min-width: 1280px) 26vw, (min-width: 768px) 45vw, 100vw"}
            className="transition-transform duration-[900ms] [transition-timing-function:var(--ease-out-expo)] group-hover/card:scale-[1.07]"
          />
        )}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge className="border-white/20 bg-black/40 text-white">
            <Clock aria-hidden className="size-3.5" /> {tour.durationLabel}
          </Badge>
        </div>
        <span
          aria-hidden
          className="absolute right-4 top-4 grid size-10 translate-y-1 place-items-center rounded-full bg-gold text-gold-fg opacity-0 transition-[opacity,transform] duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100 group-focus-within/card:translate-y-0 group-focus-within/card:opacity-100"
        >
          <ArrowUpRight className="size-5" />
        </span>
        <p className="absolute bottom-4 left-4 right-4 flex items-center gap-1.5 text-sm text-white/90">
          <MapPin aria-hidden className="size-4 shrink-0 text-gold" />
          <span className="truncate">{tour.route}</span>
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {tour.rating !== undefined && (
          <div className="mb-3 flex items-center justify-between gap-3">
            <Rating value={tour.rating} reviews={tour.reviews} />
          </div>
        )}
        <h3 className="font-display text-[1.7rem] leading-[1.08]">
          <Link href={`/tours/${tour.slug}/`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-[-3px]">
            {tour.title}
          </Link>
        </h3>
        {!compact && <p className="mt-3 line-clamp-2 text-[0.95rem] text-muted">{tour.summary}</p>}

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tour categories">
          {tour.tags.slice(0, compact ? 2 : 3).map((t) => (
            <li key={t}>
              <Badge>{t}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          {hasPrice(tour) ? (
            <p>
              <span className="block text-xs uppercase tracking-[0.14em] text-muted">From</span>
              <span className="tabular font-display text-3xl leading-none">{money(tour.priceFrom)}</span>
              <span className="ml-1 text-sm text-muted">/ person</span>
            </p>
          ) : (
            <p>
              <span className="block text-xs uppercase tracking-[0.14em] text-muted">Pricing</span>
              <span className="whitespace-nowrap font-display text-[1.6rem] leading-none">Get a quote</span>
            </p>
          )}
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-gold">
            View Tour
            <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
