/*
  Ava's avatar: a cloud of particles drawn on a 2D canvas.
  - State shapes: sphere (idle / listening), ring (speaking), orbit (thinking).
  - showIcon() draws a simple line icon with the particles for a few seconds
    (database, card, cloud...), matching the section Ava is showing.
  - It reacts to the audio level of the conversation.
  No dependencies. Pauses when the tab is hidden.
*/

export type AvatarState = "idle" | "listening" | "speaking" | "thinking";

type Vec = { x: number; y: number; z: number };

const SKY = [56, 189, 248];
const VIOLET = [167, 139, 250];

/* Line icons, SVG path data in a 24x24 box (stroked) */
export const ICONS = {
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  layers: "M12 3 2 8l10 5 10-5z M2 12.5l10 5 10-5 M2 17l10 5 10-5",
  code: "M8 6 2 12l6 6 M16 6l6 6-6 6 M14 3l-4 18",
  voice: "M3 10v4 M7.5 6v12 M12 2.5v19 M16.5 6v12 M21 10v4",
  funnel: "M3 4h18l-7 8.5V19l-4 2v-8.5z",
  card: "M2.5 6h19v12h-19z M2.5 10h19 M6 14.5h5",
  chat: "M4 4h16v12H9l-5 4z M8 9h8 M8 12h5",
  cloud: "M7 19h10.5a4.5 4.5 0 0 0 .6-9A6.5 6.5 0 0 0 5.6 9.2 5 5 0 0 0 7 19z",
  flow: "M3 6a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0 M16 6a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0 M9.5 18a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0 M8 6h8 M6.5 8l4.5 7.8 M17.5 8 13 15.8",
  check: "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0 M7.5 12.5l3 3 6-7",
  chart: "M3 21h18 M6 21v-6 M11 21V5 M16 21V11 M21 21v-9",
  alert: "M12 3 2 20.5h20z M12 10v5 M12 17.6v.4",
  sparkle: "M12 2.5l2.3 7.2 7.2 2.3-7.2 2.3L12 21.5l-2.3-7.2L2.5 12l7.2-2.3z",
  bolt: "M13.5 2 4 14h7l-1.5 8L19 10h-7z",
  cap: "M1.5 9 12 4l10.5 5L12 14z M6 11.2V16c0 1.6 2.7 3.2 6 3.2s6-1.6 6-3.2v-4.8",
  doc: "M6 2.5h8.5l4.5 4.5v14.5H6z M14 2.5V7h5 M9 12h7 M9 15.5h7 M9 19h4",
  plane: "M21.5 2.5 10.5 13.5 M21.5 2.5l-7 19-4-8-8-4z",
  split: "M12 21v-8 M12 13 5 5 M12 13l7-8 M5 5v4.5 M5 5h4.5 M19 5h-4.5 M19 5v4.5",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
} as const;
export type IconName = keyof typeof ICONS;

type ShapeKey = "sphere" | "ring" | "orbit" | `icon:${IconName}`;

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/* ---------- shape generators: N points in roughly [-1, 1], y grows downwards ---------- */

function sphere(n: number): Vec[] {
  const pts: Vec[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r });
  }
  return pts;
}

// Speaking: a flat ring facing the visitor, it pulses with the voice
function ring(n: number): Vec[] {
  const pts: Vec[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rand(-0.01, 0.01);
    const r = 0.82 + rand(-0.07, 0.07);
    pts.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, z: rand(-0.06, 0.06) });
  }
  return pts;
}

// Thinking: three tilted orbits around a small core
function orbit(n: number): Vec[] {
  const pts: Vec[] = [];
  const tilts = [0.35, -0.6, 1.2];
  for (let i = 0; i < n; i++) {
    if (i % 5 === 0) {
      const u = rand(-1, 1), a = rand(0, Math.PI * 2), r = Math.sqrt(1 - u * u) * 0.18;
      pts.push({ x: Math.cos(a) * r, y: u * 0.18, z: Math.sin(a) * r });
      continue;
    }
    const t = tilts[i % 3];
    const a = rand(0, Math.PI * 2);
    const r = 0.85 + rand(-0.03, 0.03);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    pts.push({ x, y: z * Math.sin(t), z: z * Math.cos(t) });
  }
  return pts;
}

// A line icon drawn with particles, centred in [-1, 1].
function icon(n: number, name: IconName): Vec[] {
  if (typeof document === "undefined" || typeof Path2D === "undefined") return sphere(n);
  const size = 200;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return sphere(n);
  const k = size / 28; // 24-unit icon with a small margin
  ctx.setTransform(k, 0, 0, k, 2 * k, 2 * k);
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D(ICONS[name]));
  const data = ctx.getImageData(0, 0, size, size).data;
  const filled: [number, number][] = [];
  for (let y = 0; y < size; y += 2) for (let x = 0; x < size; x += 2) if (data[(y * size + x) * 4 + 3] > 128) filled.push([x, y]);
  if (!filled.length) return sphere(n);
  const pts: Vec[] = [];
  for (let i = 0; i < n; i++) {
    const [x, y] = filled[(Math.random() * filled.length) | 0];
    pts.push({ x: (x / size - 0.5) * 2, y: (y / size - 0.5) * 2, z: rand(-0.05, 0.05) });
  }
  return pts;
}

/* ---------- engine ---------- */

