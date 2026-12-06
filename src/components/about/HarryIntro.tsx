"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Falls from above, lands hard, rebounds twice and settles: the hammer blow. */
const SLAM = {
  initial: { opacity: 0, y: -180, scale: 1.45, rotate: -3 },
  animate: { opacity: [0, 1, 1, 1, 1], y: [-180, 0, -14, 0, 0], scale: [1.45, 0.95, 1.02, 0.995, 1], rotate: [-3, 0.6, -0.3, 0, 0] },
  transition: { duration: 0.95, times: [0, 0.42, 0.62, 0.8, 1], ease: "easeOut" as const },
};

/** Runs once, when the block first scrolls into view. */
function Slam({ children, className, impact = false, delay = 0 }: { children: ReactNode; className?: string; impact?: boolean; delay?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="rest"
      whileInView="hit"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.div
        variants={{ rest: SLAM.initial, hit: { ...SLAM.animate, transition: { ...SLAM.transition, delay } } }}
        className="relative"
      >
        {children}
        {impact && (
          <>
            {[0, 1].map((i) => (
              <motion.span
                key={i}
                aria-hidden
                className="pointer-events-none absolute inset-x-[6%] bottom-0 h-6 rounded-[50%] border-2 border-gold/60"
                variants={{ rest: { opacity: 0, scale: 0.3 }, hit: { opacity: [0, 0.9, 0], scale: [0.3, 1.5 + i * 0.4, 1.9 + i * 0.5], transition: { duration: 0.8, delay: delay + 0.38 + i * 0.12, ease: "easeOut" } } }}
              />
            ))}
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

export function HarryIntro() {
  return (
    <section aria-labelledby="harry-name" className="overflow-x-clip py-12 sm:py-16 lg:py-20">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Slam impact className="mx-auto w-full max-w-[17rem] pb-6 sm:max-w-[20rem]">
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 rounded-t-[999px] rounded-b-3xl border border-gold/30" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl border border-gold/50 bg-surface shadow-e3">
              <Image
                loader={({ width }) => (width <= 640 ? "/images/harry-w640.webp" : "/images/harry-w1200.webp")}
                src="/images/harry.webp"
                alt="Hariom Sharma, founder of Discovery Taj, in a Discovery Taj polo shirt"
                fill
                sizes="(min-width: 640px) 20rem, 17rem"
                className="object-cover object-top"
              />
            </div>
            <div className="absolute -bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-xl border border-gold/40 bg-bg/95 px-5 py-3 text-center shadow-e2 backdrop-blur">
              <h2 id="harry-name" className="font-display text-2xl">Hariom Sharma</h2>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">Founder &middot; Discovery Taj</p>
            </div>
          </div>
        </Slam>

        <Slam delay={0.55} className="min-w-0">
          <div className="rounded-2xl border border-line bg-surface p-7 shadow-e3 sm:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-gold">Meet the man behind it</p>
            <p className="mt-4 font-display text-[1.75rem] leading-snug sm:text-4xl">
              A tour executive who learned India one city at a time, and built the company he wished he could send his guests to.
            </p>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
              Hariom Sharma founded Discovery Taj in Agra with his business partner, after friends and colleagues kept urging him to start a company of his own. Today he leads a team in Agra with an associate office in Adelaide, Australia, and welcomes back repeat guests from all over the world.
            </p>
          </div>
        </Slam>
      </div>
    </section>
  );
}