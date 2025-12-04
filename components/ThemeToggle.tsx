"use client";

import { useTheme } from "../context/ThemeContext";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-full border border-slate-200/60 dark:border-slate-700/70 px-3 py-1.5 text-sm bg-white/50 dark:bg-slate-900/50 shadow-sm shadow-black/10 hover:border-blue-500/70 hover:text-blue-500 dark:hover:text-blue-300 transition"
    >
      {theme === "light" ? "🌙 Escuro" : "🌞 Claro"}
    </button>
  );
}
