"use client";

import { useEffect } from "react";
import Link from "@/components/common/Link";

/** Sent from a retired URL: moves the visitor on at once and, without JavaScript, still offers the link. */
export function RedirectNotice({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
        <h1 className="font-display text-h2">This page has moved</h1>
        <p className="mt-4 text-muted">Taking you to the right place now.</p>
        <Link href={to} className="mt-6 inline-flex min-h-11 items-center text-gold underline underline-offset-4">
          Continue
        </Link>
      </div>
    </div>
  );
}
