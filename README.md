# hung duong

> /hung zuong/ *n.* — 1. a software engineer. 2. a martial arts enthusiast.

My personal portfolio: a single page with an About section, my work experience, and a link to my resume. The design is styled like a dictionary entry: quiet, type-driven, warm off-white paper with one orange accent, and a dark mode.

Built with [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript, and [Tailwind CSS](https://tailwindcss.com) v4. No other runtime dependencies.

## Features

- **Dark mode** that follows the system setting by default, remembers a manual choice, and doesn't flash light on load (a small inline script sets the theme before the page paints).
- **Scroll-aware nav** that highlights the section on screen, using an `IntersectionObserver`.
- **Cursor spotlight**: a soft glow that follows the mouse. Hidden on touch screens.
- **Server-rendered and static**: all content is in the HTML, so search engines and link previews can read it.
- **Accessible basics**: visible focus rings, labeled icon links, `aria-current` on the nav, and smooth scrolling that turns off when the system asks for reduced motion.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Script          | What it does                         |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the dev server (Turbopack)     |
| `npm run build` | Build for production                 |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

## Project structure

```
public/
  hung-duong-resume.pdf    resume linked from the Experience section
src/
  app/
    layout.tsx             fonts, metadata, theme script, sidebar + main layout
    page.tsx               the home page: About + Experience
    globals.css            color tokens (light and dark), fonts, spotlight, base styles
  components/
    NameBanner.tsx         the dictionary-entry header
    NavBar.tsx             section links, social links, theme toggle (client)
    ThemeToggle.tsx        dark mode button (client)
    Spotlight.tsx          cursor glow (client)
    AboutMe.tsx            About section
    Experience.tsx         job list and resume link
    icons.tsx              inline SVG icons
```

Everything is a server component except the three marked *client*, which need the browser for scrolling, the theme, and the mouse.

## Editing content

| To change…                  | Edit                                                      |
| --------------------------- | --------------------------------------------------------- |
| Name, pronunciation, definitions | `src/components/NameBanner.tsx`                      |
| About text                  | `src/components/AboutMe.tsx`                              |
| Jobs                        | the `jobs` array at the top of `src/components/Experience.tsx` |
| Resume                      | replace `public/hung-duong-resume.pdf` (keep the file name, or update the link in `Experience.tsx`) |
| LinkedIn / GitHub links     | the `SOCIALS` array in `src/components/NavBar.tsx`        |
| Page title and description  | `metadata` in `src/app/layout.tsx`                        |

To add a section, give it an `id` and a `scroll-mt-16 lg:scroll-mt-12` class (so it isn't hidden under the sticky nav), render it in `src/app/page.tsx`, and add `{ id, label }` to `SECTIONS` in `NavBar.tsx`.

## Design

**Colors** are CSS variables in `src/app/globals.css`, defined once for light mode (`:root`) and once for dark mode (`.dark`). Change the palette there and every component follows.

| Token         | Light     | Dark      | Used for                     |
| ------------- | --------- | --------- | ---------------------------- |
| `--paper`     | `#faf9f6` | `#161514` | background                   |
| `--ink`       | `#1c1917` | `#e7e5e4` | text                         |
| `--muted`     | `#6b6560` | `#a8a29e` | dates, labels, tech stacks   |
| `--rule`      | `#e7e5e4` | `#2e2b29` | dividers                     |
| `--accent`    | `#c2410c` | `#fb923c` | active nav item, links, text selection |
| `--spotlight` | accent at 8% | accent at 7% | cursor glow             |

In components, use them as Tailwind classes: `bg-paper`, `text-ink`, `text-muted`, `border-rule`, `text-accent`.

**Type**: [Newsreader](https://fonts.google.com/specimen/Newsreader) (serif) for the name and dictionary details, [Geist](https://vercel.com/font) (sans) for body text, and the system monospace font for dates and tech stacks. Fonts load through `next/font`, so they're self-hosted with no layout shift. Newsreader is loaded at a single weight to keep the download small.

**Dark mode** is a `dark` class on `<html>`. Style for it with Tailwind's `dark:` prefix; it's wired to that class rather than to the system setting, so the toggle can override the system.

**Spotlight**: to make the glow stronger or softer, change the two `--spotlight` values. To change its size, edit `600px` in the `spotlight` utility in `globals.css`.

## Deployment

It's a standard Next.js app, and every page builds to static HTML. Deploy it to [Vercel](https://vercel.com/new) by importing the repo, or run `npm run build && npm run start` on any host with Node.js.
