"use client";

import { useEffect, useRef } from "react";
import type { Move } from "./moves";

/** shape, x, y, size, strength, how far the land sinks behind the text */
export type View = readonly [shape: number, x: number, y: number, size: number, strength: number, clear: number];

const vertex = "attribute vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }";

const fragment = `
precision highp float;
uniform vec2 R; uniform float T, M, S, K; uniform vec2 P;
uniform float VA[6]; uniform float VB[6]; uniform float D[24]; uniform vec3 C[5];

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
vec2 grad(vec2 i) { float a = 6.2832 * hash(i); return vec2(cos(a), sin(a)); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return 1.5 * mix(mix(dot(grad(i), f), dot(grad(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
    mix(dot(grad(i + vec2(0, 1)), f - vec2(0, 1)), dot(grad(i + 1.), f - 1.), u.x), u.y);
}
float land(vec2 p) { return noise(p) + .45 * noise(p * 2.1 + 7.); }
mat2 turn(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float at(float i, float n) {
  float v = 0.;
  for (int k = 0; k < 24; k++) { if (float(k) >= n) break; float d = abs(float(k) - i); d = min(d, n - d); v += D[k] * max(0., 1. - d) ; }
  return v;
}
float line(float i, float n) {
  i = clamp(i, 0., n - 1.); float v = 0.;
  for (int k = 0; k < 24; k++) { if (float(k) >= n) break; v += D[k] * max(0., 1. - abs(float(k) - i)); }
  return v;
}

// Every shape is a height map. The color comes from the height, like a contour map.
vec2 height(float shape, vec2 p, vec2 uv) {
  vec2 q = p + .1 * vec2(noise(p * 1.4 + T * .12), noise(p * 1.4 + 9. - T * .1));
  if (shape < .5) return vec2(land(q * 1.05 + vec2(T * .05, S)) + .08, 1.15);
  if (shape < 1.5) { vec2 r = turn(.5 + T * .07) * (p + (q - p) * .45); return vec2(.62 - max(abs(r.x), abs(r.y)), 2.9); }
  if (shape < 2.5) return vec2((line(R.x > R.y ? uv.x * 13.7 - .86 : uv.x * 14.3 - 1.16, 13.) * .4 + (R.x > R.y ? .125 : .165) + .035 * noise(q * 3.) - uv.y) * 1.5, 1.9);
  if (shape < 3.5) { float a = atan(p.x, p.y) / 6.2832; float r = length(p); return vec2(min((.135 + .25 * at(mod(a * 24. + 24., 24.), 24.) + .03 * noise(q * 4.) - r), (r - .1) * 2.), 4.); }
  if (shape < 4.5) { vec2 r = turn(-.6) * q; r.y *= 2.; return vec2(.95 - length(r) + .05 * sin(T * .5), 2.5); }
  if (shape < 5.5) { vec2 r = turn(-.75) * q; return vec2(noise(vec2(r.x * 2.6, r.y * .55 - T * .12)) + .22, 1.2); }
  if (shape < 6.5) {
    float r = length(p) / .62; if (r > 1.) return vec2((1. - r) * 1.2, 1.4);
    vec2 g = vec2(atan(p.x / .62, sqrt(1. - r * r)) + T * .12, asin(clamp(p.y / .62, -1., 1.)));
    return vec2(mix(.03, land(g * 1.25 + S) + .1, smoothstep(1., .93, r)), 1.3);
  }
  float e = exp(-p.x * p.x * 1.3); float w = .07 + .3 * e * abs(noise(vec2(p.x * 3.4 - T * .8, T * .5)) + .5 * noise(vec2(p.x * 8., T)));
  return vec2((w - abs(q.y)) * 1.7, 2.2);
}
vec4 scene(float v[6], vec2 uv) {
  bool clock = v[0] > 2.5 && v[0] < 3.5;
  vec2 middle = clock && R.x < R.y ? vec2(.5, .427) : vec2(v[1], v[2]);
  vec2 p = (uv - middle) * R / min(R.x, R.y) / v[3] / K;
  vec2 far = (uv - P) * R / min(R.x, R.y);
  p -= normalize(far + 1e-4) * .07 * exp(-dot(far, far) * 9.);
  // The land sinks where the words are. On phones a negative value sinks the bottom, not the top.
  float side = clock ? 1. : R.x > R.y ? smoothstep(.3, .76, uv.x) : v[5] < 0. ? smoothstep(.42, .66, uv.y) : smoothstep(.54, .74, 1. - uv.y);
  vec2 h = height(v[0], p, uv);
  return vec4(h.x - abs(v[5]) * (1. - side) * .75, h.y, v[4], 0.);
}
void main() {
  vec2 uv = gl_FragCoord.xy / R;
  vec4 a = scene(VA, uv), b = scene(VB, uv), s = mix(a, b, M);
  float h = s.x, k = h < 0. ? 0. : .5 - .5 * cos(6.2832 * min(h * s.y, 2.5));
  k *= s.z * mix(.4, 1., smoothstep(0., .15, uv.y) * smoothstep(1., R.x > R.y ? .9 : .82, uv.y));
  vec3 c = mix(C[0], C[1], smoothstep(0., .24, k));
  c = mix(c, C[2], smoothstep(.2, .5, k));
  c = mix(c, C[3], smoothstep(.48, .76, k));
  c = mix(c, C[4], smoothstep(.78, 1., k));
  c += C[1] * .3 * exp(min(h, 0.) * 13.) * (1. - smoothstep(0., .2, k));
  c += (hash(gl_FragCoord.xy + fract(T) * 60.) - .5) * .085;
  gl_FragColor = vec4(c, 1.);
}`;

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.trim().slice(i, i + 2), 16) / 255);

