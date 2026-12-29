"use client";

import { useEffect, useRef } from "react";
import { hours, months, top, total } from "@/content/numbers";
import { words, type Scene, type WorldProps } from "./worlds";
import s from "./worlds.module.css";

const vertex = `
attribute vec3 a, b, ca, cb; attribute float r, sa, sb;
uniform vec2 R, P; uniform float M, T, D, A, B; uniform vec2 CA, CB;
varying vec3 c;
vec2 spin(vec3 p, float on, vec2 m) {
  if (on < .5) return p.xy;
  float t = T * .45, x = p.x * cos(t) + p.z * sin(t), z = p.z * cos(t) - p.x * sin(t);
  float k = 1. / (1. + z / (R.y * 3.2));
  return m + vec2(x, p.y * .93 + z * .3) * k;
}
void main() {
  float m = clamp(M * 1.7 - r * .7, 0., 1.); m = m * m * (3. - 2. * m);
  vec2 p = mix(spin(a, A, CA), spin(b, B, CB), m);
  float air = sin(m * 3.1416);
  p += air * vec2(sin(r * 43. + m * 5.), cos(r * 71. + m * 4.)) * R.y * .2;
  p += vec2(sin(T * 1.3 + r * 60.), cos(T * 1.1 + r * 90.)) * .9;
  vec2 d = p - P; float near = exp(-dot(d, d) / (R.y * R.y * .009));
  p += normalize(d + .001) * near * R.y * .07;
  gl_Position = vec4(p.x / R.x * 2. - 1., 1. - p.y / R.y * 2., 0., 1.);
  gl_PointSize = mix(sa, sb, m) * D * (1. + near * .9 + air * .5);
  c = mix(ca, cb, m) * (1. + near * .5);
}`;
const fragment = `
precision mediump float; varying vec3 c;
void main() { float d = length(gl_PointCoord - .5); gl_FragColor = vec4(c, smoothstep(.5, .36, d)); }`;

type Cloud = { at: Float32Array; color: Float32Array; size: Float32Array; spin: boolean; middle: [number, number] };
type Rgb = [number, number, number];

const random = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

/** The part of the screen the picture gets, also in worlds.module.css as .area. */
const area = (w: number, h: number) => (w > 760 ? { x: w * 0.43, y: h * 0.1, w: w * 0.545, h: h * 0.76 } : { x: 18, y: h * 0.4, w: w - 36, h: h * 0.44 });

