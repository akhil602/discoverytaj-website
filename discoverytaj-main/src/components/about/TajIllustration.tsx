"use client";

import type { ComponentProps } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;
const INK = "#6b4f1e";

/** Timeline in seconds: outlines draw first, colour floods in after, then the sky wakes up. */
const DRAW_END = 2.6;

/**
 * The Taj Mahal drawn as line art that traces itself, then fills with colour. Pure SVG, no photograph.
 * Every shape is drawn once and the finished picture stays still, apart from a slow sun, drifting clouds and shimmering water.
 */
/** One outlined shape: its line draws in, then its fill fades up. */
function Shape({ d, fill, at = 0, tag = "path", ...rest }: { d?: string; fill: string; at?: number; tag?: "path" | "ellipse" | "circle" } & Record<string, unknown>) {
  const reduce = !!useReducedMotion();
  const common = {
    stroke: INK,
    strokeWidth: 1.1,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
    fill,
    ...(reduce
      ? {}
      : {
          initial: { pathLength: 0, fillOpacity: 0, strokeOpacity: 1 },
          animate: { pathLength: 1, fillOpacity: 1 },
          transition: {
            pathLength: { duration: 1.5, delay: at, ease: EASE },
            fillOpacity: { duration: 1, delay: DRAW_END + at * 0.35, ease: "easeOut" as const },
          },
        }),
  };
  if (tag === "ellipse") return <motion.ellipse {...(common as ComponentProps<typeof motion.ellipse>)} {...(rest as ComponentProps<typeof motion.ellipse>)} />;
  if (tag === "circle") return <motion.circle {...(common as ComponentProps<typeof motion.circle>)} {...(rest as ComponentProps<typeof motion.circle>)} />;
  return <motion.path d={d} {...(common as ComponentProps<typeof motion.path>)} />;
}

/** A line with no fill, for details. */
function Line({ d, at = 0 }: { d: string; at?: number }) {
  const reduce = !!useReducedMotion();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={INK}
      strokeWidth={0.8}
      strokeLinecap="round"
      {...(reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 1.2, delay: at, ease: EASE } })}
    />
  );
}


