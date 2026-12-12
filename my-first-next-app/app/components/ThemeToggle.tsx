"use client";

import { useTheme } from "./ThemeProvider";

// Day17: Dark mode toggle button
export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="text-xl hover:scale-110 transition-transform"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
