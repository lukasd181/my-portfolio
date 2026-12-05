import { mountDeepSpace } from "./deepSpace";
import { mountFlame } from "./flame";
import { createRenderer } from "./gl";
import { loadHandwriting, undoButton } from "./undoButton";

type Hole = { x: number; y: number; size: number };

type Word = { text: string; rect: DOMRect; style: CSSStyleDeclaration };

// The paper sheet, redrawn in WebGL and warped into the hole. Each pixel looks up where its paper
// came from: farther out (the hole has eaten everything inside `eaten`, and squeezes the rest
// inward) and turned back by a twist that is strongest near the hole, which draws spiral arms.
const PAPER = `precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform vec2 uHole;   // CSS px, y down
uniform vec4 uRect;   // the sheet: left, top, right, bottom in CSS px
uniform vec3 uPull;   // x: eaten radius, y: inward squeeze, z: twist
uniform vec3 uPaper;
uniform vec3 uLine;
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 d = p - uHole;
  float r = max(length(d), 0.001);
  float from = r * (1.0 + uPull.y) + uPull.x;
  float a = atan(d.y, d.x) - uPull.z / (1.0 + r / 220.0);
  vec2 s = uHole + vec2(cos(a), sin(a)) * from;
  float edge = min(min(s.x - uRect.x, uRect.z - s.x), min(s.y - uRect.y, uRect.w - s.y));
  float paper = smoothstep(-0.5, 0.5, edge);
  vec3 color = mix(uLine, uPaper, smoothstep(1.5, 2.5, edge));
  gl_FragColor = vec4(color * paper, paper);
}`;

// The black hole eats the page: the paper is dragged into it in a spiral, every word spirals in
// on top, then deep space opens outward from the hole and the hole collapses.
// There's no way back except reloading, via "oops. undo?".
export function swallow(hole: Hole) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sheet = document.querySelector<HTMLElement>("[data-sheet]");
  if (!sheet || document.documentElement.dataset.swallowed) return;
  document.documentElement.dataset.swallowed = "true";
  document.documentElement.style.overflow = "hidden";
  loadHandwriting(); // ready by the time "oops. undo?" shows

  const words = still ? [] : visibleWords(sheet);

  window.dispatchEvent(new CustomEvent("blackhole:swallow", {
    detail: { x: hole.x / innerWidth, y: 1 - hole.y / innerHeight, duration: 2400 },
  }));

  if (!still) pullPaper(sheet, hole);
  const stopFlying = still ? null : flyingWords(sheet, hole, words);
  sheet.classList.add("swallowed"); // hides the real page; the copies take its place

  const space = mountDeepSpace();
  const reach = Math.hypot(Math.max(hole.x, innerWidth - hole.x), Math.max(hole.y, innerHeight - hole.y));
  if (still) {
    space.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "forwards" });
  } else {
    // Space starts fully hidden and grows out of the hole with a soft edge. The mask's
    // radius is a registered property so the browser can animate it smoothly.
    try {
      CSS.registerProperty({ name: "--reach", syntax: "<length>", inherits: false, initialValue: "0px" });
    } catch {
      // Already registered, or unsupported: then the reveal just jumps instead of growing.
    }
    const mask = `radial-gradient(circle at ${hole.x}px ${hole.y}px, #000 var(--reach), transparent calc(var(--reach) + 140px))`;
    space.style.setProperty("mask-image", mask);
    space.style.setProperty("-webkit-mask-image", mask);
    const reveal = space.animate([{ "--reach": "-140px" }, { "--reach": `${reach}px` }], {
      duration: 1600, delay: 900, easing: "cubic-bezier(.6, 0, .85, .3)", fill: "both",
    });
    // The final radius only covers the window as it was at the click; drop the mask once space
    // has opened, so it fills the window at any size (e.g. after the window is made bigger).
    reveal.finished.then(() => {
      space.style.removeProperty("mask-image");
      space.style.removeProperty("-webkit-mask-image");
      reveal.cancel();
    });
    // The hole grows while it feeds, then collapses once space has opened.
    document.querySelector<HTMLElement>("[data-black-hole] button")?.animate(
      [
        { transform: "scale(1.1)", opacity: 1 },
        { transform: "scale(2.4)", opacity: 1, offset: 0.7 },
        { transform: "scale(0)", opacity: 0 },
      ],
      { duration: 2100, delay: 600, easing: "ease-in", fill: "both" },
    );
  }

  setTimeout(() => {
    stopFlying?.();
    undoButton("oops. undo?", () => location.reload());
  }, still ? 700 : 2900);
}

// Redraws the paper sheet (its full height, not just what's on screen) in a layer above deep space
// and drags it into the hole: nearest paper first, the rest squeezed inward and twisted into a spiral.
function pullPaper(sheet: HTMLElement, hole: Hole) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:35;pointer-events:none";
  document.body.append(canvas);
  const paper = createRenderer(canvas, PAPER);
  if (!paper) return canvas.remove();

  const rect = sheet.getBoundingClientRect(), style = getComputedStyle(sheet);
  const rgb = (css: string) => (css.match(/[\d.]+/g) ?? ["0", "0", "0"]).slice(0, 3).map((v) => Number(v) / 255);
  const fill = rgb(style.backgroundColor), ink = rgb(style.color);
  const dpr = Math.min(devicePixelRatio, 2);
  const corners = [[rect.left, rect.top], [rect.right, rect.top], [rect.left, rect.bottom], [rect.right, rect.bottom]];
  const farthest = Math.max(...corners.map(([x, y]) => Math.hypot(x - hole.x, y - hole.y)));
  paper.uniform("uDpr", dpr);
  paper.uniform("uHole", hole.x, hole.y);
  paper.uniform("uRect", rect.left, rect.top, rect.right, rect.bottom);
  paper.uniform("uPaper", fill[0], fill[1], fill[2]);
  // The sketched border: ink at 70% over the paper, as in Sheet.tsx.
  paper.uniform("uLine", ...fill.map((f, i) => f + (ink[i] - f) * 0.7));

  const start = performance.now();
  const draw = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start - 300) / 1900));
    const [w, h] = paper.resize(dpr);
    paper.uniform("uRes", w, h);
    paper.uniform("uPull", farthest * t ** 1.5, 1.6 * t * t, 5.5 * t);
    paper.draw();
    if (t < 1) requestAnimationFrame(draw);
    else canvas.remove();
  };
  draw(start); // first frame matches the page exactly, so hiding the real sheet doesn't flicker
}

