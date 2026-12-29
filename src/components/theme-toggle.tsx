"use client";

import { FiMoon, FiSun } from "react-icons/fi";

export function ThemeToggle() {
  const toggleTheme = () => {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage access errors in restricted browsing modes.
    }
  };

  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      title="Toggle light / dark mode"
      onClick={toggleTheme}
      className="theme-toggle-btn"
    >
      <span className="theme-icon-dark items-center" aria-hidden="true">
        <FiMoon className="h-4 w-4" />
      </span>
      <span className="theme-icon-light items-center" aria-hidden="true">
        <FiSun className="h-4 w-4" />
      </span>
      <span className="theme-label-dark">Dark</span>
      <span className="theme-label-light">Light</span>
    </button>
  );
}
