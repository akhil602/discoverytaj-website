"use client";

import { motion, useReducedMotion } from "motion/react";

/** One stroke of the drawing. `g` is the order it is drawn in: foundations first, finial last. */
interface Stroke {
  d: string;
  g: number;
  w?: number;
  o?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const CX = 300;
const GROUND = 392;

/** A pointed (Mughal) arch standing on `base`, `hw` half-width, straight sides `h` tall, then rising `r` to the point. */
const arch = (cx: number, base: number, hw: number, h: number, r: number) =>
  `M${cx - hw} ${base}V${base - h}Q${cx - hw} ${base - h - r * 0.62} ${cx} ${base - h - r}Q${cx + hw} ${base - h - r * 0.62} ${cx + hw} ${base - h}V${base}`;

function buildStrokes(): Stroke[] {
  const s: Stroke[] = [];
  const add = (g: number, d: string, w = 1.3, o = 1) => s.push({ d, g, w, o });

  /* 0 · plinth, steps and the long marble terrace */
  add(0, `M30 ${GROUND}H570`);
  add(0, `M30 ${GROUND}V406H570V${GROUND}`);
  add(0, `M120 406V416H480V406`, 1.2, 0.8);
  add(0, `M170 416V424H430V416`, 1.1, 0.65);
  for (let x = 50; x <= 550; x += 25) add(0, `M${x} ${GROUND}V400`, 0.8, 0.35);

  /* 1 · main block and the great central iwan */
  add(1, `M190 ${GROUND}V262H410V${GROUND}`);
  add(1, `M184 262H416`, 1.5);
  add(1, `M190 270H410`, 0.8, 0.6);
  add(1, `M252 ${GROUND}V240H348V${GROUND}`, 1.5);
  add(1, `M246 240H354`, 1.5);
  add(1, `M252 252H348`, 0.8, 0.6);
  add(1, arch(CX, GROUND, 34, 92, 50), 1.5);
  add(1, arch(CX, GROUND, 22, 86, 38), 1.1, 0.9);
  add(1, arch(CX, GROUND, 11, 64, 24), 1, 0.8);
  // calligraphy band and inlay panels framing the iwan
  add(1, `M262 258H338`, 0.7, 0.5);
  add(1, `M262 266H338`, 0.7, 0.5);
  for (const x of [262, 338]) {
    add(1, arch(x, 370, 5, 22, 9), 0.9, 0.75);
    add(1, arch(x, 332, 5, 20, 9), 0.9, 0.75);
    add(1, arch(x, 296, 5, 14, 8), 0.9, 0.75);
  }

  /* 2 · flanking wings: two tiers of recessed arches each, chamfered corners */
  for (const c of [221, 379]) {
    add(2, arch(c, GROUND, 15, 40, 20), 1.2);
    add(2, arch(c, 340, 11, 18, 16), 1.1, 0.85);
    add(2, `M${c - 20} 340H${c + 20}`, 0.8, 0.5);
    add(2, `M${c - 20} 282H${c + 20}`, 0.8, 0.5);
  }
  for (const x of [196, 404]) add(2, `M${x} ${GROUND}V270`, 0.8, 0.5);

  /* 3 · four minarets, the outer pair drawn fainter as they recede */
  const minaret = (x: number, o: number) => {
    add(3, `M${x - 15} ${GROUND}V376H${x + 15}V${GROUND}`, 1.2, o);
    add(3, `M${x - 9} 376V158M${x + 9} 376V158`, 1.3, o);
    add(3, `M${x} 376V158`, 0.7, o * 0.4);
    for (const y of [340, 280, 220]) {
      add(3, `M${x - 15} ${y}H${x + 15}V${y - 5}H${x - 15}Z`, 1.1, o);
      add(3, `M${x - 4} ${y - 5}V${y - 22}M${x + 4} ${y - 5}V${y - 22}`, 0.8, o * 0.5);
    }
    add(3, `M${x - 14} 158H${x + 14}`, 1.2, o);
    add(3, `M${x - 11} 158V132H${x + 11}V158`, 1.2, o);
    add(3, arch(x, 158, 4.5, 12, 6), 0.9, o * 0.8);
    add(3, `M${x - 13} 132C${x - 13} 108 ${x + 13} 108 ${x + 13} 132`, 1.3, o);
    add(3, `M${x} 114V96`, 1.1, o);
    add(3, `M${x - 3} 98a3 3 0 1 0 6 0a3 3 0 1 0 -6 0`, 1, o);
  };
  minaret(106, 1);
  minaret(494, 1);
  minaret(54, 0.5);
  minaret(546, 0.5);

  /* 4 · drum, lotus-petal base, onion dome with its fluting */
  add(4, `M262 244V206H338V244`, 1.4);
  add(4, `M256 206H344`, 1.5);
  for (const x of [274, 290, 306, 322]) add(4, arch(x, 236, 4.5, 12, 7), 0.9, 0.75);
  for (let x = 262; x < 338; x += 12.5) add(4, `M${x} 206q6.2 -10 12.5 0`, 0.9, 0.8);
  add(4, `M262 206C232 178 262 132 ${CX} 90C338 132 368 178 338 206`, 1.6);
  for (const d of [-34, -17, 0, 17, 34]) add(4, `M${CX + d} 204C${CX + d * 1.35} 168 ${CX + d * 0.5} 130 ${CX} 94`, 0.7, 0.45);
  add(4, `M${CX - 40} 188Q${CX} 172 ${CX + 40} 188`, 0.6, 0.35);

  /* 5 · chhatris on the roof */
  const chhatri = (c: number, r: number) => {
    add(5, `M${c - 9} 262V248M${c + 9} 262V248`, 1.1);
    add(5, arch(c, 262, 4, 6, 7), 0.8, 0.8);
    add(5, `M${c - 11} 248H${c + 11}`, 1.1);
    add(5, `M${c - 11} 248C${c - 11} 228 ${c + 11} 228 ${c + 11} 248`, 1.3);
    add(5, `M${c} 235V${r}`, 1);
    add(5, `M${c - 2} ${r}a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`, 0.8);
  };
  for (const c of [204, 236, 364, 396]) chhatri(c, 220);

  /* 6 · the finial */
  add(6, `M${CX} 90V50`, 1.4);
  for (const [y, r] of [[82, 3.4], [72, 2.8], [62, 2.2]] as const) add(6, `M${CX - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`, 1.1);
  add(6, `M${CX - 7} 50Q${CX} 34 ${CX + 7} 50`, 1.2);
  add(6, `M${CX} 44V30`, 1.2);

  return s;
}

const STROKES = buildStrokes();

/** The same Taj drawn again, upside down and faded, as it would sit in the long reflecting pool. */
const REFLECT = STROKES.filter((p) => p.g === 1 || p.g === 4 || p.g === 2 || p.g === 6);

/** A thin-line drawing of the Taj Mahal that draws itself, stroke by stroke, then rests with a slowly turning sun-ring behind it. */
export function TajLineArt({ className }: { className?: string }) {
  const reduce = !!useReducedMotion();

  const draw = (g: number, o: number) =>
    reduce
      ? { initial: false as const, animate: { pathLength: 1, opacity: o } }
      : {
          initial: { pathLength: 0, opacity: 0 },
          animate: { pathLength: 1, opacity: o },
          transition: { pathLength: { duration: 1.5, delay: 0.25 + g * 0.42, ease: EASE }, opacity: { duration: 0.2, delay: 0.25 + g * 0.42 } },
        };

  return (
    <svg viewBox="0 0 600 520" role="img" aria-label="Line drawing of the Taj Mahal" className={className} fill="none" stroke="var(--gold)" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id="taj-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="taj-reflect-mask" maskUnits="userSpaceOnUse" x="0" y="424" width="600" height="96">
          <rect x="0" y="424" width="600" height="96" fill="url(#taj-fade)" />
        </mask>
      </defs>

      {/* sun-ring behind the dome */}
      <motion.g style={{ transformOrigin: `${CX}px 168px`, transformBox: "view-box" }} {...(reduce ? {} : { animate: { rotate: 360 }, transition: { duration: 140, ease: "linear", repeat: Infinity } })}>
        <circle cx={CX} cy="168" r="150" strokeWidth="1" strokeDasharray="1.5 7" opacity="0.55" vectorEffect="non-scaling-stroke" />
        <circle cx={CX} cy="18" r="3.2" fill="var(--gold)" stroke="none" />
      </motion.g>
      <circle cx={CX} cy="168" r="126" strokeWidth="0.8" opacity="0.3" vectorEffect="non-scaling-stroke" />

      {STROKES.map((p, i) => (
        <motion.path key={i} d={p.d} strokeWidth={p.w} vectorEffect="non-scaling-stroke" {...draw(p.g, p.o ?? 1)} />
      ))}

      {/* reflecting pool */}
      <g mask="url(#taj-reflect-mask)" transform="translate(0 424) scale(1 -0.22) translate(0 -392)">
        {REFLECT.map((p, i) => (
          <motion.path key={i} d={p.d} strokeWidth={p.w} vectorEffect="non-scaling-stroke" {...draw(7, (p.o ?? 1) * 0.7)} />
        ))}
      </g>
      <g opacity="0.5">
        {[436, 448, 460, 472].map((y, i) => (
          <motion.path key={y} d={`M${150 + i * 18} ${y}H${450 - i * 18}`} strokeWidth="0.8" strokeDasharray="14 10" vectorEffect="non-scaling-stroke" {...draw(7, 0.5)} />
        ))}
      </g>
    </svg>
  );
}
