"use client";

import Link from "@/components/common/Link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { SectionHeading } from "@/components/common/primitives";

interface Stop {
  id: string;
  name: string;
  /** Optional two-line label for long names. */
  lines?: [string, string];
  x: number;
  y: number;
  /** Which side of the node the label sits on. */
  side: "l" | "r";
  headline: string;
  story: string;
  cta: { label: string; href: string };
}

/** Route order is the journey order. Positions are schematic, not to scale. */
const stops: Stop[] = [
  { id: "delhi", name: "Delhi", x: 400, y: 60, side: "r", headline: "Imperial Delhi after dark", story: "Lutyens' boulevards, floodlit monuments and midnight stories, with the capital cool and uncrowded under starlight.", cta: { label: "Delhi Night View Tour", href: "/tours/delhi-night-view-tour/" } },
  { id: "agra", name: "Agra", x: 560, y: 170, side: "r", headline: "Dawn access to the Taj", story: "Stand at the gates before the world wakes and watch the marble blush from pearl-grey to molten gold, then wander Old Agra's lanes with a storyteller.", cta: { label: "Sunrise Taj Mahal Tour", href: "/tours/sunrise-taj-mahal-tour-from-delhi/" } },
  { id: "mathura", name: "Mathura / Vrindavan", lines: ["Mathura &", "Vrindavan"], x: 450, y: 255, side: "r", headline: "Krishna's living homeland", story: "Temple lanes alive with chant and bells, flower-strewn rituals, and oil lamps drifting across the Yamuna at dusk.", cta: { label: "Mathura & Vrindavan", href: "/destinations/mathura-vrindavan/" } },
  { id: "jaipur", name: "Jaipur", x: 320, y: 330, side: "r", headline: "The Pink City, up close", story: "Hilltop citadels, hand-cut gemstone and block-print workshops, and Hawa Mahal glowing in amber light at night.", cta: { label: "Jaipur Night View Tour", href: "/tours/jaipur-night-view-tour/" } },
  { id: "mandawa", name: "Mandawa", x: 170, y: 190, side: "l", headline: "Frescoed havelis of Shekhawati", story: "Step off the classic trail into 18th-century merchant havelis covered in hand-painted frescoes: an open-air gallery in the desert.", cta: { label: "Golden Triangle & Mandawa Trail", href: "/tours/golden-triangle-with-mandawa/" } },
  { id: "jodhpur", name: "Jodhpur", x: 110, y: 390, side: "l", headline: "Beneath Mehrangarh Fort", story: "A night under the mighty citadel, in the indigo-washed old city.", cta: { label: "Udaipur, Jawai & Jodhpur Expedition", href: "/tours/udaipur-jawai-jodhpur-6-days/" } },
  { id: "jawai", name: "Jawai", x: 250, y: 480, side: "l", headline: "Wild leopard tracking", story: "Boulder-strewn granite hills, open-jeep leopard tracking at its best, and encounters with Rabari shepherds.", cta: { label: "Udaipur, Jawai & Jodhpur Expedition", href: "/tours/udaipur-jawai-jodhpur-6-days/" } },
  { id: "udaipur", name: "Udaipur", x: 360, y: 540, side: "r", headline: "Lakeside palaces", story: "Marble palaces and shimmering Lake Pichola for two romantic nights.", cta: { label: "Udaipur, Jawai & Jodhpur Expedition", href: "/tours/udaipur-jawai-jodhpur-6-days/" } },
];

/** Gentle curve between consecutive stops. */
function segment(a: Stop, b: Stop) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const k = 0.12;
  return `M${a.x} ${a.y} Q${mx - (dy / len) * len * k} ${my + (dx / len) * len * k} ${b.x} ${b.y}`;
}

