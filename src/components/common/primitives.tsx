"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { Star } from "lucide-react";
import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import { useVisibleFlag } from "@/hooks/useVisibleFlag";
import { cn } from "@/lib/cn";

export function Badge({ children, className, tone = "neutral" }: { children: ReactNode; className?: string; tone?: "neutral" | "gold" | "ai" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        tone === "neutral" && "border border-line bg-fg/5 text-muted",
        tone === "gold" && "border border-gold/40 bg-gold/10 text-gold",
        tone === "ai" && "border border-indigo/40 bg-indigo/10 text-indigo",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Rating({ value, reviews, className }: { value: number; reviews?: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 text-sm", className)}
      aria-label={`Rated ${value} out of 5${reviews ? ` from ${reviews} demo reviews` : ""}`}
    >
      <Star aria-hidden className="size-4 fill-gold text-gold" />
      <span className="tabular font-medium">{value.toFixed(1)}</span>
      {reviews !== undefined && <span className="text-muted">({reviews.toLocaleString("en-US")})</span>}
    </span>
  );
}

export function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          aria-hidden
          className={cn("size-4", value >= i - 0.25 ? "fill-gold text-gold" : value >= i - 0.75 ? "fill-gold/50 text-gold" : "text-line-strong")}
        />
      ))}
    </span>
  );
}

export function Counter({
  to,
  suffix = "",
  prefix = "",
  className,
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (v: number) =>
      `${prefix}${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
    if (reduce) {
      el.textContent = fmt(to);
      return;
    }
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => (el.textContent = fmt(v)) });
    return () => c.stop();
  }, [inView, reduce, to, prefix, suffix, decimals]);

  return (
    <span ref={ref} className={cn("tabular", className)}>
      {prefix}
      {to.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export function Marquee({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useVisibleFlag(ref);
  return (
    <div
      ref={ref}
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]",
        className,
      )}
    >
      <div className="flex min-w-max shrink-0 animate-marquee items-center gap-12 pr-12 group-hover:[animation-play-state:paused]">
        {children}
        <span className="contents" aria-hidden>
          {children}
        </span>
      </div>
    </div>
  );
}

/** Card with a cursor-follow gold glow. The glow animates opacity only. */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      onPointerMove={onMove}
      className={cn(
        "spotlight rounded-lg border border-line bg-surface shadow-e1 transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-e2",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("skeleton", className)} />;
}

export function AuroraBackground({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useVisibleFlag(ref);
  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute -left-1/4 -top-1/3 size-[70vmax] animate-aurora rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--gold)_26%,transparent),transparent)] opacity-70" />
      <div className="absolute -right-1/4 top-0 size-[60vmax] animate-aurora rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--indigo)_28%,transparent),transparent)] opacity-70 [animation-delay:-6s] [animation-direction:alternate-reverse]" />
      <div className="absolute bottom-[-30%] left-1/4 size-[55vmax] animate-aurora rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--rose)_20%,transparent),transparent)] opacity-60 [animation-delay:-11s]" />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="mb-4 text-xs font-medium uppercase tracking-[0.22em] text-gold">{eyebrow}</p>}
      <Tag className={cn("font-display", Tag === "h1" ? "text-h1" : "text-h2")}>{title}</Tag>
      {lead && <p className={cn("mt-5 max-w-[60ch] text-lg text-muted", align === "center" && "mx-auto")}>{lead}</p>}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  tone = "base",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "base" | "raised";
}) {
  return (
    <section
      id={id}
      className={cn("relative py-20 sm:py-28", tone === "raised" && "bg-surface/50", className)}
    >
      {children}
    </section>
  );
}

export function SocialIcon({ name, className }: { name: string; className?: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: cn("size-5", className),
    "aria-hidden": true,
  };
  switch (name) {
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5A.5.5 0 0 1 14 8Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M8 10.5V16M8 7.8v.2M12 16v-5.5M12 13c0-1.7 1-2.5 2.3-2.5S16 11.3 16 13v3" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 4l16 16M20 4 4 20" />
        </svg>
      );
  }
}
