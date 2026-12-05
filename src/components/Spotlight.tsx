"use client";

import { useEffect, useRef } from "react";

// Moves the glow drawn by the `spotlight` utility in globals.css to the cursor.
const Spotlight = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      ref.current?.style.setProperty("--x", `${e.clientX}px`);
      ref.current?.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div ref={ref} aria-hidden="true" className="spotlight" />;
};

export default Spotlight;
