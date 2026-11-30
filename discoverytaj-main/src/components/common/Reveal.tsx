import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Scroll-reveal driven by CSS (`animation-timeline: view()`, see globals.css `.reveal`).
 * Content is visible in the server HTML and without JavaScript, so it never delays first paint.
 * Browsers without scroll-driven animations simply show the content. Reduced motion disables it.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}

/** Kept for API compatibility: each `StaggerItem` reveals as it enters, giving a natural stagger. */
export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("reveal", className)}>{children}</div>;
}
