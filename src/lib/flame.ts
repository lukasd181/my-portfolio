import { createRenderer } from "./gl";

// Ported from ProfesorShader's "Anime Style Fire 2D" (CC0, godotshaders.com/shader/anime-style-fire-2d).
// The original samples hand-made textures (flame shapes, a normal map, noise and a base mask); here
// the flame shapes are drawn in the shader, the noise texture stands in for both the noise and the
// normal map, and a gradient keeps the base steady like the mask did.
const FRAGMENT = `precision mediump float;
uniform sampler2D uNoise;
uniform float uTime;
uniform vec2 uRes;
varying vec2 vUv;

const float SPEED = 0.5;
const float NORMAL_SCL_OUT = 1.5;
const float NORMAL_SCL_IN = 2.0;
const float NOISE_SCL_OUT = 0.4;
const float NOISE_SCL_IN = 0.2;
const float DISTORTION_SCL_OUT = 0.10;
const float DISTORTION_SCL_IN = 0.08;
const float MASK_FORCE = 0.6;
const float TEXTURE_SCALE = 0.15; // the generated noise is much busier than the original's textures
const vec4 COLOR_OUT_A = vec4(1.0, 0.0, 0.0, 1.0);
const vec4 COLOR_OUT_B = vec4(1.0, 0.25, 0.0, 1.0);
const vec4 COLOR_IN_A = vec4(1.0, 1.0, 0.0, 1.0);
const vec4 COLOR_IN_B = vec4(1.0, 1.0, 0.5, 1.0);

// The original's draw_tex: a teardrop, round at the base and pointed at the tip (uv.y = 1 is the base).
float flame(vec2 uv, float size, float lift) {
  float y = (1.0 - uv.y - lift) / size; // 0 at the base, 1 at the tip
  float width = 0.42 * size * pow(clamp(1.0 - y, 0.0, 1.0), 1.3) * sqrt(clamp(y * 3.0, 0.0, 1.0));
  float aa = 1.0 / uRes.x; // a one-pixel soft edge instead of jagged steps
  return smoothstep(width + aa, width - aa, abs(uv.x - 0.5)) * step(0.0, y);
}

vec2 noise(vec2 uv) { return texture2D(uNoise, uv * TEXTURE_SCALE).rb * 2.0 - 1.0; }

void main() {
  vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
  vec2 uvOut = uv + vec2(0.0, uTime * SPEED);
  vec2 uvIn = uv + vec2(0.0, (0.5 + uTime) * SPEED);

  vec2 nrmOut = noise(uvOut * NORMAL_SCL_OUT + noise(uvOut * NOISE_SCL_OUT));
  vec2 nrmIn = noise(uvIn * NORMAL_SCL_IN + noise(uvIn * NOISE_SCL_IN));
  vec2 distortedOut = uv + vec2(nrmOut.x, -nrmOut.y) * DISTORTION_SCL_OUT;
  vec2 distortedIn = uv + vec2(nrmIn.x, -nrmIn.y) * DISTORTION_SCL_IN;

  float msk = smoothstep(0.55, 1.0, uv.y) * MASK_FORCE; // mask_tex: the base distorts less
  float outside = flame(mix(distortedOut, uv, msk), 0.92, 0.04);
  float inside = flame(mix(distortedIn, uv, msk), 0.5, 0.06);

  vec4 color = outside * mix(COLOR_OUT_A, COLOR_OUT_B, uv.y);
  gl_FragColor = mix(color, mix(COLOR_IN_A, COLOR_IN_B, uv.y), inside);
}`;

// Stepped like hand-drawn anime frames, as in the original's custom fps.
const FPS = 12;

// Starts a flame on its canvas (Flame.tsx) and flickers its glow with it; returns a cleanup function.
export function mountFlame(canvas: HTMLCanvasElement, glow: HTMLElement) {
  const fire = createRenderer(canvas, FRAGMENT);
  if (!fire) return;
  fire.noise();

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(devicePixelRatio, 2);
  const offset = Math.random() * 10; // so the two flames don't move in step
  let raf = 0, visible = false, last = -1;
  const loop = (now: number) => {
    if (!visible) return;
    raf = requestAnimationFrame(loop);
    const t = still ? offset : Math.floor((now / 1000 + offset) * FPS) / FPS;
    if (t === last) return;
    last = t;
    const [w, h] = fire.resize(dpr);
    fire.uniform("uRes", w, h);
    fire.uniform("uTime", t);
    fire.draw();
    const flicker = still ? 1 : 0.5 + 0.5 * Math.sin(t * 9.1) * Math.sin(t * 5.3 + 1.7);
    glow.style.setProperty("--glow", String(0.65 + 0.35 * flicker));
    canvas.style.opacity = "1";
  };
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) raf = requestAnimationFrame(loop);
  });
  seen.observe(canvas);
  return () => {
    seen.disconnect();
    cancelAnimationFrame(raf);
  };
}
