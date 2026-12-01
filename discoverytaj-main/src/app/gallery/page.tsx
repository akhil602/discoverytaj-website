import type { Metadata } from "next";
import { images, type ImageKey } from "@/config/images";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/primitives";
import { Gallery } from "@/components/tours/Gallery";
import { FinalCTA } from "@/components/sections/FinalCTA";
import Link from "@/components/common/Link";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of the Taj Mahal, Delhi, Jaipur, Rajasthan, Ladakh and the wildlife parks we travel to.",
};

// Skip the illustration-style and utility images; keep real places.
const keys = (Object.keys(images) as ImageKey[]).filter((k) => !/^(why-|car-)/.test(k));

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title={<>India, <span className="italic text-gold">in pictures</span></>}
        lead="Tap any photograph to see it larger. Use the arrow keys to move between them."
        crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <Section>
        <div className="container-x">
          <Gallery keys={keys} title="Photo gallery" />
          <p className="mt-10 text-sm text-muted">
            Every photograph is credited to its photographer on our{" "}
            <Link href="/credits/" className="text-gold underline underline-offset-4">
              credits page
            </Link>
            .
          </p>
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
