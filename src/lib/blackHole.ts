import { createRenderer } from "./gl";

// Ported from binbun's "Parallax mapping" Godot shader (CC0, godotshaders.com/shader/parallax-mapping-2):
// stacked noisy rings, each shifted by the view angle, so the hole reads as deep.
// The view angle comes from the mouse, since a flat page never changes it on its own.
const FRAGMENT = `precision highp float;
uniform sampler2D uNoise;
uniform float uTime;
uniform vec2 uTilt;
uniform float uDark;
varying vec2 vUv;

const float PI = 3.14159265;
const int LAYERS = 16;
const float DEPTH = 0.42;
const float FADE = 1.4;

vec2 toPolar(vec2 uv) {
  uv = uv * 2.0 - 1.0;
  return vec2(atan(uv.x, uv.y) / PI, length(uv)) / 2.0;
}

float overlay(float a, float b) {
  return mix(2.0 * a * b, 1.0 - 2.0 * (1.0 - a) * (1.0 - b), step(0.5, a));
}

void main() {
  vec3 view = normalize(vec3(uTilt, 1.0));
  vec2 shift = view.xy / max(view.z, 0.001);
  float value = 0.0;
  for (int i = 0; i < LAYERS; i++) {
    float t = float(i) / float(LAYERS);
    vec2 uv = vUv + shift * t * DEPTH;
    float circle = clamp((length(uv * 2.0 - 1.0) - 0.2) / 0.8, 0.0, 1.0);
    vec2 noiseUv = toPolar(uv);
    noiseUv.y += uTime * 0.1;
    noiseUv += t;
    // Finer, softer noise than the texture's default keeps the rim ragged but in one piece.
    float noise = mix(0.5, texture2D(uNoise, noiseUv * vec2(3.0, 1.5)).r, 0.75);
    float layer = step(0.5, overlay(circle, noise)) * pow(1.0 - t, FADE);
    value = max(value, layer);
  }
  // White in the original is the surface; here it's transparent so the page shows through.
  // On the light page the walls fade from paper to void; on the dark page they glow lavender instead.
  vec3 void_ = vec3(0.027, 0.024, 0.1);
  float alpha = mix(1.0 - value, 1.0 - step(0.999, value), uDark);
  vec3 color = mix(void_, mix(void_, vec3(0.5, 0.45, 0.85), value), uDark);
  gl_FragColor = vec4(color * alpha, alpha);
}`;

// The hole moves slowly, so 30 fps looks the same and halves the GPU work. On desktop it sits in
// the sticky sidebar and stays on screen, so this loop runs for as long as the page is open.
const FRAME_MS = 1000 / 30;

// Starts the hole on its canvas (BlackHole.tsx); returns a cleanup function. Without WebGL the
// hole is hidden instead.
export function mountBlackHole(canvas: HTMLCanvasElement, isHovered: () => boolean) {
  const hole = createRenderer(canvas, FRAGMENT);
  if (!hole) {
    canvas.closest<HTMLElement>("[data-black-hole]")?.setAttribute("hidden", "");
    return;
  }
  hole.noise();

  const pointer = { x: 0, y: 0, seen: false };
  const tilt = { x: 0, y: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.seen = true;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  let raf = 0, visible = false, time = 0, last = performance.now();
  const draw = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt * (isHovered() ? 3 : 1);
    // Mouse: lean toward the cursor. Touch: drift slowly so the depth still shows.
    const r = canvas.getBoundingClientRect();
    const target = pointer.seen
      ? { x: (pointer.x - r.left - r.width / 2) / 420, y: -(pointer.y - r.top - r.height / 2) / 420 }
      : { x: Math.sin(now / 1400) * 0.35, y: Math.cos(now / 1900) * 0.35 };
    tilt.x += (Math.max(-0.7, Math.min(0.7, target.x)) - tilt.x) * Math.min(1, dt * 6);
    tilt.y += (Math.max(-0.7, Math.min(0.7, target.y)) - tilt.y) * Math.min(1, dt * 6);
    hole.resize(Math.min(devicePixelRatio, 2));
    hole.uniform("uTime", time);
    hole.uniform("uTilt", tilt.x, tilt.y);
    hole.uniform("uDark", document.documentElement.classList.contains("dark") ? 1 : 0);
    hole.draw();
  };
  const loop = (now: number) => {
    if (!visible) return;
    raf = requestAnimationFrame(loop);
    if (now - last >= FRAME_MS - 2) draw(now); // the 2 ms slack absorbs frame-timing jitter
  };
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) { last = performance.now(); raf = requestAnimationFrame(loop); }
  });
  seen.observe(canvas);
  draw(performance.now());
  canvas.style.opacity = "1"; // fades in once the first frame is drawn
  return () => {
    seen.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
  };
}