export function TajIllustration() {
  const reduce = !!useReducedMotion();

  const fade = (delay: number, duration = 1.2) => (reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration, delay, ease: "easeOut" as const } });

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* dawn sky, revealed once the outline is drawn */}
      <motion.div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(180deg, #3a5f93 0%, #8fa8c9 38%, #f3c999 72%, #fbe6c2 100%)" }} {...fade(DRAW_END - 0.4, 1.6)} />

      <svg viewBox="0 0 300 430" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" role="img" aria-label="Illustration of the Taj Mahal at sunrise">
        <defs>
          <linearGradient id="taj-marble" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#e7dcc8" />
          </linearGradient>
          <linearGradient id="taj-dome" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#f2e8d6" />
            <stop offset="0.55" stopColor="#fffaf0" />
            <stop offset="1" stopColor="#dccfb8" />
          </linearGradient>
          <linearGradient id="taj-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fc3d6" />
            <stop offset="1" stopColor="#4f86a6" />
          </linearGradient>
          <radialGradient id="taj-sun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff3c9" stopOpacity="1" />
            <stop offset="0.45" stopColor="#ffd88a" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffd88a" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* sun rises behind the dome */}
        <motion.circle
          cx="150"
          r="46"
          fill="url(#taj-sun)"
          {...(reduce ? { cy: 150 } : { initial: { cy: 260, opacity: 0 }, animate: { cy: 150, opacity: 1 }, transition: { duration: 3.2, delay: DRAW_END, ease: EASE } })}
        />

        {/* clouds drift slowly across */}
        <motion.g fill="#fff" fillOpacity="0.55" {...(reduce ? {} : { animate: { x: [-14, 14, -14] }, transition: { duration: 24, repeat: Infinity, ease: "easeInOut" } })}>
          <motion.g {...fade(DRAW_END + 0.6)}>
            <ellipse cx="62" cy="64" rx="26" ry="5.5" />
            <ellipse cx="78" cy="59" rx="16" ry="5" />
            <ellipse cx="232" cy="96" rx="24" ry="5" />
            <ellipse cx="246" cy="91" rx="13" ry="4.5" />
          </motion.g>
        </motion.g>

        <g transform="translate(0 80)">
          {/* lawn and pool */}
          <Shape d="M0 282 H300 V350 H0 Z" fill="#8fae7a" at={1.2} />
          <Shape d="M132 282 L168 282 L205 350 L95 350 Z" fill="url(#taj-water)" at={1.3} />
          <motion.g {...(reduce ? {} : { animate: { opacity: [0.35, 0.9, 0.35] }, transition: { duration: 3.6, repeat: Infinity, ease: "easeInOut" } })} stroke="#fff" strokeWidth="0.9" strokeLinecap="round" fill="none">
            <path d="M121 298 H179" />
            <path d="M112 316 H188" />
            <path d="M104 334 H196" />
          </motion.g>
          {/* cypress trees */}
          <Shape tag="ellipse" cx={92} cy={306} rx={5} ry={15} fill="#4d7a4a" at={1.4} />
          <Shape tag="ellipse" cx={78} cy={330} rx={6} ry={18} fill="#4d7a4a" at={1.5} />
          <Shape tag="ellipse" cx={208} cy={306} rx={5} ry={15} fill="#4d7a4a" at={1.4} />
          <Shape tag="ellipse" cx={222} cy={330} rx={6} ry={18} fill="#4d7a4a" at={1.5} />

          {/* plinth */}
          <Shape d="M24 282 H276 V270 H24 Z" fill="#efe5d2" at={0.1} />
          <Shape d="M40 270 H260 V258 H40 Z" fill="url(#taj-marble)" at={0.2} />

          {/* minarets */}
          <Shape d="M37 258 L41 110 H49 L53 258 Z" fill="url(#taj-marble)" at={0.3} />
          <Shape d="M247 258 L251 110 H259 L263 258 Z" fill="url(#taj-marble)" at={0.3} />
          <Shape d="M38 110 Q45 90 52 110 Z" fill="url(#taj-dome)" at={0.7} />
          <Shape d="M248 110 Q255 90 262 110 Z" fill="url(#taj-dome)" at={0.7} />
          <Line d="M45 92 V80" at={1} />
          <Line d="M255 92 V80" at={1} />
          <Line d="M35 150 H55" at={0.9} />
          <Line d="M35 190 H55" at={0.95} />
          <Line d="M35 226 H55" at={1} />
          <Line d="M245 150 H265" at={0.9} />
          <Line d="M245 190 H265" at={0.95} />
          <Line d="M245 226 H265" at={1} />

          {/* side wings */}
          <Shape d="M52 258 V204 H96 V258 Z" fill="url(#taj-marble)" at={0.4} />
          <Shape d="M204 204 H248 V258 H204 Z" fill="url(#taj-marble)" at={0.4} />
          <Shape d="M60 258 V224 Q60 214 66 211 Q72 214 72 224 V258 Z" fill="#cdbb98" at={0.9} />
          <Shape d="M76 258 V224 Q76 214 82 211 Q88 214 88 224 V258 Z" fill="#cdbb98" at={0.95} />
          <Shape d="M212 258 V224 Q212 214 218 211 Q224 214 224 224 V258 Z" fill="#cdbb98" at={0.9} />
          <Shape d="M228 258 V224 Q228 214 234 211 Q240 214 240 224 V258 Z" fill="#cdbb98" at={0.95} />
          <Shape d="M66 204 V198 H82 V204 Z" fill="url(#taj-marble)" at={1} />
          <Shape d="M218 204 V198 H234 V204 Z" fill="url(#taj-marble)" at={1} />
          <Shape d="M66 198 Q74 182 82 198 Z" fill="url(#taj-dome)" at={1.1} />
          <Shape d="M218 198 Q226 182 234 198 Z" fill="url(#taj-dome)" at={1.1} />

          {/* main body */}
          <Shape d="M96 258 V168 H204 V258 Z" fill="url(#taj-marble)" at={0.5} />
          <Shape d="M101 196 V184 Q101 177 108.5 174 Q116 177 116 184 V196 Z" fill="#cdbb98" at={1.1} />
          <Shape d="M184 196 V184 Q184 177 191.5 174 Q199 177 199 184 V196 Z" fill="#cdbb98" at={1.1} />
          <Shape d="M101 258 V214 Q101 202 108.5 198 Q116 202 116 214 V258 Z" fill="#cdbb98" at={1.15} />
          <Shape d="M184 258 V214 Q184 202 191.5 198 Q199 202 199 214 V258 Z" fill="#cdbb98" at={1.15} />

          {/* great iwan */}
          <Shape d="M124 258 V206 Q124 184 150 176 Q176 184 176 206 V258 Z" fill="#d8c9a6" at={0.9} />
          <Shape d="M134 258 V214 Q134 197 150 191 Q166 197 166 214 V258 Z" fill="#8f7a55" at={1.2} />
          <Line d="M143 258 V230 Q143 222 150 219 Q157 222 157 230 V258" at={1.5} />

          {/* corner chhatris */}
          <Shape d="M96 168 V160 H112 V168 Z" fill="url(#taj-marble)" at={1.2} />
          <Shape d="M188 168 V160 H204 V168 Z" fill="url(#taj-marble)" at={1.2} />
          <Shape d="M96 160 Q104 140 112 160 Z" fill="url(#taj-dome)" at={1.3} />
          <Shape d="M188 160 Q196 140 204 160 Z" fill="url(#taj-dome)" at={1.3} />
          <Line d="M104 144 V136" at={1.5} />
          <Line d="M196 144 V136" at={1.5} />

          {/* dome */}
          <Shape d="M120 168 V158 H180 V168 Z" fill="url(#taj-marble)" at={1.1} />
          <Shape d="M116 158 C 96 130 116 84 150 78 C 184 84 204 130 184 158 Z" fill="url(#taj-dome)" at={1.2} />
          <Line d="M150 78 V158" at={1.8} />
          <Line d="M150 78 C 138 100 134 130 136 158" at={1.9} />
          <Line d="M150 78 C 162 100 166 130 164 158" at={1.9} />
          <Line d="M150 78 V50" at={2} />
          <Shape tag="circle" cx={150} cy={68} r={2.8} fill="#e0b24a" at={2} />
          <Shape tag="circle" cx={150} cy={56} r={3.2} fill="none" at={2.1} />
        </g>
      </svg>
    </div>
  );
}
