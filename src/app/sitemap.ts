import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { tours } from "@/data/tours";
import { services } from "@/data/services";
import { articles } from "@/data/articles";
import { destinations } from "@/data/destinations";

export const dynamic = "force-static";

const staticPaths = [
  "",
  "tours",
  "golden-triangle",
  "day-tours",
  "experiences",
  "destinations",
  "gallery",
  "journal",
  "services",
  "ai-trip-planner",
  "about",
  "contact",
  "faqs",
  "terms",
  "privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...destinations.map((d) => `destinations/${d.id}`),
    ...tours.map((t) => `tours/${t.slug}`),
    ...services.map((s) => `services/${s.slug}`),
    ...articles.map((a) => `journal/${a.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}/${p ? `${p}/` : ""}` }));
}
