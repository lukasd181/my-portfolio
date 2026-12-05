"use client";

import { useEffect, useRef } from "react";

// The HTML version of tentabrobpy's Squigglevision shader (CC0, godotshaders.com/shader/squigglevision):
// noise displaces each pixel and jumps to a new pattern 6 times a second. Elements opt in with `squiggle`.
const SquiggleFilter = () => {
  const noise = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seed = 1;
    const id = setInterval(() => {
      seed = (seed % 60) + 1;
      noise.current?.setAttribute("seed", String(seed));
    }, 1000 / 6);
    return () => clearInterval(id);
  }, []);

  return (
    <svg aria-hidden="true" className="absolute size-0">
      <filter id="squiggle" x="-10%" y="-25%" width="120%" height="150%">
        <feTurbulence ref={noise} type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed="1" />
        <feDisplacementMap in="SourceGraphic" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
};

export default SquiggleFilter;
