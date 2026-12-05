import { createRenderer } from "./gl";

// A painted blue sky for light mode. Squigglevision's offset is built in: the sky redraws
// 6 times a second with a new noise offset, so the clouds boil like hand-drawn animation.
const FRAGMENT = `precision mediump float;
uniform sampler2D uNoise;
uniform vec2 uRes;
uniform float uFrame;
uniform vec3 uHole; // xy: black hole position (0..1), z: how far the swallow has gone
varying vec2 vUv;

float n(vec2 p) { return texture2D(uNoise, p).r; }

void main() {
  float aspect = uRes.x / uRes.y;
  vec2 uv = vUv;

  // Squigglevision: noise sampled at an offset that jumps by irrational steps each frame.
  float a = texture2D(uNoise, uv * vec2(aspect, 1.0) * 0.9 + uFrame * vec2(0.6180339, 0.4142135)).b * 12.566;
  uv += vec2(cos(a), sin(a)) * 0.0035;

  // While the black hole swallows the page, the sky spirals in toward it.
  vec2 d = (uv - uHole.xy) * vec2(aspect, 1.0);
  float r = length(d), s = uHole.z;
  float turn = s * 5.0 / (r * 3.0 + 0.25);
  d = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * d * (1.0 + s * 2.5 * exp(-r * 2.0));
  uv = uHole.xy + d / vec2(aspect, 1.0);

  vec3 col = mix(vec3(0.80, 0.89, 0.97), vec3(0.42, 0.65, 0.91), smoothstep(0.0, 1.0, uv.y));

  // Soft, slowly drifting clouds, banded a little so they read as painted.
  vec2 cp = vec2(uv.x * aspect * 0.45, uv.y * 0.9) + vec2(uFrame * 0.0009, 0.0);
  float c = n(cp * 0.55) * 0.62 + n(cp * 1.4 + 0.31) * 0.28 + n(cp * 3.1 + 0.77) * 0.12;
  c = smoothstep(0.48, 0.74, c + (uv.y - 0.45) * 0.12);
  c = floor(c * 5.0 + n(uv * 9.0) * 0.6) / 5.0;
  vec3 cloud = mix(vec3(0.78, 0.86, 0.95), vec3(1.0), smoothstep(0.1, 0.8, c));
  col = mix(col, cloud, c);

  // Crayon paper grain.
  col *= 0.95 + 0.07 * n(uv * vec2(aspect, 1.0) * 14.0);
  gl_FragColor = vec4(col, 1.0);
}`;

// Starts the sky on its canvas (Sky.tsx); returns a cleanup function, or nothing without WebGL.
export function mountSky(canvas: HTMLCanvasElement) {
  const sky = createRenderer(canvas, FRAGMENT);
  if (!sky) return;
  sky.noise();

  const isDark = () => document.documentElement.classList.contains("dark");
  let frame = 0, raf = 0;
  let hole = { x: 0.5, y: 0.5, start: 0, duration: 0 };
  const draw = () => {
    // Half resolution: it's cheaper, and the softness suits a painted sky.
    const [w, h] = sky.resize(0.5 * Math.min(devicePixelRatio, 2));
    const t = hole.duration ? Math.min(1, (performance.now() - hole.start) / hole.duration) : 0;
    sky.uniform("uRes", w, h);
    sky.uniform("uFrame", frame);
    sky.uniform("uHole", hole.x, hole.y, t * t);
    sky.draw();
  };

  const boil = () => {
    if (isDark() || document.hidden) return;
    frame++;
    draw();
  };
  draw();
  canvas.style.opacity = "1"; // fades in over the page's plain sky color
  const timer = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : window.setInterval(boil, 1000 / 6);

  // BlackHole announces the swallow; the sky then animates at full frame rate.
  const onSwallow = (e: Event) => {
    hole = { ...(e as CustomEvent).detail, start: performance.now() };
    clearInterval(timer);
    const loop = () => { draw(); raf = requestAnimationFrame(loop); };
    loop();
  };
  const theme = new MutationObserver(() => !isDark() && draw());
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("blackhole:swallow", onSwallow);
  window.addEventListener("resize", draw);
  return () => {
    clearInterval(timer);
    cancelAnimationFrame(raf);
    theme.disconnect();
    window.removeEventListener("blackhole:swallow", onSwallow);
    window.removeEventListener("resize", draw);
  };
}
