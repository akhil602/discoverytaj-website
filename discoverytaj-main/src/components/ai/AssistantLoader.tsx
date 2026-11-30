"use client";

import dynamic from "next/dynamic";

const Assistant = dynamic(() => import("./Assistant").then((m) => m.Assistant), { ssr: false });

/** Defers the chat bundle until after hydration so it never blocks first paint. */
export function AssistantLoader() {
  return <Assistant />;
}
