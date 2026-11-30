import Link from "@/components/common/Link";
import { cn } from "@/lib/cn";
import { site } from "@/config/site";

/**
 * Official Discovery Taj logo (public/brand/*.png, derived pixel-for-pixel from the supplied artwork).
 * Orange mark + text are unchanged; only the navy text becomes cream on the dark theme for contrast.
 * `className` sizes the image height (e.g. "h-12"); width follows the original 1469:393 aspect ratio.
 */
export function Logo({ className }: { className?: string }) {
  const img = "w-auto max-w-none select-none";
  return (
    <Link href="/" aria-label={`${site.name} home`} className="inline-flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-dark.png" alt={`${site.name} — Live | Travel | Experience`} width={1469} height={393} decoding="async" className={cn(img, "logo-on-dark h-11 sm:h-12", className)} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo-light.png" alt="" aria-hidden width={1469} height={393} decoding="async" className={cn(img, "logo-on-light h-11 sm:h-12", className)} />
    </Link>
  );
}
