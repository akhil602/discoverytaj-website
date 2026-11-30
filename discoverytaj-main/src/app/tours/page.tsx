import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { ToursExplorer } from "@/components/tours/ToursExplorer";

export const metadata: Metadata = {
  title: "Tours",
  description: "Browse Golden Triangle, day, city, spiritual and private tours across Agra, Delhi, Jaipur, Fatehpur Sikri and Mathura & Vrindavan.",
};

export default function ToursPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tours"
        title={<>Find the journey that <span className="italic text-gold">fits you</span></>}
        lead="Filter by destination, duration, style and price. Every tour is private and can be customised."
        crumbs={[{ label: "Home", href: "/" }, { label: "Tours" }]}
      />
      <div className="container-x py-12 sm:py-16">
        <ToursExplorer />
      </div>
    </>
  );
}