function build(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "a");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);
  return program;
}

/** Glowing contour maps. When `view` changes, one landscape melts into the next. */
export function Glow({ view, data, seed = 0, paused = false, move = "now", className }: { view: View; data?: readonly number[]; seed?: number; paused?: boolean; move?: Move; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const want = useRef({ view, data, seed, paused, move });
  useEffect(() => { want.current = { view, data, seed, paused, move }; });

  useEffect(() => {
    const el = canvas.current;
    // Kept readable so the visitor's card can be saved as an image.
    const gl = el?.getContext("webgl", { preserveDrawingBuffer: true, antialias: false });
    const program = gl && build(gl);
    if (!el || !gl || !program) return;
    const u = (name: string) => gl.getUniformLocation(program, name);
    const at = { R: u("R"), T: u("T"), M: u("M"), S: u("S"), K: u("K"), P: u("P"), VA: u("VA"), VB: u("VB"), D: u("D"), C: u("C") };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = [2, 2], eased = [2, 2];
    let from = want.current.view, to = from, morph = 1, time = 12, last = 0, frame = 0, tick = 0;
    let colors: number[] | null = null, goal: number[] = [];
    let heights = new Array<number>(24).fill(0);

    let seen = true;
    const watcher = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; });
    watcher.observe(el);

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (!seen) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      const w = want.current;
      if (w.view !== to) { from = to; to = w.view; morph = still ? 1 : 0; }
      if (!still && !(w.paused && morph === 1)) time += dt;
      morph = Math.min(1, morph + dt / (w.move === "now" ? 1.1 : 0.75));
      // The land answers the words: it jumps with the beat, wobbles like rubber or rushes past.
      const left = 1 - morph;
      const beat = Math.exp(-((time * 1.87) % 1) * 5);
      const zoom = still || w.move === "now" ? 1
        : w.move === "beat" ? 1 + 0.45 * left ** 3 + 0.05 * beat
        : w.move === "rubber" ? 1 + 0.3 * left * Math.cos(left * 16)
        : 1 - 0.72 * left ** 3;
      if (tick++ % 15 === 0) {
        const css = getComputedStyle(el);
        goal = ["--page", "--g1", "--g2", "--g3", "--g4"].flatMap((v) => rgb(css.getPropertyValue(v)));
        const size = el.getBoundingClientRect();
        const scale = Math.min(devicePixelRatio, 1.5, Math.sqrt(1.3e6 / Math.max(1, el.clientWidth * el.clientHeight)));
        const W = Math.round(el.clientWidth * scale), H = Math.round(el.clientHeight * scale);
        if (size.width && (el.width !== W || el.height !== H)) { el.width = W; el.height = H; gl.viewport(0, 0, W, H); }
      }
      colors = colors && !still ? colors.map((c, i) => c + (goal[i] - c) * 0.09) : [...goal];
      const target = w.data;
      if (target) heights = heights.map((v, i) => v + ((target[i] ?? 0) - v) * (still ? 1 : 0.07));
      eased[0] += (pointer[0] - eased[0]) * 0.08;
      eased[1] += (pointer[1] - eased[1]) * 0.08;
      gl.uniform2f(at.R, el.width, el.height);
      gl.uniform1f(at.T, time);
      gl.uniform1f(at.M, morph * morph * (3 - 2 * morph));
      gl.uniform1f(at.S, w.seed);
      gl.uniform1f(at.K, zoom);
      gl.uniform2f(at.P, eased[0], eased[1]);
      gl.uniform1fv(at.VA, from);
      gl.uniform1fv(at.VB, to);
      gl.uniform1fv(at.D, heights);
      gl.uniform3fv(at.C, colors);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    frame = requestAnimationFrame(draw);
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      pointer[0] = (e.clientX - r.left) / r.width;
      pointer[1] = 1 - (e.clientY - r.top) / r.height;
    };
    if (!still) addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(frame); watcher.disconnect(); removeEventListener("pointermove", onMove); };
  }, []);

  return <canvas ref={canvas} className={className} aria-hidden />;
}
