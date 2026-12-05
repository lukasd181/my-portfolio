"use client";

import { Moon, Sun } from "./icons";

const ThemeToggle = () => {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // Storage can be blocked (private mode); the toggle still works for this visit.
    }
  };

  // Both icons render and CSS picks one, so server and client markup always match.
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="cursor-pointer hover:text-accent"
    >
      <span className="dark:hidden">
        <Moon />
      </span>
      <span className="hidden dark:inline">
        <Sun />
      </span>
    </button>
  );
};

export default ThemeToggle;
