"use client";

import { useRef, type ReactNode } from "react";
import { useVisibleFlag } from "@/hooks/useVisibleFlag";

/** Wrapper that pauses descendant CSS animations while it is offscreen. */
export function VisibilityGate({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useVisibleFlag(ref);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
