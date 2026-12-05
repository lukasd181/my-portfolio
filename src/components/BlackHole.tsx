"use client";

import { useEffect, useRef } from "react";
import { mountWhenIdle } from "@/lib/idle";

// The swallow (and deep space) only load when someone shows interest in the hole.
let swallowModule: Promise<typeof import("@/lib/swallow")> | null = null;
const loadSwallow = () => (swallowModule ??= import("@/lib/swallow"));

// The hole's WebGL code is a separate chunk (src/lib/blackHole.ts), loaded once the page is idle.
const BlackHole = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const hovered = useRef(false);

  useEffect(
    () =>
      mountWhenIdle(async () =>
        (await import("@/lib/blackHole")).mountBlackHole(ref.current!, () => hovered.current),
      ),
    [],
  );

  const swallow = async () => {
    const r = ref.current!.getBoundingClientRect();
    const { swallow } = await loadSwallow();
    swallow({ x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width });
  };

  return (
    <div data-black-hole className="flex justify-center py-4 lg:py-8">
      <button
        type="button"
        aria-label="A black hole"
        onClick={swallow}
        onPointerEnter={() => { hovered.current = true; loadSwallow(); }}
        onPointerLeave={() => { hovered.current = false; }}
        onFocus={loadSwallow}
        className="size-44 cursor-pointer rounded-full transition-transform duration-500 hover:scale-110 lg:size-52"
      >
        <canvas ref={ref} className="size-full opacity-0 transition-opacity duration-500" />
      </button>
    </div>
  );
};

export default BlackHole;
