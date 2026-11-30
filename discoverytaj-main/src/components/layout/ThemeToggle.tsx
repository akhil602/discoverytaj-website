"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";

type Theme = "dark" | "light";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}
const getSnapshot = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");
const getServerSnapshot = (): Theme => "dark";

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("dt-theme", next);
    } catch {
      /* storage unavailable: theme still applies for this session */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className={cn("relative grid size-11 place-items-center rounded-full text-current transition-colors hover:bg-fg/10", className)}
    >
      <Sun aria-hidden className={cn("absolute size-5 transition-all duration-300", theme === "dark" ? "scale-100 opacity-100" : "scale-50 opacity-0")} />
      <Moon aria-hidden className={cn("absolute size-5 transition-all duration-300", theme === "light" ? "scale-100 opacity-100" : "scale-50 opacity-0")} />
    </button>
  );
}
