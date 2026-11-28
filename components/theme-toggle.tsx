"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("jrp-theme", dark ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white/[0.06] px-4 text-xs font-medium text-slate-200 transition-colors hover:bg-sky-300/10 hover:text-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
    >
      <Moon aria-hidden="true" className="size-[17px] dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-[17px] dark:block" />
      <span className="dark:hidden">Modo oscuro</span>
      <span className="hidden dark:inline">Modo claro</span>
    </button>
  );
}

