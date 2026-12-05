"use client";

import { useEffect, useState } from "react";
import { GitHub, LinkedIn } from "./icons";
import ThemeToggle from "./ThemeToggle";

const SECTIONS = [
  { id: "about", label: "about" },
  { id: "exp", label: "exp." },
  { id: "projects", label: "projects" },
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
    // Highlights whichever section crosses a line 30% down the viewport. The last section is short,
    // so it may never reach that line; reaching the bottom of the page highlights it instead.
    const onLine = new Set<string>();
    const update = () => {
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      if (atEnd) return setActive(SECTIONS[SECTIONS.length - 1].id);
      // Between sections nothing is on the line, so the last highlight stays.
      for (const { id } of [...SECTIONS].reverse()) {
        if (onLine.has(id)) return setActive(id);
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) onLine.add(entry.target.id);
          else onLine.delete(entry.target.id);
        }
        update();
      },
      { rootMargin: "-30% 0px -70% 0px" },
    );
    for (const { id } of SECTIONS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <nav className="sticky top-0 z-10 flex flex-row flex-wrap items-center gap-x-5 gap-y-2.5 bg-paper p-4 pt-2 lg:static lg:bg-transparent">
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
      {/* A divider on phones; in the narrow desktop sidebar it breaks the icons onto their own row. */}
      <span aria-hidden="true" className="h-4 w-px bg-rule lg:h-0 lg:basis-full" />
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
