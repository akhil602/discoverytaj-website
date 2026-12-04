"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { img, type ImageKey } from "@/config/images";

interface Props extends Omit<ImageProps, "src" | "alt" | "fill"> {
  name: ImageKey;
  alt?: string;
  className?: string;
  /** CSS object-position, e.g. "50% 30%" */
  focal?: string;
}

/** Image from the central registry, always `fill` + cover, with a graceful gradient fallback. */
export function SafeImage({ name, alt, className, focal, sizes = "(min-width: 1024px) 33vw, 100vw", priority, ...rest }: Props) {
  const asset = img(name);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt ?? asset.alt}
        className={cn("absolute inset-0 bg-gradient-to-br from-surface-2 via-surface to-surface-2", className)}
      />
    );
  }

  return (
    <Image
      src={asset.src}
      alt={alt ?? asset.alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      onError={() => setFailed(true)}
      className={cn("object-cover", className)}
      style={focal ? { objectPosition: focal } : undefined}
      {...rest}
    />
  );
}
