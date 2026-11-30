import type { Metadata } from "next";
import { images } from "@/config/images";
import { PageHeader } from "@/components/common/PageHeader";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  const list = Object.entries(images);
  return (
    <>
      <PageHeader
        eyebrow="Credits"
        title={<>Photo <span className="italic text-gold">credits</span></>}
        lead="All photographs are from Wikimedia Commons under the licences shown. Images may have been resized or cropped."
        crumbs={[{ label: "Home", href: "/" }, { label: "Photo credits" }]}
      />
      <div className="container-x max-w-4xl py-14 sm:py-20">
        <ul className="divide-y divide-line border-y border-line">
          {list.map(([key, a]) => (
            <li key={key} className="grid gap-1 py-4 sm:grid-cols-[1.4fr_1fr_auto] sm:items-center sm:gap-6">
              <span>{a.alt}</span>
              <span className="text-sm text-muted">{a.credit.author}</span>
              <a href={a.credit.page} target="_blank" rel="noopener noreferrer" className="text-sm text-gold underline underline-offset-4">
                {a.credit.license}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