/** Where every dot goes. There is one for each contribution. */
function cloud(scene: Scene, w: number, h: number, ramp: Rgb[], bird: { x: number; y: number; color: Rgb }[]): Cloud {
  const at = new Float32Array(total * 3), color = new Float32Array(total * 3), size = new Float32Array(total).fill(2.4);
  const v = area(w, h), unit = Math.min(v.w, v.h), cx = v.x + v.w / 2, cy = v.y + v.h / 2;
  const heat = (t: number): Rgb => {
    const x = Math.max(0, Math.min(0.999, t)) * (ramp.length - 1), i = Math.floor(x);
    return [0, 1, 2].map((k) => ramp[i][k] + (ramp[i + 1][k] - ramp[i][k]) * (x - i)) as Rgb;
  };
  const put = (i: number, x: number, y: number, z: number, c: Rgb, sz = 2.4) => { at.set([x, y, z], i * 3); color.set(c, i * 3); size[i] = sz; };
  let spin = false;

  if (scene === "start") {
    // The logo, in 3D: nine lines, then the cap.
    spin = true;
    const k = unit * 0.48, tip = [0, -1, 0], base = [[1, 0.72, 0], [0, 0.72, 1], [-1, 0.72, 0], [0, 0.72, -1]];
    const cap = base.map((b) => b.map((n, j) => tip[j] + (n - tip[j]) * 0.2));
    const lines = [...base.map((b, i) => [tip, b, i]), ...base.map((b, i) => [b, base[(i + 1) % 4], i]), ...cap.map((c, i) => [c, cap[(i + 1) % 4], i])] as [number[], number[], number][];
    const lengths = lines.map(([p, q]) => Math.hypot(...p.map((n, j) => n - q[j])));
    const all = lengths.reduce((n, l) => n + l, 0);
    for (let i = 0; i < total; i++) {
      let far = random(i) * all, l = 0;
      while (l < lines.length - 1 && far > lengths[l]) far -= lengths[l++];
      const [p, q] = lines[l], t = far / lengths[l], loose = random(i + 9e3) < 0.12 ? 0.22 : 0.035;
      const [x, y, z] = p.map((n, j) => (n + (q[j] - n) * t + (random(i * 3 + j) - 0.5) * loose) * k);
      put(i, x, y, z, heat(0.25 + ((y / k + 1) / 1.72) * 0.75), 1.6 + random(i + 5) * 2);
    }
  } else if (scene === "year") {
    // A true count: each month is a pile of its own dots.
    const left = w > 760 ? w * 0.026 : 18, wide = w - left * 2, column = wide / months.length, floor = h - (w > 760 ? 132 : 150);
    const tall = h * (w > 760 ? 0.6 : 0.42), most = Math.max(...months.map((m) => m[1]));
    const gap = Math.sqrt((column * 0.82 * tall) / most), across = Math.max(1, Math.floor((column * 0.82) / gap));
    let i = 0;
    months.forEach(([, n], m) => {
      for (let k = 0; k < n; k++, i++) put(i, left + m * column + column * 0.09 + (k % across) * gap, floor - Math.floor(k / across) * gap, 0, heat(0.12 + (Math.floor(k / across) * gap / tall) * 0.88), gap * 0.78);
    });
  } else if (scene === "hour") {
    const sum = hours.reduce((a, b) => a + b, 0), most = Math.max(...hours);
    let i = 0;
    hours.forEach((n, hour) => {
      const share = hour === 23 ? total - i : Math.round((n / sum) * total);
      for (let k = 0; k < share && i < total; k++, i++) {
        const t = Math.sqrt(random(i)), angle = ((hour + (random(i + 4e3) - 0.5) * 0.78) / 24) * Math.PI * 2 - Math.PI / 2;
        const far = unit * (0.17 + 0.3 * (n / most) * t);
        put(i, cx + Math.cos(angle) * far, cy + Math.sin(angle) * far, 0, heat(n === most ? 0.8 + t * 0.2 : 0.22 + t * 0.5 * (n / most)), n === most ? 4.4 : 3.4);
      }
    });
  } else if (scene === "top") {
    const sum = top.reduce((a, p) => a + p.commits, 0);
    let i = 0;
    top.forEach((p, k) => {
      const share = k === top.length - 1 ? total - i : Math.round((p.commits / sum) * total);
      for (let n = 0; n < share; n++, i++) {
        const far = (Math.sqrt(n + 0.5) * unit) / 145, angle = n * 2.39996;
        put(i, v.x + spots[k][0] * v.w + Math.cos(angle) * far, v.y + spots[k][1] * v.h + Math.sin(angle) * far, 0, heat(1 - Math.sqrt(n / share) * 0.72), unit / 145 * 1.15);
      }
    });
  } else if (scene === "snitchy" && bird.length) {
    const k = unit / 0.86, x0 = v.x + v.w - k * 1.02, y0 = h - (w > 760 ? 0 : 60) - k * 0.87;
    for (let i = 0; i < total; i++) {
      const p = bird[Math.floor((i / total) * bird.length)];
      put(i, x0 + p.x * k, y0 + p.y * k, 0, p.color, k / 92);
    }
  } else {
    // A loose frame around the visitor's card.
    const H = v.h * 0.94, W = H * 0.8;
    for (let i = 0; i < total; i++) {
      const t = random(i) * (W + H) * 2, out = 10 + random(i + 7e3) ** 3 * unit * 0.3, a = random(i + 3e3) * 24;
      const [x, y] = t < W ? [t, -out] : t < W + H ? [W + out, t - W] : t < W * 2 + H ? [t - W - H, H + out] : [-out, t - W * 2 - H];
      put(i, cx - W / 2 + x + a - 12, cy - H / 2 + y + a - 12, 0, heat(1 - out / (unit * 0.3)), 2.2);
    }
  }
  return { at, color, size, spin, middle: [cx, cy] };
}

/** Middle of each project's cluster, as a share of the area. */
const spots = [[0.3, 0.3], [0.78, 0.27], [0.12, 0.8], [0.5, 0.8], [0.84, 0.78]];