// Every word on screen, with its exact box and computed style.
function visibleWords(sheet: HTMLElement) {
  const words: Word[] = [];
  const walker = document.createTreeWalker(sheet, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    const parent = node.parentElement;
    if (!parent || !node.data.trim() || parent.closest("[data-black-hole]")) continue;
    const style = getComputedStyle(parent);
    if (style.visibility === "hidden" || style.display === "none") continue;
    // Split after hyphens too: a hyphenated word can wrap, and then one box would span two lines.
    for (const match of node.data.matchAll(/[^\s-]+-*|-+/g)) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rect = range.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top > innerHeight || rect.right < 0 || rect.left > innerWidth) continue;
      words.push({ text: match[0], rect, style });
    }
  }
  return words;
}

// Copies every visible word, icon, flame and photo into a fixed layer at its exact spot and spirals each
// one into the hole, nearest first. The layer sits under the hole (see `.swallowed` in globals.css),
// so everything vanishes into it. Returns a function that removes the layer.
function flyingWords(sheet: HTMLElement, hole: Hole, words: Word[]) {
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;z-index:40;pointer-events:none;overflow:hidden";
  const pieces: { el: HTMLElement | SVGElement; cx: number; cy: number }[] = [];

  for (const { text, rect: r, style } of words) {
    const el = document.createElement("span");
    el.textContent = text;
    el.style.cssText = `position:absolute;left:${r.left}px;top:${r.top}px;height:${r.height}px;line-height:${r.height}px;white-space:pre;`
      + `font:${style.font};color:${style.color};letter-spacing:${style.letterSpacing};text-transform:${style.textTransform}`;
    layer.append(el);
    pieces.push({ el, cx: r.left + r.width / 2, cy: r.top + r.height / 2 });
  }
  for (const svg of sheet.querySelectorAll<SVGElement>("svg")) {
    const r = svg.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight || svg.closest("[data-black-hole]")) continue;
    const copy = svg.cloneNode(true) as SVGElement;
    copy.style.cssText = `position:absolute;left:${r.left}px;top:${r.top}px;color:${getComputedStyle(svg).color}`;
    layer.append(copy);
    pieces.push({ el: copy, cx: r.left + r.width / 2, cy: r.top + r.height / 2 });
  }
  // A WebGL canvas can't be copied as a picture, so each flame gets a live copy that keeps burning,
  // glow included, as it falls in. (Flames only show in dark mode; hidden ones have no size.)
  const stopFlames: (() => void)[] = [];
  for (const flame of sheet.querySelectorAll<HTMLElement>("[data-flame]")) {
    const r = flame.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
    const copy = flame.cloneNode(true) as HTMLElement;
    copy.style.cssText = `position:absolute;left:${r.left}px;top:${r.top}px`;
    layer.append(copy);
    const stop = mountFlame(copy.querySelector("canvas")!, copy.querySelector<HTMLElement>(".fire-glow")!);
    if (stop) stopFlames.push(stop);
    pieces.push({ el: copy, cx: r.left + r.width / 2, cy: r.top + r.height / 2 });
  }
  // The photo flies in with its frame (its caption is copied with the words).
  for (const photo of sheet.querySelectorAll<HTMLElement>("[data-photo]")) {
    const r = photo.getBoundingClientRect();
    if (!r.width || r.bottom < 0 || r.top > innerHeight) continue;
    const copy = photo.cloneNode(true) as HTMLElement;
    copy.style.cssText = `position:absolute;left:${r.left}px;top:${r.top}px;width:${r.width}px`;
    layer.append(copy);
    pieces.push({ el: copy, cx: r.left + r.width / 2, cy: r.top + r.height / 2 });
  }
  document.body.append(layer);

  const farthest = Math.max(1, ...pieces.map((p) => Math.hypot(p.cx - hole.x, p.cy - hole.y)));
  for (const { el, cx, cy } of pieces) {
    const r0 = Math.hypot(cx - hole.x, cy - hole.y), a0 = Math.atan2(cy - hole.y, cx - hole.x);
    const spin = 2.2 + Math.random() * 1.6;
    const keyframes = Array.from({ length: 9 }, (_, k) => {
      const f = k / 8, pull = f * f;
      const a = a0 + spin * f, r = r0 * (1 - pull);
      const x = hole.x + Math.cos(a) * r - cx, y = hole.y + Math.sin(a) * r - cy;
      return { transform: `translate(${x}px, ${y}px) rotate(${spin * f * 57}deg) scale(${1 - pull * 0.95})`, opacity: f > 0.9 ? 0 : 1 };
    });
    el.animate(keyframes, {
      duration: 1100 + Math.random() * 450,
      delay: (r0 / farthest) * 650 + Math.random() * 150,
      easing: "cubic-bezier(.5, 0, .9, .5)",
      fill: "forwards",
    });
  }
  return () => {
    stopFlames.forEach((stop) => stop());
    layer.remove();
  };
}
