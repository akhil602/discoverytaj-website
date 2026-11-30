import { cn } from "@/lib/cn";
import type { ImageKey } from "@/config/images";
import { SafeImage } from "./SafeImage";

/** Scales every `NNvw` in a `sizes` string, so a strip that fills only part of the frame requests a proportionally smaller file. */
function scaleSizes(sizes: string | undefined, factor: number) {
  if (!sizes) return sizes;
  return sizes.replace(/(\d+(?:\.\d+)?)vw/g, (_, n) => `${Math.max(1, Math.round(Number(n) * factor))}vw`);
}

export interface CollagePhoto {
  name: ImageKey;
  alt?: string;
  /** CSS object-position, e.g. "50% 30%" */
  focal?: string;
}

interface Props {
  photos: CollagePhoto[];
  /** Horizontal shear of each seam, as % of container width (top edge leans right of bottom edge). */
  slant?: number;
  /** Visible gap between photos, as % of container width. */
  gap?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Colour showing through the seams. */
  seamClassName?: string;
}

/**
 * Photos sliced into side-by-side parallelograms that share one diagonal seam angle.
 * Each photo is laid out inside its own strip (not cropped out of a full-size frame), so its focal point stays visible.
 */
export function DiagonalCollage({ photos, slant = 16, gap = 1.1, sizes, priority, className, seamClassName = "bg-gold" }: Props) {
  const n = photos.length;
  const step = 100 / n;
  return (
    <div className={cn("group/collage relative isolate overflow-hidden", seamClassName, className)}>
      {photos.map((p, j) => {
        const first = j === 0;
        const last = j === n - 1;
        const tl = first ? 0 : j * step + slant / 2 + gap / 2;
        const bl = first ? 0 : j * step - slant / 2 + gap / 2;
        const tr = last ? 100 : (j + 1) * step + slant / 2 - gap / 2;
        const br = last ? 100 : (j + 1) * step - slant / 2 - gap / 2;
        const lo = Math.max(0, Math.min(tl, bl));
        const hi = Math.min(100, Math.max(tr, br));
        return (
          <div
            key={p.name}
            aria-hidden={p.alt === ""}
            className="absolute inset-0"
            style={{ clipPath: `polygon(${tl}% 0, ${tr}% 0, ${br}% 100%, ${bl}% 100%)` }}
          >
            <div className="absolute inset-y-0 overflow-hidden" style={{ left: `${lo}%`, width: `${hi - lo}%` }}>
              <SafeImage
                name={p.name}
                alt={p.alt}
                focal={p.focal}
                sizes={scaleSizes(sizes, Math.min(1, (hi - lo) / 100 + 0.05))}
                priority={priority && first}
                className="transition-transform duration-[1400ms] [transition-timing-function:var(--ease-out-expo)] group-hover/collage:scale-[1.07]"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
