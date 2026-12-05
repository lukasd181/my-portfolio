// Minimal WebGL helpers shared by the sky, the black hole and deep space.
// Each effect is one fragment shader drawn over a full-canvas triangle.

const VERTEX = `attribute vec2 p;
varying vec2 vUv;
void main() { vUv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

export type Renderer = ReturnType<typeof createRenderer>;

export function createRenderer(canvas: HTMLCanvasElement, fragment: string) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: true });
  if (!gl) return null;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) ?? "Shader failed to compile");
    }
    return shader;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const locations = new Map<string, WebGLUniformLocation | null>();
  const at = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
    return locations.get(name)!;
  };

  return {
    gl,
    uniform: (name: string, ...values: number[]) => {
      const fns = [gl.uniform1f, gl.uniform2f, gl.uniform3f, gl.uniform4f] as const;
      (fns[values.length - 1] as (l: WebGLUniformLocation, ...v: number[]) => void).call(gl, at(name), ...values);
    },
    // Matches the drawing buffer to the canvas's CSS size times `scale`; returns the buffer size.
    resize: (scale: number) => {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      return [w, h] as const;
    },
    draw: () => gl.drawArrays(gl.TRIANGLES, 0, 3),
    noise: () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, NOISE_SIZE, NOISE_SIZE, 0, gl.RGBA, gl.UNSIGNED_BYTE, noiseData());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.uniform1i(at("uNoise"), 0);
    },
  };
}

// The Godot shaders sample a seamless NoiseTexture2D; this builds an equivalent in code:
// tileable fractal value noise, at 16-bit precision so tiny gradient steps don't band.
// Red + green hold one noise (high and low byte), blue + alpha another; read with `red + green / 255.`
const NOISE_SIZE = 256;
let cached: Uint8Array | null = null;

function noiseData() {
  if (cached) return cached;
  const channel = (seed: number) => {
    let s = seed;
    const random = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    const out = new Float32Array(NOISE_SIZE * NOISE_SIZE);
    // Gradient (Perlin) noise: unlike value noise it doesn't line up with its grid, so no streaks.
    const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
    let amplitude = 1;
    for (let period = 4; period <= 64; period *= 2, amplitude *= 0.5) {
      const angles = Array.from({ length: period * period }, () => random() * Math.PI * 2);
      const gx = angles.map(Math.cos), gy = angles.map(Math.sin);
      const dot = (cx: number, cy: number, dx: number, dy: number) => {
        const k = (cy % period) * period + (cx % period);
        return gx[k] * dx + gy[k] * dy;
      };
      for (let y = 0; y < NOISE_SIZE; y++) {
        for (let x = 0; x < NOISE_SIZE; x++) {
          const fx = (x / NOISE_SIZE) * period, fy = (y / NOISE_SIZE) * period;
          const ix = Math.floor(fx), iy = Math.floor(fy);
          const tx = fx - ix, ty = fy - iy, u = fade(tx), v = fade(ty);
          const top = dot(ix, iy, tx, ty) + (dot(ix + 1, iy, tx - 1, ty) - dot(ix, iy, tx, ty)) * u;
          const bottom = dot(ix, iy + 1, tx, ty - 1) + (dot(ix + 1, iy + 1, tx - 1, ty - 1) - dot(ix, iy + 1, tx, ty - 1)) * u;
          out[y * NOISE_SIZE + x] += (top + (bottom - top) * v) * amplitude;
        }
      }
    }
    let min = Infinity, max = -Infinity;
    for (const v of out) { min = Math.min(min, v); max = Math.max(max, v); }
    return out.map((v) => (v - min) / (max - min));
  };
  const first = channel(1337), second = channel(7919);
  cached = new Uint8Array(NOISE_SIZE * NOISE_SIZE * 4);
  const split = (v: number, i: number) => {
    const high = Math.floor(v * 255);
    cached![i] = high;
    cached![i + 1] = Math.round((v * 255 - high) * 255);
  };
  for (let i = 0; i < first.length; i++) {
    split(first[i], i * 4);
    split(second[i], i * 4 + 2);
  }
  return cached;
}
