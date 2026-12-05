import { Gaegu } from "next/font/google";

// Crayon handwriting for the undo buttons. Declared here rather than in the layout, so its
// @font-face rules ship with the lazily loaded effect chunks instead of every page's CSS.
const gaegu = Gaegu({ subsets: ["latin"], weight: "700", preload: false });

const ARROW = `<svg class="oops-arrow" viewBox="0 0 100 100" aria-hidden="true"><path d="M78 34 C 68 14, 34 10, 20 32 C 6 56, 24 88, 52 88 C 74 88, 88 72, 86 52"/><path d="M62 30 L 80 36 L 86 16"/></svg>`;
const UNDERLINE = `<svg class="oops-line" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M2 6 Q 15 2, 28 6 T 54 6 T 80 5 T 98 6"/></svg>`;

// Starts fetching the handwriting, so it's ready by the time a button appears.
export const loadHandwriting = () => document.fonts.load(`700 32px ${gaegu.style.fontFamily}`);

// A wobbly handwritten undo button (`.oops` in globals.css), faded in and focused.
export function undoButton(label: string, onClick: () => void, className = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `oops ${className}`;
  button.style.fontFamily = gaegu.style.fontFamily;
  button.setAttribute("aria-label", label);
  button.innerHTML = `${ARROW}${label}${UNDERLINE}`;
  button.addEventListener("click", onClick);
  document.body.append(button);
  button.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
  button.focus({ preventScroll: true });
  return button;
}
