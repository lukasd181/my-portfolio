"use client";

import { useEffect, useRef } from "react";

// The HTML version of tentabrobpy's Squigglevision shader (CC0, godotshaders.com/shader/squigglevision):
// noise displaces each pixel and jumps to a new pattern 6 times a second.
// Lines and icons opt in with `squiggle`. Text uses `squiggle-text`: broader, single-octave noise and
// a smaller push, so whole letters wobble instead of fine noise chewing up their edges.
const SquiggleFilter = () => {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seed = 1;
    const id = setInterval(() => {
      seed = (seed % 60) + 1;
      svg.current?.querySelectorAll("feTurbulence").forEach((noise) => noise.setAttribute("seed", String(seed)));
    }, 1000 / 6);
    return () => clearInterval(id);
  }, []);

  return (
    <svg ref={svg} aria-hidden="true" className="absolute size-0">
      <filter id="squiggle" x="-10%" y="-25%" width="120%" height="150%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed="1" />
        <feDisplacementMap in="SourceGraphic" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="squiggle-text" x="-5%" y="-20%" width="110%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={1} seed="1" />
        <feDisplacementMap in="SourceGraphic" scale="2" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
};

export default SquiggleFilter;
