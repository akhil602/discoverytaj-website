"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/common/Button";

interface Chapter {
  place: string;
  title: string;
  text: string;
  /** Hariom Sharma's own line. */
  quote: string;
}

/** Facts come from the published About copy; the words around them are written in Hariom Sharma's voice. */
const CHAPTERS: Chapter[] = [
  {
    place: "Tour executive",
    title: "He learned India one city at a time",
    text: "Before there was a company, there was the road. As a tour executive, Hariom Sharma walked India city by city until the whole country became a map he carried in his head.",
    quote: "I never wanted to be a guide who recites. I wanted to be the one who knows.",
  },
  {
    place: "Many guests",
    title: "Every guest asked for something different",
    text: "His guests came from many countries and no two wanted the same trip. The answer was always the same: nobody wanted a checklist. They wanted a journey that felt personal, and a story to carry home.",
    quote: "Nobody wanted a checklist. They wanted a story.",
  },
  {
    place: "Friends' advice",
    title: "The idea his friends would not drop",
    text: "Friends and colleagues kept saying it: take what you know and build a company of your own. He heard it often enough to stop smiling politely and start listening.",
    quote: "At some point the road stops being a job and starts being a calling.",
  },
  {
    place: "Discovery Taj",
    title: "Discovery Taj opens its doors in Agra",
    text: "With his business partner, Hariom Sharma built Discovery Taj around one promise: every service a traveller needs under one roof. Car rental, hotels, guides, escorts and ground handling, so a tour is full of memories and free of loose ends.",
    quote: "A tour should be full of memories and free of loose ends.",
  },
  {
    place: "Guests return",
    title: "The road keeps bringing guests back",
    text: "Today Hariom Sharma has repeat guests from all over the world, and for him that is the only review that counts. The head office is in Agra, with associate offices in Khajuraho, Varanasi and Rajasthan.",
    quote: "Seeing the same faces again is the best review I know.",
  },
];

const N = CHAPTERS.length;
const EASE = [0.22, 1, 0.36, 1] as const;
const ROAD = "M50 24C50 100 310 70 310 150C310 230 50 200 50 290C50 380 310 350 310 430C310 510 50 480 50 570C50 650 250 640 310 696";
/** The road shows LEAD + SPAN * progress of its length, so milestone i sits exactly at i / (N - 1). */
const LEAD = 0.03;
const SPAN = 0.94;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The story is told along a winding road. As you scroll, the road draws itself forward with Hariom Sharma walking its tip, and each
 * chapter lands on a milestone. On a phone the road is a vertical line down the left edge. Only transform and stroke-dashoffset
 * change while scrolling, written straight to the elements from one rAF-throttled handler, so React renders only on a new chapter.
 */
