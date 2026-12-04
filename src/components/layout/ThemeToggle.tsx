"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { setTheme, useTheme } from "@/lib/theme";

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme();
  const toggle = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      className={cn("relative grid size-11 place-items-center rounded-full text-current transition-colors hover:bg-fg/10", className)}
    >
      <Sun aria-hidden className={cn("absolute size-5 transition-[transform,opacity] duration-200 ease-out", theme === "dark" ? "scale-100 opacity-100" : "scale-50 opacity-0")} />
      <Moon aria-hidden className={cn("absolute size-5 transition-[transform,opacity] duration-200 ease-out", theme === "light" ? "scale-100 opacity-100" : "scale-50 opacity-0")} />
    </button>
  );
}