export class AvatarEngine {
  private ctx: CanvasRenderingContext2D;
  private n: number;
  private cur: Vec[];
  private shapes = new Map<ShapeKey, Vec[]>();
  private target: Vec[];
  private shape: ShapeKey = "sphere";
  private state: AvatarState = "idle";
  private iconTimer: ReturnType<typeof setTimeout> | undefined;
  private angle = 0;
  private level = 0;
  private active = false;
  private raf = 0;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private slow: boolean;
  private ro: ResizeObserver;
  private onVis = () => (document.hidden ? this.stop() : this.start());

  constructor(private canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas 2D not available");
    this.ctx = ctx;
    this.slow = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.n = window.innerWidth < 640 ? 520 : 900;
    this.target = this.get("sphere");
    this.cur = this.target.map((p) => ({ x: p.x * 0.2, y: p.y * 0.2, z: p.z * 0.2 }));

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.resize();
    document.addEventListener("visibilitychange", this.onVis);
    this.start();
  }

  private get(key: ShapeKey) {
    let pts = this.shapes.get(key);
    if (!pts) {
      if (key === "ring") pts = ring(this.n);
      else if (key === "orbit") pts = orbit(this.n);
      else if (key.startsWith("icon:")) pts = icon(this.n, key.slice(5) as IconName);
      else pts = sphere(this.n);
      this.shapes.set(key, pts);
    }
    return pts;
  }

  private apply(key: ShapeKey) {
    if (key === this.shape) return;
    this.shape = key;
    this.target = this.get(key);
  }

  private stateShape(): ShapeKey {
    return this.state === "speaking" ? "ring" : this.state === "thinking" ? "orbit" : "sphere";
  }

  /* idle / listening / speaking / thinking. An icon on screen keeps priority. */
  setState(s: AvatarState) {
    this.state = s;
    if (!this.iconTimer) this.apply(this.stateShape());
  }

  /* Draw an icon with the particles, then go back to the state shape */
  showIcon(name: IconName, ms = 4500) {
    clearTimeout(this.iconTimer);
    this.apply(`icon:${name}`);
    this.iconTimer = setTimeout(() => {
      this.iconTimer = undefined;
      this.apply(this.stateShape());
    }, ms);
  }

  /* 0..1 audio level of whoever is talking */
  setLevel(v: number) {
    this.level = Math.max(0, Math.min(1, v));
  }

  /* connected: brighter and faster */
  setActive(v: boolean) {
    this.active = v;
  }

  destroy() {
    clearTimeout(this.iconTimer);
    this.stop();
    this.ro.disconnect();
    document.removeEventListener("visibilitychange", this.onVis);
  }

  private start() {
    if (!this.raf) this.raf = requestAnimationFrame(this.frame);
  }

  private stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = r.width;
    this.h = r.height;
    this.canvas.width = Math.max(1, Math.round(r.width * this.dpr));
    this.canvas.height = Math.max(1, Math.round(r.height * this.dpr));
  }

  private frame = (t: number) => {
    this.raf = requestAnimationFrame(this.frame);
    this.drawAvatar(t / 1000);
  };

  private drawAvatar(time: number) {
    const { ctx, w, h, dpr } = this;
    if (!w || !h) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";

    // Spin the 3D shapes; turn the flat ones back to face the visitor
    const speed = this.slow ? 0.0015 : this.active ? 0.006 : 0.003;
    const spins = this.shape === "sphere" || this.shape === "orbit";
    if (spins) this.angle += this.shape === "orbit" ? speed * 3 : speed;
    else {
      this.angle = Math.atan2(Math.sin(this.angle), Math.cos(this.angle));
      this.angle *= 0.9;
    }
    const cos = Math.cos(this.angle), sin = Math.sin(this.angle);

    const breathe = 1 + Math.sin(time * 1.6) * 0.025;
    const isIcon = this.shape.startsWith("icon:");
    const scale = Math.min(w, h) * (isIcon ? 0.4 : this.shape === "sphere" ? 0.34 : 0.38) * breathe;
    const cx = w / 2, cy = h / 2;
    const lvl = this.level;
    const morph = this.slow ? 0.04 : 0.075;
    const base = this.active ? 0.9 : 0.6;
    const size = Math.max(1, Math.min(w, h) / 160);

    for (let i = 0; i < this.n; i++) {
      const c = this.cur[i], tg = this.target[i];
      c.x += (tg.x - c.x) * morph;
      c.y += (tg.y - c.y) * morph;
      c.z += (tg.z - c.z) * morph;

      // audio: push particles outwards with a per-particle wobble
      const wob = 1 + lvl * (isIcon ? 0.04 : 0.18 + 0.22 * Math.sin(i * 12.9898 + time * 9));
      const x = c.x * wob, y = c.y * wob, z = c.z * wob;

      const rx = x * cos - z * sin;
      const rz = x * sin + z * cos;
      const persp = 1 / (1.9 - rz * 0.6);
      const px = cx + rx * scale * persp * 1.9;
      const py = cy + y * scale * persp * 1.9;

      const k = Math.min(1, Math.max(0, (y + 1) / 2));
      const r = SKY[0] + (VIOLET[0] - SKY[0]) * k;
      const g = SKY[1] + (VIOLET[1] - SKY[1]) * k;
      const b = SKY[2] + (VIOLET[2] - SKY[2]) * k;
      const depth = Math.min(1, Math.max(0.15, (rz + 1.2) / 2.2));
      ctx.fillStyle = `rgba(${r | 0},${g | 0},${b | 0},${(base * depth + lvl * 0.25).toFixed(3)})`;
      const s = size * (0.6 + depth);
      ctx.fillRect(px - s / 2, py - s / 2, s, s);
    }
    ctx.globalCompositeOperation = "source-over";
  }
}