/** Every dot is one contribution. The same dots build every picture. */
export function Dots({ scene, size, seconds }: WorldProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const want = useRef({ scene, size });
  useEffect(() => { want.current = { scene, size }; });

  useEffect(() => {
    const el = canvas.current, gl = el?.getContext("webgl", { antialias: false });
    if (!el || !gl) return;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
    const buffers: Record<string, WebGLBuffer> = {};
    const fill = (name: string, data: Float32Array, n: number) => {
      const place = gl.getAttribLocation(program, name);
      gl.bindBuffer(gl.ARRAY_BUFFER, (buffers[name] ??= gl.createBuffer()));
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, n, gl.FLOAT, false, 0, 0);
    };
    const u = (name: string) => gl.getUniformLocation(program, name);
    const css = getComputedStyle(document.documentElement);
    const ramp = ["--g1", "--g2", "--g3", "--g4"].map((v) => [1, 3, 5].map((k) => parseInt(css.getPropertyValue(v).trim().slice(k, k + 2), 16) / 255) as Rgb);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    fill("r", Float32Array.from({ length: total }, (_, i) => random(i + 1e4)), 1);

    let bird: { x: number; y: number; color: Rgb }[] = [];
    const image = new Image();
    image.onload = () => {
      const c = document.createElement("canvas"), n = 92, m = 80;
      c.width = n; c.height = m;
      const x = c.getContext("2d")!;
      x.imageSmoothingEnabled = false;
      x.drawImage(image, 0, 0, n, m);
      const d = x.getImageData(0, 0, n, m).data;
      bird = Array.from({ length: n * m }, (_, i) => ({ x: (i % n) / n, y: Math.floor(i / n) / n, color: [d[i * 4] / 255, d[i * 4 + 1] / 255, d[i * 4 + 2] / 255] as Rgb, on: d[i * 4 + 3] > 128 })).filter((p) => p.on && p.color[0] + p.color[1] + p.color[2] > 0.55);
      key = "";
    };
    image.src = "/images/pigeon.png";

    let key = "", from: Cloud | null = null, to: Cloud | null = null, morph = 1, time = 0, last = 0, frame = 0;
    const pointer = [-9999, -9999];
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000 || 0), { scene, size: { w, h } } = want.current;
      last = now;
      if (!still) time += dt;
      const dense = Math.min(2, devicePixelRatio);
      if (key !== `${scene}${w}x${h}`) {
        key = `${scene}${w}x${h}`;
        el.width = w * dense; el.height = h * dense;
        gl.viewport(0, 0, el.width, el.height);
        const next = cloud(scene, w, h, ramp, bird);
        if (!to) {
          // The first time, they come from everywhere.
          from = { ...next, spin: false, at: next.at.map((_, i) => (i % 3 === 0 ? (random(i) * 1.6 - 0.3) * w : i % 3 === 1 ? (random(i) * 1.6 - 0.3) * h : 0)) };
        } else from = to;
        to = next;
        morph = still ? 1 : 0;
        for (const [name, c] of [["a", from!], ["b", to]] as const) { fill(name, c.at, 3); fill(`c${name}`, c.color, 3); fill(`s${name}`, c.size, 1); }
      }
      morph = Math.min(1, morph + dt / 1.6);
      gl.uniform2f(u("R"), w, h); gl.uniform2f(u("P"), pointer[0], pointer[1]);
      gl.uniform1f(u("M"), morph); gl.uniform1f(u("T"), time); gl.uniform1f(u("D"), dense);
      gl.uniform1f(u("A"), +from!.spin); gl.uniform1f(u("B"), +to!.spin);
      gl.uniform2f(u("CA"), ...from!.middle); gl.uniform2f(u("CB"), ...to!.middle);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.POINTS, 0, total);
    };
    frame = requestAnimationFrame(tick);
    const onMove = (e: PointerEvent) => { pointer[0] = e.clientX; pointer[1] = e.clientY; };
    addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(frame); removeEventListener("pointermove", onMove); };
  }, []);

  const { title, text } = words[scene];
  return (
    <div className={s.dots} data-scene={scene}>
      <canvas ref={canvas} aria-hidden />
      <div key={scene} className={s.words}><h2>{title}</h2><p>{text}</p></div>
      {scene === "start" && <small className={s.note}>Every dot is one of my {total.toLocaleString("en")} contributions.</small>}
      {scene === "year" && <div className={s.names}>{months.map(([m], i) => <span key={i}>{m}</span>)}</div>}
      <div key={`${scene}a`} className={s.area}>
        {scene === "top" && top.map((p, i) => <b key={p.name} className={s.label} style={{ left: `${spots[i][0] * 100}%`, top: `calc(${spots[i][1] * 100}% + ${((Math.sqrt((p.commits / 186) * total) / 145) * 100).toFixed(1)}cqmin)` }}>{p.name}<small>{p.commits} commits</small></b>)}
        {scene === "hour" && <b className={s.clock}>12 am<i>6 am</i><i>12 pm</i><i>6 pm</i></b>}
        {scene === "you" && <div className={s.you}><h3>The visitor</h3><dl><div><dt>Time here</dt><dd>{seconds} seconds</dd></div><div><dt>Dots pushed around</dt><dd>All of them</dd></div></dl></div>}
      </div>
    </div>
  );
}