export function RouteMap() {
  const [active, setActive] = useState(1);
  const reduce = useReducedMotion();
  const nodes = useRef<(SVGGElement | null)[]>([]);
  const s = stops[active];

  const go = (i: number, focus = false) => {
    const n = (i + stops.length) % stops.length;
    setActive(n);
    if (focus) nodes.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(i + 1, true); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(i - 1, true); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setActive(i); }
  };

  return (
    <section className="relative bg-surface/50 py-20 sm:py-28" aria-labelledby="route-title">
      <div className="container-x">
        <SectionHeading eyebrow="The living journey" title={<span id="route-title">One route, <span className="italic text-gold">eight</span> worlds</span>} lead="Hover, tap or use the arrow keys on any stop to see what Discovery Taj unlocks there." />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <svg viewBox="0 0 640 560" className="mx-auto h-auto w-full max-w-[40rem] select-none" role="group" aria-label="Journey route map: Delhi, Agra, Mathura and Vrindavan, Jaipur, Mandawa, Jodhpur, Jawai, Udaipur">
            {stops.slice(1).map((b, i) => (
              <g key={b.id}>
                <path d={segment(stops[i], b)} fill="none" stroke="var(--fg-muted)" strokeOpacity="0.7" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
                <path d={segment(stops[i], b)} fill="none" stroke="var(--gold)" strokeWidth="3.5" strokeLinecap="round" style={{ opacity: i < active ? 1 : 0, transition: reduce ? undefined : "opacity 500ms" }} />
              </g>
            ))}

            {/* travelling marker */}
            <g style={{ transform: `translate(${s.x}px, ${s.y}px)`, transition: reduce ? undefined : "transform 650ms cubic-bezier(0.22,1,0.36,1)" }} aria-hidden>
              <circle r="22" fill="var(--gold)" opacity="0.18" />
            </g>

            {stops.map((p, i) => {
              const on = i === active;
              return (
                <g
                  key={p.id}
                  ref={(el) => { nodes.current[i] = el; }}
                  role="button"
                  tabIndex={on ? 0 : -1}
                  aria-pressed={on}
                  aria-label={`${i + 1}. ${p.name}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-[var(--fg)]"
                >
                  <circle cx={p.x} cy={p.y} r="26" fill="transparent" stroke="transparent" strokeWidth="2" />
                  <circle cx={p.x} cy={p.y} r={on ? 11 : 8} fill={on ? "var(--gold)" : "var(--bg)"} stroke="var(--gold)" strokeWidth="2.5" style={{ transition: reduce ? undefined : "r 300ms" }} />
                  <text x={p.x + (p.side === "r" ? 20 : -20)} y={p.y + 5} textAnchor={p.side === "r" ? "start" : "end"} fontSize="19" fill={on ? "var(--fg)" : "var(--fg-muted)"} fontWeight={on ? 600 : 400}>
                    {p.lines ? (
                      <>
                        <tspan x={p.x + (p.side === "r" ? 20 : -20)} dy="-0.15em">{p.lines[0]}</tspan>
                        <tspan x={p.x + (p.side === "r" ? 20 : -20)} dy="1.15em">{p.lines[1]}</tspan>
                      </>
                    ) : (
                      p.name
                    )}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="min-h-[22rem] rounded-xl border border-line bg-surface p-7 shadow-e2 sm:p-9" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div key={s.id} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}>
                <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-gold">
                  <MapPin aria-hidden className="size-3.5" /> Stop {active + 1} of {stops.length} · {s.name}
                </p>
                <h3 className="mt-4 font-display text-4xl leading-tight">{s.headline}</h3>
                <p className="mt-4 text-lg text-muted">{s.story}</p>
                <Link href={s.cta.href} className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-gold underline-offset-4 hover:underline">
                  {s.cta.label} <ArrowRight aria-hidden className="size-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex gap-3">
              <button type="button" onClick={() => go(active - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-sm hover:bg-fg/5">
                <ArrowLeft aria-hidden className="size-4" /> Previous stop
              </button>
              <button type="button" onClick={() => go(active + 1)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-sm hover:bg-fg/5">
                Next stop <ArrowRight aria-hidden className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-[60ch] text-muted">
          Along the route we arrange handpicked heritage stays, so the nights are as memorable as the days.
        </p>
      </div>
    </section>
  );
}
