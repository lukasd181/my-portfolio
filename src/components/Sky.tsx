"use client";

import { useEffect, useRef } from "react";
import { mountWhenIdle } from "@/lib/idle";

// The painted light-mode sky. Its WebGL code is a separate chunk (src/lib/sky.ts), loaded once
// the page is idle; until then the page's plain sky color shows through.
const Sky = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(
    () => mountWhenIdle(async () => (await import("@/lib/sky")).mountSky(ref.current!)),
    [],
  );

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full opacity-0 transition-opacity duration-700 dark:hidden"
    />
  );
};

export default Sky;
