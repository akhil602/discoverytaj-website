/**
 * Static-export image loader. `public/images/<name>.webp` is the full-size file;
 * `<name>-w640.webp` and `<name>-w1200.webp` are pre-generated smaller variants.
 * next/image calls this per requested width to build `srcset`, so phones download small files.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/images/") || !src.endsWith(".webp")) return src;
  const base = src.slice(0, -".webp".length);
  if (width <= 640) return `${base}-w640.webp`;
  if (width <= 1200) return `${base}-w1200.webp`;
  return src;
}
