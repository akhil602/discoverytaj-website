"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

export interface DayStage {
  tag: string;
  title: string;
  note: string;
  /** Harry's own line. */
  quote: string;
}

/** Facts come from the published About copy; the quotes are Harry's voice. */
const STAGES: DayStage[] = [
  {
    tag: "Founder",
    title: "Harry, founder of Discovery Taj",
    note: "Harry built Discovery Taj, the Agra-based travel company, together with his business partner. He still stands behind every journey it plans.",
    quote: "I wanted every service a traveller needs under one roof.",
  },
  {
    tag: "Beginnings",
    title: "A tour executive first",
    note: "Before the company there was the road. As a tour executive Harry learned India one city at a time and met guests from many different countries.",
    quote: "Nobody wanted a checklist. They wanted a story to carry home.",
  },
  {
    tag: "Company",
    title: "Built because friends asked",
    note: "Friends and colleagues kept urging him to start his own company. Today it offers car rental, hotels, guides, escorts and ground handling, with its head office in Agra and associate offices in Khajuraho, Varanasi and Rajasthan.",
    quote: "A tour should be full of memories and free of loose ends.",
  },
  {
    tag: "Guests",
    title: "Guests who keep returning",
    note: "Harry now has repeat guests from all over the world. For him, that is the review that counts.",
    quote: "Seeing the same faces again is the best review I know.",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/** Sky colour at each stage: dawn, midday, dusk, night. */
const SKY = ["#f4b97a", "#8fc3e6", "#e0804f", "#0f1830"];
const ORB = ["#fff3d6", "#fff9e8", "#ffe2b0", "#f2efe6"];
/** Marble is lit by the sky: rose at dawn, white at noon, amber at sunset, blue-grey at night. */
const MARBLE = ["#f8dfc3", "#fbf7ee", "#f5b98c", "#7f89b3"];
const SHADE = ["#d3a585", "#cfc8ba", "#c07350", "#3b4570"];
const INK = "rgba(52,36,58,0.78)";
const GOLD = "#e5c16c";

type Tint = MotionValue<string>;

/** Illustrated Taj, lit by the passing day, with a little Harry who walks across the foreground as you scroll. */
function Scene({ progress, marks }: { progress: MotionValue<number>; marks: number[] }) {
  const marble = useTransform(progress, marks, MARBLE) as Tint;
  const shade = useTransform(progress, marks, SHADE) as Tint;
  const walkX = useTransform(progress, [0, 1], [0, 470]);
  const swing = useTransform(progress, (v) => Math.sin(v * 90) * 20);
  const swingBack = useTransform(swing, (v) => -v);
  const bob = useTransform(progress, (v) => -Math.abs(Math.sin(v * 90)) * 1.6);

  const minaret = (x: number) => (
    <g key={x}>
      <motion.rect x={x - 6} y="76" width="12" height="94" fill={marble} />
      <motion.rect x={x + 1} y="76" width="5" height="94" fill={shade} opacity="0.55" />
      {[90, 116, 142].map((y) => (
        <motion.rect key={y} x={x - 6} y={y} width="12" height="3.5" fill={shade} />
      ))}
      {[102, 128, 154].map((y) => (
        <rect key={y} x={x - 1.2} y={y} width="2.4" height="7" rx="1.2" fill={INK} />
      ))}
      <motion.rect x={x - 10} y="72" width="20" height="5" fill={shade} />
      <motion.rect x={x - 7} y="60" width="14" height="12" fill={marble} />
      <path d={`M${x - 4.5} 72 V64 Q${x} 58 ${x + 4.5} 64 V72 Z`} fill={INK} />
      <motion.path d={`M${x - 9} 60 C${x - 9} 44 ${x + 9} 44 ${x + 9} 60 Z`} fill={marble} />
      <rect x={x - 0.8} y="36" width="1.6" height="12" fill={GOLD} />
    </g>
  );

  const chhatri = (cx: number) => (
    <g key={cx}>
      <motion.rect x={cx - 8} y="96" width="16" height="14" fill={marble} />
      <path d={`M${cx - 4.5} 110 V101 Q${cx} 95 ${cx + 4.5} 101 V110 Z`} fill={INK} />
      <motion.path d={`M${cx - 10} 96 C${cx - 10} 80 ${cx + 10} 80 ${cx + 10} 96 Z`} fill={marble} />
      <motion.path d={`M${cx} 82 C${cx + 4} 84 ${cx + 9} 88 ${cx + 10} 96 H${cx} Z`} fill={shade} opacity="0.5" />
      <rect x={cx - 0.7} y="72" width="1.4" height="10" fill={GOLD} />
    </g>
  );

  const wing = (cx: number) => (
    <g key={cx}>
      <motion.rect x={cx - 21} y="112" width="42" height="56" fill="none" stroke={shade} strokeWidth="1.2" />
      <path d={`M${cx - 13} 168 V142 Q${cx} 120 ${cx + 13} 142 V168 Z`} fill={INK} />
      <path d={`M${cx - 9} 168 V146 Q${cx} 130 ${cx + 9} 146 V168 Z`} fill="rgba(255,214,150,0.18)" />
      <path d={`M${cx - 9} 118 V112 Q${cx} 106 ${cx + 9} 112 V118 Z`} fill={INK} />
    </g>
  );

  return (
    <svg viewBox="0 -12 600 222" preserveAspectRatio="xMidYMax meet" aria-hidden className="absolute inset-x-0 bottom-0 h-[58%] w-full">
      <defs>
        <clipPath id="dome-right">
          <rect x="300" y="0" width="60" height="100" />
        </clipPath>
        <linearGradient id="pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="1" stopColor="#0b0d16" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* cypress trees */}
      {[30, 70, 530, 570].map((x) => (
        <path key={x} d={`M${x} 176 C${x - 13} 142 ${x - 6} 110 ${x} 96 C${x + 6} 110 ${x + 13} 142 ${x} 176 Z`} fill="#16261e" opacity="0.92" />
      ))}

      {/* platform, steps and balustrade */}
      <motion.rect x="92" y="164" width="416" height="12" fill={shade} />
      <motion.rect x="140" y="176" width="320" height="8" fill={shade} opacity="0.85" />
      {Array.from({ length: 20 }, (_, i) => (
        <rect key={i} x={98 + i * 20.5} y="157" width="2" height="7" fill="rgba(0,0,0,0.25)" />
      ))}

      {minaret(124)}
      {minaret(476)}

      {/* main building, with a shaded right flank for volume */}
      <motion.rect x="192" y="108" width="216" height="58" fill={marble} />
      <motion.rect x="352" y="108" width="56" height="58" fill={shade} opacity="0.35" />
      {wing(220)}
      {wing(380)}

      {/* central iwan: framed arch, inner arch, inlay panels and a row of small windows above */}
      <motion.rect x="258" y="96" width="84" height="72" fill={marble} />
      <motion.rect x="258" y="96" width="84" height="72" fill="none" stroke={shade} strokeWidth="1.6" />
      <motion.rect x="264" y="102" width="72" height="66" fill="none" stroke={shade} strokeWidth="0.8" />
      <path d="M276 168 V134 Q300 96 324 134 V168 Z" fill={INK} />
      <path d="M284 168 V138 Q300 110 316 138 V168 Z" fill="rgba(255,214,150,0.2)" />
      <path d="M291 168 V142 Q300 126 309 142 V168 Z" fill={INK} />
      {[270, 282, 294, 306, 318, 330].map((x) => (
        <path key={x} d={`M${x} 106 V101 Q${x + 2} 98 ${x + 4} 101 V106 Z`} fill={INK} />
      ))}
      {[264, 330].map((x) => (
        <g key={x}>
          <path d={`M${x} 160 V138 Q${x + 3} 132 ${x + 6} 138 V160 Z`} fill={INK} />
          <path d={`M${x} 128 V116 Q${x + 3} 110 ${x + 6} 116 V128 Z`} fill={INK} />
        </g>
      ))}

      {chhatri(214)}
      {chhatri(386)}
      {chhatri(252)}
      {chhatri(348)}

      {/* drum with arched windows, lotus petals, onion dome with shading and fluting, gold finial */}
      <motion.rect x="272" y="84" width="56" height="18" fill={marble} />
      {[280, 292, 304, 316].map((x) => (
        <path key={x} d={`M${x} 98 V91 Q${x + 2.5} 87 ${x + 5} 91 V98 Z`} fill={INK} />
      ))}
      <motion.path d="M266 86 C246 62 282 42 300 18 C318 42 354 62 334 86 Z" fill={marble} />
      <motion.g clipPath="url(#dome-right)">
        <motion.path d="M266 86 C246 62 282 42 300 18 C318 42 354 62 334 86 Z" fill={shade} opacity="0.55" />
      </motion.g>
      {[-16, -8, 0, 8, 16].map((d) => (
        <motion.path key={d} d={`M${300 + d * 0.3} 24 C${300 + d * 1.6} 48 ${300 + d * 2} 66 ${300 + d * 1.5} 84`} stroke={shade} strokeWidth="0.7" fill="none" opacity="0.7" />
      ))}
      {[-18, -9, 0, 9, 18].map((d) => (
        <motion.path key={d} d={`M${300 + d - 5} 86 Q${300 + d} 76 ${300 + d + 5} 86 Z`} fill={marble} stroke={shade} strokeWidth="0.6" />
      ))}
      <rect x="299" y="-4" width="2" height="22" fill={GOLD} />
      <circle cx="300" cy="1" r="3.4" fill="none" stroke={GOLD} strokeWidth="1.4" />
      <circle cx="300" cy="13" r="2" fill={GOLD} />

      {/* reflecting pool */}
      <rect x="0" y="184" width="600" height="26" fill="#0e1424" opacity="0.92" />
      <g opacity="0.3" transform="translate(0 368) scale(1 -1)">
        <motion.path d="M266 86 C246 62 282 42 300 18 C318 42 354 62 334 86 Z" fill={marble} />
        <motion.rect x="258" y="96" width="84" height="72" fill={marble} />
        <motion.rect x="192" y="108" width="216" height="58" fill={marble} />
      </g>
      <rect x="0" y="184" width="600" height="26" fill="url(#pool)" />
      {[190, 197, 204].map((y, i) => (
        <rect key={y} x={160 + i * 22} y={y} width={280 - i * 44} height="0.8" fill="#fff" opacity="0.18" />
      ))}

      {/* Harry: walks right across the foreground as you scroll, gesturing at the Taj and talking */}
      <g transform="translate(40 134)">
        <motion.g style={{ x: walkX, y: bob }}>
          <ellipse cx="0" cy="73" rx="17" ry="3" fill="#000" opacity="0.35" />
          <motion.rect x="-8" y="46" width="7" height="25" rx="2" fill="#1b1b24" style={{ rotate: swing, originX: 0.5, originY: 0 }} />
          <motion.rect x="1" y="46" width="7" height="25" rx="2" fill="#1b1b24" style={{ rotate: swingBack, originX: 0.5, originY: 0 }} />
          <path d="M-12 23 Q0 17 12 23 L11 49 L-11 49 Z" fill="#f6f2e9" stroke="rgba(0,0,0,0.2)" strokeWidth="0.6" />
          <rect x="-7" y="28" width="9" height="2.6" rx="1" fill="#e8742a" />
          <rect x="-7" y="32" width="6" height="1.2" rx="0.6" fill="#e8742a" opacity="0.7" />
          <motion.rect x="-18" y="22" width="6.5" height="21" rx="3.2" fill="#f6f2e9" stroke="rgba(0,0,0,0.2)" strokeWidth="0.6" style={{ rotate: swingBack, originX: 0.5, originY: 0 }} />
          <circle cx="-14.8" cy="46" r="3.2" fill="#c68e63" />
          <rect x="-3" y="16" width="6" height="7" fill="#b9805a" />
          <motion.g animate={{ rotate: [-22, -42, -22] }} transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }} style={{ originX: 0, originY: 0.5 }}>
            <rect x="9" y="22.5" width="21" height="6.5" rx="3.2" fill="#f6f2e9" stroke="rgba(0,0,0,0.2)" strokeWidth="0.6" />
            <circle cx="31.5" cy="25.8" r="3.2" fill="#c68e63" />
          </motion.g>
          <circle cx="0" cy="9" r="8.5" fill="#c68e63" />
          <path d="M-8.7 8 C-9 -3 9 -3 8.7 8 C6 2.5 -6 2.5 -8.7 8 Z" fill="#1a1410" />
          <path d="M-8.4 9 C-9 22.5 9 22.5 8.4 9 C5.5 14.5 -5.5 14.5 -8.4 9 Z" fill="#1a1410" />
          <path d="M-3 13.5 Q0 15.2 3 13.5" stroke="#f3d2b3" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          <circle cx="-3" cy="8" r="0.9" fill="#1a1410" />
          <circle cx="3" cy="8" r="0.9" fill="#1a1410" />
          <g transform="translate(13 -22)">
            <rect x="0" y="0" width="34" height="19" rx="9" fill="#fffaf0" stroke="#12172a" strokeWidth="0.8" />
            <path d="M6 18 L3 26 L13 18 Z" fill="#fffaf0" stroke="#12172a" strokeWidth="0.8" strokeLinejoin="round" />
            <path d="M5 18.4 H13" stroke="#fffaf0" strokeWidth="1.6" />
            {[10, 17, 24].map((cx, i) => (
              <motion.circle key={cx} cx={cx} cy="9.5" r="2" fill="#12172a" animate={{ opacity: [0.25, 1, 0.25] }} transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.25 }} />
            ))}
          </g>
        </motion.g>
      </g>
    </svg>
  );
}

