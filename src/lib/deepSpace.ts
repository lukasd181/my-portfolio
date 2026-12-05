import { createRenderer } from "./gl";

// Ported from Bruno Dalagnol's "Space Background Parallax" (CC0,
// godotshaders.com/shader/space-background-parallax), itself based on gerardogc2378's "Stars Shader":
// three star layers, each moved by `offset` at its own speed, so they slide past each other.
// The original leaves `offset` to the game; here it drifts slowly and leans toward the mouse.
const FRAGMENT = `precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform vec2 uOffset;

const vec3 BG_COLOR = vec3(0.027, 0.024, 0.1); // the black hole's void
const float BIG_STAR_SLOW = 2.0;
const float MEDIUM_STAR_SLOW = 6.0;
const float SMALL_STAR_SLOW = 8.0;
const float SMALL_STAR_AMOUNT = 0.002;
const float MEDIUM_STAR_AMOUNT = 0.01;
const float BIG_STAR_AMOUNT = 0.02;

float rand(vec2 st) { return fract(sin(dot(st, vec2(12.9898, 78.233))) * 43758.5453123); }

// The original's twinkling cross: brightest at the center, along the two axes.
float star(vec2 coord, vec2 pos, float size, float starValue, float prob) {
  vec2 center = size * pos + vec2(size) * 0.5;
  float t = 0.9 + 0.2 * sin(uTime * 8.0 + (starValue - prob) / (1.0 - prob) * 45.0);
  float color = 1.0 - distance(coord, center) / (0.5 * size);
  return color * t / abs(coord.y - center.y) * t / abs(coord.x - center.x);
}

void main() {
  // Godot's FRAGCOORD: CSS pixel centers, y down. (Never exactly on a star's center, so no divide by zero.)
  vec2 coord = floor(vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr) + 0.5;
  vec2 big = coord + floor(uOffset / BIG_STAR_SLOW);
  vec2 medium = coord + floor(uOffset / MEDIUM_STAR_SLOW);
  vec2 small = coord + floor(uOffset / SMALL_STAR_SLOW);

  float color = 0.0;
  float prob = 1.0 - MEDIUM_STAR_AMOUNT;
  vec2 pos = floor(medium / 20.0);
  float starValue = rand(pos);
  if (starValue > prob) color = star(medium, pos, 20.0, starValue, prob);

  prob = 1.0 - BIG_STAR_AMOUNT;
  pos = floor(big / 100.0);
  starValue = rand(pos);
  if (starValue > prob) color = star(big, pos, 100.0, starValue, prob);

  if (rand(small / 20.0) > 1.0 - SMALL_STAR_AMOUNT) {
    float r = rand(small);
    color = r * (0.85 * sin(uTime * (r * 5.0) + 720.0 * r) + 0.95);
  }
  // Clamped at 0: past a star's radius the cross goes negative, which would cut dark lines into the background.
  gl_FragColor = vec4(BG_COLOR + vec3(max(color, 0.0)), 1.0);
}`;

// Full-screen at 30 fps; the shader is cheap, so it renders at full resolution for crisp stars.
export function mountDeepSpace() {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:30;background:#07061a";
  document.body.append(canvas);

  const space = createRenderer(canvas, FRAGMENT);
  if (!space) return canvas;
  const dpr = Math.min(devicePixelRatio, 2);
  space.uniform("uDpr", dpr);

  // Mouse lean, eased so the layers glide rather than jump.
  const pointer = { x: 0, y: 0 }, lean = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = e.clientX - innerWidth / 2;
    pointer.y = e.clientY - innerHeight / 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  const start = performance.now();
  let last = 0;
  const loop = (now: number) => {
    requestAnimationFrame(loop);
    if (now - last < 1000 / 30 || document.hidden) return;
    last = now;
    const t = (now - start) / 1000;
    lean.x += (pointer.x - lean.x) * 0.08;
    lean.y += (pointer.y - lean.y) * 0.08;
    const [w, h] = space.resize(dpr);
    space.uniform("uRes", w, h);
    space.uniform("uTime", t);
    space.uniform("uOffset", t * 24 + lean.x * 0.4, t * 9 + lean.y * 0.4);
    space.draw();
  };
  requestAnimationFrame(loop);
  return canvas;
}
