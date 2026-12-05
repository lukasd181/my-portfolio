"use client";

import { useEffect, useState } from "react";
import { GitHub, LinkedIn } from "./icons";
import ThemeToggle from "./ThemeToggle";

const SECTIONS = [
  { id: "about", label: "about" },
  { id: "exp", label: "exp." },
];

const SOCIALS = [
  {
    href: "https://www.linkedin.com/in/hungduonggia",
    label: "LinkedIn",
    Icon: LinkedIn,
  },
  { href: "https://github.com/lukasd181", label: "GitHub", Icon: GitHub },
];

const NavBar = () => {
  // Starts empty: the server can't know the restored scroll position, so guessing "about" would flash on refresh.
  const [active, setActive] = useState<string>();

  useEffect(() => {
    // Highlights whichever section crosses a line 30% down the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -70% 0px" },
    );
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-10 flex flex-row items-center gap-5 bg-paper p-4 pt-2 lg:static lg:bg-transparent">
      {SECTIONS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => document.getElementById(id)?.scrollIntoView()}
          aria-current={active === id}
          className={`cursor-pointer font-medium underline-offset-4 hover:underline ${active === id ? "text-accent" : ""}`}
        >
          {label}
        </button>
      ))}
      <span aria-hidden="true" className="h-4 w-px bg-rule" />
      {SOCIALS.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="hover:text-accent"
        >
          <Icon />
        </a>
      ))}
      <ThemeToggle />
    </nav>
  );
};

export default NavBar;