/** `bar` is the slim strip used over the scene; the default is a full card for the reduced-motion list. */
function StageCard({ s, i, bar = false }: { s: DayStage; i: number; bar?: boolean }) {
  const portrait = (
    <span className="relative size-11 shrink-0 overflow-hidden rounded-full border-2 border-gold/60">
      <Image loader={({ width }) => (width <= 640 ? "/images/harry-w640.webp" : "/images/harry-w1200.webp")} src="/images/harry.webp" alt="" fill sizes="44px" className="object-cover object-top" />
    </span>
  );
  if (bar) {
    return (
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-line bg-bg/85 px-6 py-4 shadow-e3 backdrop-blur-md lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.5fr)_minmax(0,1.1fr)] lg:gap-10 lg:px-10 lg:py-5">
        <div className="flex min-w-0 items-center gap-3.5">
          {portrait}
          <div className="min-w-0">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-gold">
              {String(i + 1).padStart(2, "0")} &middot; {s.tag}
            </p>
            <h3 className="font-display text-xl leading-tight sm:text-2xl">{s.title}</h3>
          </div>
        </div>
        <p className="hidden text-[0.95rem] leading-snug text-muted sm:block">{s.note}</p>
        <p className="hidden border-l-2 border-gold pl-3 font-display text-lg italic leading-snug lg:block">&ldquo;{s.quote}&rdquo;</p>
      </div>
    );
  }
  return (
    <div className="rounded-3xl border border-line bg-bg/85 p-6 shadow-e3 sm:p-8">
      <div className="flex items-center gap-3">
        {portrait}
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">
          {String(i + 1).padStart(2, "0")} &middot; {s.tag}
        </p>
      </div>
      <h3 className="mt-4 font-display text-3xl leading-[1.08]">{s.title}</h3>
      <p className="mt-4 text-[1.02rem] leading-relaxed text-muted">{s.note}</p>
      <p className="mt-5 border-l-2 border-gold pl-4 font-display text-xl italic leading-snug">&ldquo;{s.quote}&rdquo; <span className="not-italic text-sm text-gold">&mdash; Harry</span></p>
    </div>
  );
}/** Scroll-driven day: the sun crosses the sky above the Taj, the sky and marble change colour, and Harry walks past telling you about himself. */
export function DayWithHarry() {
  const stages = STAGES;
  const reduce = !!useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  const n = stages.length;
  const marks = stages.map((_, i) => i / (n - 1));
  const sky = useTransform(scrollYProgress, marks, SKY);
  const orb = useTransform(scrollYProgress, marks, ORB);
  const sunX = useTransform(scrollYProgress, [0, 1], ["10%", "86%"]);
  // Parabola: low at both ends, highest at the middle of the day.
  const sunY = useTransform(scrollYProgress, [0, 0.5, 1], ["70%", "30%", "60%"]);
  const stars = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(Math.min(n - 1, Math.max(0, Math.round(v * (n - 1))))));

  const heading = (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">The man behind it</p>
      <h2 id="day-title" className="mt-4 font-display text-h2">
        Meet <span className="italic text-gold">Harry</span>, under the Taj
      </h2>
      <p className="mx-auto mt-4 max-w-[56ch] text-lg text-muted">Four things to know about the man who built Discovery Taj. Scroll and watch the day turn as you read.</p>
    </div>
  );

  // Reduced motion: no scroll theatre, just the four stages in order.
  if (reduce) {
    return (
      <section className="py-12 sm:py-16" aria-labelledby="day-title">
        <div className="container-x">
          {heading}
          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {stages.map((s, i) => (
              <li key={s.tag}>
                <StageCard s={s} i={i} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="day-title" className="py-12 sm:py-16">
      <div className="container-x">{heading}</div>

      <div ref={track} className="relative mt-10" style={{ height: `${n * 70 + 30}vh` }}>
        <div className="sticky top-20 h-[calc(100svh-6rem)] px-3 sm:px-4 lg:px-6">
          <motion.div style={{ backgroundColor: sky }} className="relative h-full overflow-hidden rounded-3xl border border-line shadow-e3">
            <motion.div aria-hidden style={{ opacity: stars }} className="absolute inset-0 bg-[radial-gradient(1.5px_1.5px_at_20%_18%,#fff,transparent),radial-gradient(1.5px_1.5px_at_44%_10%,#fff,transparent),radial-gradient(1px_1px_at_63%_24%,#fff,transparent),radial-gradient(1.5px_1.5px_at_82%_14%,#fff,transparent),radial-gradient(1px_1px_at_92%_34%,#fff,transparent),radial-gradient(1px_1px_at_32%_30%,#fff,transparent)]" />
            <motion.div aria-hidden style={{ left: sunX, top: sunY, backgroundColor: orb }} className="absolute size-20 -translate-x-1/2 rounded-full shadow-[0_0_80px_28px_rgba(255,226,176,0.55)] sm:size-28" />
            <Scene progress={scrollYProgress} marks={marks} />

            <div className="absolute inset-x-2 top-2 sm:inset-x-3 sm:top-4">
              <motion.div
                key={active}
                aria-live="polite"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <StageCard s={stages[active]} i={active} bar />
              </motion.div>
            </div>

            <ol aria-hidden className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-5">
              {stages.map((s, i) => (
                <li key={s.tag} className={cn("rounded-full border px-3 py-1 text-xs font-medium backdrop-blur transition-colors duration-300", i === active ? "border-gold bg-gold text-gold-fg" : "border-white/40 bg-black/30 text-white")}>
                  {s.tag}
                </li>
              ))}
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
