import { cn } from "@/lib/cn";

/**
 * TripAdvisor-style owl mark. This is a simplified stand-in drawn in SVG: swap in the official
 * logo asset from TripAdvisor's brand guidelines for production use.
 */
export function TripAdvisorMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cn("size-6 shrink-0", className)}>
      <circle cx="32" cy="32" r="32" fill="#34E0A1" />
      <circle cx="21" cy="33" r="11" fill="#fff" />
      <circle cx="43" cy="33" r="11" fill="#fff" />
      <circle cx="21" cy="33" r="6.5" fill="#000" />
      <circle cx="43" cy="33" r="6.5" fill="#000" />
      <circle cx="21" cy="33" r="2.5" fill="#fff" />
      <circle cx="43" cy="33" r="2.5" fill="#fff" />
      <path d="M32 40l-4.5 6h9z" fill="#000" />
      <path d="M8 26c5-8 13-12 24-12s19 4 24 12" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function TripAdvisorLogo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-semibold tracking-tight", className)}>
      <TripAdvisorMark className={markClassName} />
      <span>Tripadvisor</span>
    </span>
  );
}