export function HarryStory() {
  const reduce = !!useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const chapters = useRef<Array<HTMLElement | null>>([]);
  const ghost = useRef<SVGPathElement>(null);
  const road = useRef<SVGPathElement>(null);
  const walker = useRef<SVGGElement>(null);
  const vline = useRef<HTMLElement | null>(null);
  const [marks, setMarks] = useState<Array<{ x: number; y: number }>>([]);
  const [active, setActive] = useState(0);

  // measure the road once: where each milestone sits
  useLayoutEffect(() => {
    const p = ghost.current;
    if (!p) return;
    const L = p.getTotalLength();
    setMarks(Array.from({ length: N }, (_, i) => { const q = p.getPointAtLength(L * (LEAD + (SPAN * i) / (N - 1))); return { x: q.x, y: q.y }; }));
  }, []);

  useEffect(() => {
    const p = ghost.current;
    if (!p || !marks.length) return;
    const L = p.getTotalLength();
    let centers: number[] = [];
    let top = 0;
    let height = 1;
    let raf = 0;

    const place = (F: number, line: number) => {
      if (road.current) road.current.style.strokeDashoffset = String(1000 * (1 - F));
      const q = p.getPointAtLength(L * F);
      walker.current?.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);
      if (vline.current) vline.current.style.transform = `scaleY(${Math.max(0, Math.min(1, (line - top) / height)).toFixed(4)})`;
    };

    if (reduce) {
      place(1, Number.MAX_SAFE_INTEGER);
      if (typeof IntersectionObserver === "undefined") return;
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          const i = chapters.current.indexOf(e.target as HTMLElement);
          if (e.isIntersecting && i >= 0) setActive(i);
        }
      }, { rootMargin: "-45% 0px -45% 0px" });
      chapters.current.forEach((c) => c && io.observe(c));
      return () => io.disconnect();
    }

    const measure = () => {
      centers = chapters.current.map((c) => (c ? c.getBoundingClientRect().top + window.scrollY + c.offsetHeight / 2 : 0));
      const b = box.current;
      if (b) {
        top = b.getBoundingClientRect().top + window.scrollY;
        height = b.offsetHeight || 1;
      }
    };
    const frame = () => {
      raf = 0;
      const line = window.scrollY + window.innerHeight * 0.5;
      let t = 0;
      if (line >= centers[N - 1]) t = N - 1;
      else if (line > centers[0]) {
        let i = 0;
        while (i < N - 2 && line > centers[i + 1]) i++;
        t = i + (line - centers[i]) / (centers[i + 1] - centers[i]);
      }
      place(LEAD + SPAN * (t / (N - 1)), line);
      setActive(Math.min(N - 1, Math.max(0, Math.round(t))));
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const remeasure = () => { measure(); wake(); };

    measure();
    frame();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(remeasure);
    if (box.current) ro?.observe(box.current);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", remeasure);
    void document.fonts?.ready.then(remeasure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", remeasure);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [marks, reduce]);

  return (
    <section aria-labelledby="story-title" className="py-16 sm:py-24">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">The founder&apos;s story</p>
          <h2 id="story-title" className="mt-4 font-display text-h2">
            The road that built <span className="italic text-gold">Discovery Taj</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[56ch] text-lg text-muted">Walk it with Hariom Sharma. Scroll, and the road unrolls ahead of him, one milestone at a time.</p>
        </div>

        <div ref={box} className="mx-auto mt-12 max-w-[72rem]">
          <p aria-live="polite" className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-gold lg:hidden">
            Mile {pad(active + 1)} / {pad(N)}
          </p>
          <div className="grid gap-x-12 lg:grid-cols-12">
            <aside aria-hidden className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-24 h-[calc(100svh-8rem)] max-h-[46rem]">
                <p className="mb-2 text-xs font-medium uppercase tracking-[0.24em] text-gold">
                  Mile {pad(active + 1)} / {pad(N)}
                </p>
                <svg viewBox="0 0 360 720" className="mx-auto h-[calc(100%-1.75rem)] w-full" focusable="false">
                  <defs>
                    <pattern id="story-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M40 0H0V40" fill="none" stroke="var(--border)" strokeWidth="1" />
                    </pattern>
                    <clipPath id="story-face"><circle r="19" /></clipPath>
                  </defs>
                  <rect width="360" height="720" fill="url(#story-grid)" />
                  <path ref={ghost} d={ROAD} pathLength={1000} fill="none" stroke="var(--border-strong)" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
                  <path ref={road} d={ROAD} pathLength={1000} fill="none" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" style={{ strokeDasharray: 1000, strokeDashoffset: 1000 * (1 - LEAD) }} />

                  {marks.map((m, i) => {
                    const right = m.x < 180;
                    const lx = right ? 40 : -40;
                    return (
                      <g key={i} transform={`translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`}>
                        <circle r="9" fill={i <= active ? "var(--gold)" : "var(--bg)"} stroke="var(--gold)" strokeWidth="2.5" style={{ transition: "fill 300ms" }} />
                        <text textAnchor={right ? "start" : "end"} className="font-sans" style={{ paintOrder: "stroke", stroke: "var(--bg)", strokeWidth: 5, strokeLinejoin: "round" }}>
                          <tspan x={lx} y="-3" fontSize="12" fontWeight="600" letterSpacing="2" fill="var(--gold)">{`MILE ${pad(i + 1)}`}</tspan>
                          <tspan x={lx} y="16" fontSize="18" fill={i === active ? "var(--fg)" : "var(--fg-muted)"}>{CHAPTERS[i].place}</tspan>
                        </text>
                      </g>
                    );
                  })}

                  {/* Hariom Sharma, at the tip of the road */}
                  <g ref={walker} transform={marks[0] ? `translate(${marks[0].x} ${marks[0].y})` : undefined}>
                    <circle r="28" fill="var(--gold)" opacity="0.2" />
                    <circle r="22" fill="var(--bg)" stroke="var(--gold)" strokeWidth="2.5" />
                    <image href="/images/harry-w640.webp" x="-19" y="-19" width="38" height="38" preserveAspectRatio="xMidYMin slice" clipPath="url(#story-face)" />
                  </g>
                </svg>
              </div>
            </aside>

            <div className="relative pl-8 lg:col-span-7 lg:pl-0">
              <i aria-hidden className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-line lg:hidden" />
              <i ref={(el) => { vline.current = el; }} aria-hidden className="absolute bottom-0 left-[7px] top-0 w-0.5 origin-top bg-gold lg:hidden" style={{ transform: "scaleY(0)" }} />

              {CHAPTERS.map((c, i) => (
                <section
                  key={c.place}
                  ref={(el) => { chapters.current[i] = el; }}
                  aria-labelledby={`story-chapter-${i}`}
                  className="relative flex min-h-[72svh] flex-col justify-center py-10 lg:min-h-[85vh]"
                >
                  <span aria-hidden className={cn("absolute -left-[2.05rem] top-1/2 size-4 -translate-y-1/2 rounded-full border-2 border-gold transition-colors duration-300 lg:hidden", i <= active ? "bg-gold" : "bg-bg")} />
                  <motion.div
                    {...(reduce ? {} : { initial: { opacity: 0, y: 36 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.8, ease: EASE } })}
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
                      Mile {pad(i + 1)} &middot; {c.place}
                    </p>
                    <h3 id={`story-chapter-${i}`} className="mt-4 font-display text-[2.25rem] leading-[1.05] sm:text-5xl lg:text-6xl">
                      {c.title}
                    </h3>
                    <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted sm:text-xl">{c.text}</p>
                    <p className="mt-7 max-w-[40ch] border-l-2 border-gold pl-5 font-display text-2xl italic leading-snug sm:text-3xl">
                      &ldquo;{c.quote}&rdquo;
                      <span className="mt-2 block text-sm not-italic tracking-[0.2em] text-gold">&mdash; HARIOM SHARMA</span>
                    </p>
                    {i === N - 1 && (
                      <div className="mt-9 flex flex-wrap gap-3">
                        <ButtonLink href="/contact/" size="lg">Plan your journey</ButtonLink>
                        <ButtonLink href="/tours/" size="lg" variant="secondary">Browse tours</ButtonLink>
                      </div>
                    )}
                  </motion.div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
