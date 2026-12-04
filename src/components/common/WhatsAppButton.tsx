"use client";

import { usePathname } from "next/navigation";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/** Floating WhatsApp shortcut, bottom-left. Opens a WhatsApp chat with the business number in a new tab. */
export function WhatsAppButton() {
  const pathname = usePathname();
  // Tour pages show a sticky booking bar on small screens; sit above it there.
  const onTourPage = /^\/tours\/[^/]+\/?$/.test(pathname);
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello ${site.name}, I would like to enquire about a tour.`)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className={cn(
        "fixed left-4 z-50 grid size-12 place-items-center sm:size-14 rounded-full bg-[#25D366] text-white shadow-e3 transition-transform duration-300 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:left-6",
        onTourPage ? "bottom-24 lg:bottom-6" : "bottom-5 sm:bottom-6",
      )}
    >
      <svg viewBox="0 0 32 32" aria-hidden className="size-8" fill="currentColor">
        <path d="M16.04 3C8.84 3 3 8.83 3 16.02c0 2.3.6 4.54 1.74 6.51L3 29l6.65-1.7a13 13 0 0 0 6.39 1.63h.01C23.24 28.93 29 23.1 29 15.91 29 12.43 27.65 9.16 25.2 6.7A12.9 12.9 0 0 0 16.04 3Zm0 23.7h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.23-3.95 1.01 1.06-3.85-.26-.4a10.77 10.77 0 0 1-1.65-5.74c0-5.97 4.87-10.82 10.86-10.82 2.9 0 5.62 1.12 7.67 3.17a10.74 10.74 0 0 1 3.17 7.66c0 5.97-4.87 10.7-10.99 10.7Zm5.95-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.74.17-.22.33-.85 1.06-1.04 1.28-.19.22-.38.25-.7.08-.33-.16-1.38-.51-2.63-1.62-.97-.87-1.62-1.93-1.81-2.26-.19-.33-.02-.5.14-.67.15-.15.33-.38.5-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.58-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.58.08-.88.41-.3.33-1.15 1.12-1.15 2.74 0 1.61 1.18 3.17 1.34 3.39.16.22 2.32 3.54 5.62 4.96.79.34 1.4.54 1.88.69.79.25 1.5.22 2.07.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.13-.3-.22-.63-.38Z" />
      </svg>
    </a>
  );
}
