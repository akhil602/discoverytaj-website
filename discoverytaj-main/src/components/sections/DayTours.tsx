"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { dayTours } from "@/data/tours";
import { TourCard } from "@/components/tours/TourCard";
import { ButtonLink } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { Section, SectionHeading } from "@/components/common/primitives";
import { cn } from "@/lib/cn";

export function DayTours() {
  const scroller = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const start = el.scrollLeft < 8;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    // Functional update returns the same object when nothing changed, so scrolling does not re-render.
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector("li")?.clientWidth ?? 320;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card + 24), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <Section>
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading eyebrow="Day tours" title={<>Discover More in a <span className="italic text-gold">Day</span></>} lead="Short on time? Seven well-paced days out from Agra, Delhi and Jaipur." />
          </Reveal>
          <Reveal delay={0.1} className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={edge.start}
              aria-label="Previous day tours"
              className="grid size-12 place-items-center rounded-full border border-line-strong transition-colors hover:border-gold disabled:opacity-30"
            >
              <ArrowLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={edge.end}
              aria-label="Next day tours"
              className="grid size-12 place-items-center rounded-full border border-line-strong transition-colors hover:border-gold disabled:opacity-30"
            >
              <ArrowRight aria-hidden className="size-5" />
            </button>
            <ButtonLink href="/day-tours/" variant="secondary" className="ml-2 hidden sm:inline-flex">
              All day tours
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      <ul
        ref={scroller}
        onScroll={measure}
        tabIndex={0}
        aria-label="Day tours, scrollable"
        className={cn(
          "no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto overscroll-x-contain scroll-smooth px-[max(1rem,calc((100vw-1280px)/2+2rem))] pb-8 pt-2",
          "[scroll-padding-inline:max(1rem,calc((100vw-1280px)/2+2rem))]",
        )}
      >
        {dayTours.map((t) => (
          <li key={t.slug} className="w-[80vw] max-w-[360px] shrink-0 snap-start sm:w-[340px]">
            <TourCard tour={t} variant="compact" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
