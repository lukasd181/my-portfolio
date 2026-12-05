"use client";

import { useEffect, useRef } from "react";
import { mountWhenIdle } from "@/lib/idle";

// A small anime-style flame after a section heading, with a warm glow that lights the text around it
// on the dark page. Its WebGL code is a separate chunk (src/lib/flame.ts), loaded once the page is idle.
const Flame = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLSpanElement>(null);

  useEffect(
    () =>
      mountWhenIdle(async () =>
        (await import("@/lib/flame")).mountFlame(canvas.current!, glow.current!),
      ),
    [],
  );

  return (
    // Dark mode only. While hidden it has no size, so flame.ts stops drawing until the page goes dark.
    // Only as tall as the heading's text; the flame rises above it, so toggling themes doesn't shift the page.
    <span data-flame aria-hidden="true" className="relative hidden h-4 w-5 dark:inline-block">
      {/* Positioned above the text (z-1) so its blend tints the words and paper beneath it. */}
      <span
        ref={glow}
        className="fire-glow pointer-events-none absolute top-1/2 left-1/2 z-1 h-56 w-80 -translate-x-1/2 -translate-y-[38%]"
      />
      <canvas
        ref={canvas}
        className="absolute bottom-0 left-0 z-2 h-7 w-5 opacity-0 transition-opacity duration-700"
      />
    </span>
  );
};

export default Flame;
