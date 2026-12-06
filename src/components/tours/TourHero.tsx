"use client";

import Link from "@/components/common/Link";
import { motion, useReducedMotion } from "motion/react";
import { ChevronRight, Clock, MapPin } from "lucide-react";
import type { Tour } from "@/data/types";
import { EASE_OUT } from "@/components/common/Reveal";
import { SafeImage } from "@/components/common/SafeImage";
import { Badge, Rating } from "@/components/common/primitives";

export function TourHero({ tour }: { tour: Tour }) {
  const reduce = useReducedMotion();

  const rise = (d: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: reduce ? 0 : d, ease: EASE_OUT },
  });

  return (
    <section data-theme="dark" aria-labelledby="tour-title" className="vt-hero relative isolate flex min-h-[88svh] items-end overflow-hidden bg-[#0b0d12] text-white">
      <div className="parallax-hero absolute inset-x-0 -top-[6%] bottom-[-6%] -z-20 will-change-transform">
        <div className="absolute inset-0 animate-settle">
          <SafeImage name={tour.image} priority sizes="100vw" alt="" />
        </div>
      </div>
      {/* Light in the middle so the photograph carries the page; darkness only where the type and nav sit. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(11,13,18,0.72)_0%,rgba(11,13,18,0)_30%,rgba(11,13,18,0.15)_55%,rgba(11,13,18,0.82)_88%,var(--bg)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_40%,transparent_45%,rgba(11,13,18,0.45)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />

      <div className="container-x pb-14 pt-40 sm:pb-20">
        <motion.nav {...rise(0.1)} aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-white/75">
            <li>
              <Link href="/" className="inline-flex min-h-11 min-w-11 items-center hover:text-white">
                Home
              </Link>
            </li>
            <ChevronRight aria-hidden className="size-3.5" />
            <li>
              <Link href="/tours/" className="inline-flex min-h-11 min-w-11 items-center hover:text-white">
                Tours
              </Link>
            </li>
            <ChevronRight aria-hidden className="size-3.5" />
            <li aria-current="page" className="text-white">
              {tour.title}
            </li>
          </ol>
        </motion.nav>

        <motion.div {...rise(0.2)} className="mb-5 flex flex-wrap gap-2">
          {tour.tags.map((t) => (
            <Badge key={t} className="border-white/25 bg-black/35 text-white">
              {t}
            </Badge>
          ))}
        </motion.div>
        <h1 id="tour-title" className="font-display max-w-5xl text-h1 text-balance [text-shadow:0_2px_30px_rgba(0,0,0,0.45)] sm:text-display">
          {tour.title}
        </h1>
        <motion.div {...rise(0.45)} className="mt-7 inline-flex max-w-full flex-wrap items-center gap-x-8 gap-y-3 rounded-2xl border border-white/15 bg-black/30 px-5 py-3 text-white/90 backdrop-blur-md">
          <span className="inline-flex items-center gap-2">
            <MapPin aria-hidden className="size-5 text-gold" /> {tour.route}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock aria-hidden className="size-5 text-gold" /> {tour.durationLabel}
          </span>
          {tour.rating !== undefined && <Rating value={tour.rating} reviews={tour.reviews} className="text-white [&_span:last-child]:text-white/70" />}
          <a href={`/contact/?tour=${tour.slug}`} className="text-gold underline-offset-4 hover:underline">Request a quote</a>
        </motion.div>
      </div>
    </section>
  );
}
