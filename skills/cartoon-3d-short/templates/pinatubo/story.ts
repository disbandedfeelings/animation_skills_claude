// "The Volcano That Cooled the World": timeline timed to the voice (voice/audio/words_new.json, 66.5 s).
// Camera grammar from the bridge short: smootherstep glides 18-40 f, cuts on big reframes, every hold creeps,
// impact kicks that flip sign every frame for 7 f.
import { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 2013;
export const D0 = 0; // ground height (build.ts reads it)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 3;

// ---------------- places ----------------
export const VOLC: V3 = [0, 0, -1500]; // volcano base centre
export const VR = 680; // base radius
export const CAMP: V3 = [260, 0, 300]; // evacuation camp
export const GLOBE: V3 = [20000, 0, 0]; export const GR = 100;
export const STRATO: V3 = [-6000, 2000, 0];
export const BEACH: V3 = [-20000, 0, 0];
export const OFFICE: V3 = [0, 0, 20000];
export const LAKE: V3 = [0, 0, 30000];
export const SEIS: V3 = [8, 0, 24]; // seismograph table
export const HUT_FALL: V3 = [-9, 0, 3]; // the hut whose roof gives way under wet ash

// ---------------- story events (seconds of the voice) ----------------
export const T_STEAM = 11.55, T_SHAKE = 14.1, T_BLOW = 18.3, T_RAIN = 21.9, T_ROOF = 24.95, T_SUMMIT = 27.15;
/** volcano height and crater radius over story time */
export const summitH = (tau: number) => 430 - 80 * smooth((tau - T_SUMMIT) / 1.3);
export const craterR = (tau: number) => 45 + 115 * smooth((tau - T_SUMMIT) / 1.3);
/** ash column growth 0..1 */
export const column = (tau: number) => (tau < T_BLOW ? 0 : easeOut((tau - T_BLOW) / 3.2));
/** the column thins from the bottom once the climax passes (so the summit collapse can be seen) */
export const colFade = (tau: number) => smooth((tau - 25.6) / 1.4);
export const ashy = (tau: number) => smooth((tau - T_BLOW - 0.5) / 4); // slopes turn grey

// ---------------- shots ----------------
export type SetName = "village" | "globe" | "strato" | "beach" | "office" | "lake";
export type ShotDef = { id: number; a: number; b: number; light: LightName; set: SetName; tau: (t: number) => number };
const real = (t: number) => t;
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 75, light: "day", set: "village", tau: (t) => 19.2 + t }, // hook: flash-forward to the eruption
  { id: 2, a: 75, b: 157, light: "space", set: "globe", tau: (t) => 56 + t }, // the whole planet, haze on, cooling
  { id: 3, a: 157, b: 315, light: "day", set: "village", tau: real }, // quiet for 500 years
  { id: 4, a: 315, b: 383, light: "day", set: "village", tau: real }, // April: steam
  { id: 5, a: 383, b: 445, light: "day", set: "village", tau: real }, // June: seismograph
  { id: 6, a: 445, b: 507, light: "day", set: "village", tau: real }, // everyone leaves
  { id: 7, a: 507, b: 657, light: "storm", set: "village", tau: real }, // June 15: it blows, 40 km column
  { id: 8, a: 657, b: 777, light: "storm", set: "village", tau: real }, // typhoon, wet ash, roof gives way
  { id: 9, a: 777, b: 850, light: "storm", set: "village", tau: real }, // the summit collapses
  { id: 10, a: 850, b: 906, light: "storm", set: "village", tau: real }, // aerial: the 2.5 km hole
  { id: 11, a: 906, b: 1013, light: "day", set: "village", tau: real }, // the camp: 5,000 lives saved
  { id: 12, a: 1013, b: 1116, light: "golden", set: "village", tau: real }, // something went much higher
  { id: 13, a: 1116, b: 1278, light: "day", set: "strato", tau: real }, // above the rain
  { id: 14, a: 1278, b: 1392, light: "space", set: "globe", tau: real }, // haze wraps the Earth
  { id: 15, a: 1392, b: 1476, light: "day", set: "beach", tau: real }, // beach umbrella
  { id: 16, a: 1476, b: 1554, light: "space", set: "globe", tau: real }, // a little sunlight bounces back
  { id: 17, a: 1554, b: 1680, light: "space", set: "globe", tau: real }, // 1992: -0.5 C
  { id: 18, a: 1680, b: 1797, light: "day", set: "office", tau: real }, // NASA forecast on target
  { id: 19, a: 1797, b: TOTAL, light: "day", set: "lake", tau: real }, // kayaks in the crater lake
];
export const XFADE: Record<number, number> = { 3: 8, 12: 8, 13: 8, 19: 10 };
export const FLASH_AT = 157;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mixC = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mixC(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });
const rolled = (s: (f: number) => Shot, roll: number) => (f: number): Shot => ({ ...s(f), roll });
const G = (v: V3) => add(GLOBE, v), Bc = (v: V3) => add(BEACH, v), O = (v: V3) => add(OFFICE, v), L = (v: V3) => add(LAKE, v), S = (v: V3) => add(STRATO, v), C2 = (v: V3) => add(CAMP, v);
const PEAK = (h = 300): V3 => [VOLC[0], h, VOLC[2]];

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: (f) => zoom([40, 12, 140], [0, 560, -1500], 50, pushK(f, 0, 0.0025), { roll: -0.03 }) },
    { f: 40, dur: 30, s: (f) => zoom([40, 12, 140], [0, 900, -1500], 56, pushK(f, 40, 0.003), { roll: 0.03 }) },
  ],
  2: [{ f: 75, s: (f) => dolly(G([-100, 110, 600]), G([0, 8, 0]), pushK(f, 75, 0.003, 0.006, 30), { fov: 36 }) }],
  3: [
    { f: 157, s: (f) => dolly([5, 1.75, 34], [-1, 1.2, 14], pushK(f, 157, 0.0022), { fov: 40 }) },
    { f: 240, dur: 36, s: (f) => zoom([5, 2.2, 34], [0, 260, -1500], 40, pushK(f, 240, 0.002)) }, // up the green slopes
  ],
  4: [{ f: 315, s: (f) => zoom([-14, 3.2, 46], [0, 380, -1500], 26, pushK(f, 315, 0.003, 0.006, 30), { roll: 0.02 }) }],
  5: [{ f: 383, s: (f) => dolly(add(SEIS, [2.0, 1.75, 4.4]), add(SEIS, [-0.15, 1.15, 0]), pushK(f, 383, 0.0025, 0.006, 30), { fov: 40, roll: -0.03 }) }],
  6: [{ f: 445, s: (f) => dolly([-9, 2.1, 30], [1, 1.3, 16], pushK(f, 445, 0.002), { fov: 42 }) }],
  7: [
    { f: 507, s: (f) => zoom([30, 8, 120], [0, 480, -1500], 40, pushK(f, 507, 0.002)) },
    { f: 560, dur: 40, s: (f) => zoom([30, 8, 120], [0, 1250, -1500], 60, pushK(f, 560, 0.0015), { roll: 0.04 }) }, // tilt up the column
  ],
  8: [{ f: 657, s: (f) => dolly(add(HUT_FALL, [5.5, 2.3, 13]), add(HUT_FALL, [0, 2.6, 0]), pushK(f, 657, 0.002, 0.006, 30), { fov: 42, roll: 0.02 }) }],
  9: [{ f: 777, s: (f) => zoom([-260, 40, 300], [0, 330, -1500], 34, pushK(f, 777, 0.0025, 0.006, 30)) }],
  10: [{ f: 850, s: (f) => dolly([0, 1150, -980], [0, 330, -1500], pushK(f, 850, 0.002), { fov: 44 }) }],
  11: [
    { f: 906, s: (f) => dolly(C2([0.6, 1.7, 9]), C2([0, 1.4, 0]), pushK(f, 906, 0.0022), { fov: 42 }) },
    { f: 1008, dur: 18, s: (f) => dolly(C2([0.6, 1.7, 9]), C2([0, 5, 0]), pushK(f, 1008, 0.002), { fov: 42 }) },
  ],
  12: [
    { f: 1013, s: (f) => zoom([80, 6, 200], [0, 470, -1500], 38, pushK(f, 1013, 0.0015)) },
    { f: 1050, dur: 40, s: (f) => zoom([80, 6, 200], [0, 1900, -1500], 52, pushK(f, 1050, 0.0015), { roll: -0.04 }) },
  ],
  13: [
    { f: 1116, s: (f) => dolly(S([0, -60, 760]), S([0, -40, -300]), pushK(f, 1116, 0.0012), { fov: 50 }) }, // side-on: haze above, clouds, rain below
    { f: 1225, dur: 30, s: (f) => dolly(S([0, -150, 700]), S([0, -230, -300]), pushK(f, 1225, 0.0015), { fov: 48, roll: 0.03 }) }, // down to the rain
  ],
  14: [{ f: 1278, s: (f) => dolly(G([60, 90, 580]), G([0, 5, 0]), pushK(f, 1278, 0.0012), { fov: 36 }) }],
  15: [{ f: 1392, s: (f) => dolly(Bc([3.2, 1.55, 6.6]), Bc([0, 1.25, 0]), pushK(f, 1392, 0.0025), { fov: 42 }) }],
  16: [{ f: 1476, s: (f) => dolly(G([-200, 60, 540]), G([30, 0, 0]), pushK(f, 1476, 0.0018), { fov: 38 }) }],
  17: [
    { f: 1554, s: (f) => dolly(G([0, 50, 560]), G([0, 5, 0]), pushK(f, 1554, 0.002), { fov: 36 }) },
    { f: 1620, dur: 30, s: (f) => dolly(G([0, 50, 560]), G([0, 5, 0]), pushK(f, 1620, 0.004), { fov: 36, roll: 0.035 }) },
  ],
  18: [
    { f: 1680, s: (f) => dolly(O([0.6, 1.55, 5.8]), O([0.45, 1.45, -0.6]), pushK(f, 1680, 0.0022), { fov: 42 }) },
    { f: 1765, dur: 22, s: (f) => dolly(O([0.55, 1.6, 4.6]), O([0.45, 1.5, -0.6]), pushK(f, 1765, 0.002), { fov: 42, roll: -0.03 }) },
  ],
  19: [
    { f: 1797, s: (f) => dolly(L([3, 1.6, 9]), L([0, 0.6, 0]), pushK(f, 1797, 0.0022), { fov: 40 }) },
    { f: 1880, dur: 40, s: (f) => dolly(L([6, 4.5, 15]), L([0, 0.5, -3]), pushK(f, 1880, 0.0015), { fov: 44 }) },
    { f: 1945, s: (f): Shot => { const u = glide((f - 1945) / 68), w = Math.sqrt(u); return { pos: L([6 - 6 * u, 4.5 + 120 * w, 15 + 25 * u]), look: L([0, 0.5 - 2 * u, -3 - 37 * u]), fov: 44 + 10 * u, roll: 0 }; } }, // crane up over the lake
  ],
};

const KICKS: [number, number][] = [
  ...Array.from({ length: 16 }, (_, i) => [T_SHAKE + i * 0.14, 0.35 + 0.02 * i] as [number, number]),
  [T_BLOW, 1.8], [T_BLOW + 0.35, 0.9], [T_ROOF, 1.2], [T_SUMMIT, 1.4], [T_SUMMIT + 0.5, 0.7],
];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
/** kicks only in the shots where the event is on screen */
const KICK_SHOTS = new Set([5, 7, 8, 9]);
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = KICK_SHOTS.has(id) ? kickAt(T(f)) : 0;
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const Ld = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * Ld * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};

// ---------------- lens ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
  { f: 0, cInf: 0 },
  { f: 157, cInf: 12, focus: () => [-1, 1.4, 14] }, // villagers in the paddy
  { f: 240, dur: 36, cInf: 0 },
  { f: 383, cInf: 14 }, // seismograph close-up
  { f: 445, cInf: 9 }, // evacuation
  { f: 507, cInf: 0 },
  { f: 657, cInf: 10 }, // hut
  { f: 777, cInf: 0 },
  { f: 906, cInf: 11 }, // camp
  { f: 1013, cInf: 0 },
  { f: 1392, cInf: 12 }, // beach
  { f: 1476, cInf: 0 },
  { f: 1680, cInf: 10 }, // office
  { f: 1797, cInf: 9 }, // kayaks
  { f: 1945, dur: 40, cInf: 0 },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};

// ---------------- on-screen labels (2D overlay; user rule: captions + short labels ON) ----------------
export type Label = { a: number; b: number; text: string; x: number; y: number; size?: number; col?: string; rot?: number };
export const LABELS: Label[] = [
  { a: 216, b: 300, text: "500 YEARS", x: 540, y: 330 },
  { a: 322, b: 383, text: "APRIL 1991", x: 540, y: 300 },
  { a: 386, b: 445, text: "JUNE 1991", x: 540, y: 300 },
  { a: 520, b: 600, text: "JUNE 15, 1991", x: 540, y: 300, col: "#d9432f" },
  { a: 606, b: 657, text: "40 km", x: 760, y: 520, size: 120, col: "#d9432f", rot: 0.05 },
  { a: 868, b: 906, text: "2.5 km", x: 540, y: 360, size: 120, col: "#d9432f" },
  { a: 960, b: 1013, text: "5,000+ LIVES SAVED", x: 540, y: 300, col: "#2f9a4a" },
  { a: 1124, b: 1215, text: "20 MILLION TONS", x: 540, y: 300 },
  { a: 1560, b: 1680, text: "1992", x: 540, y: 300 },
  { a: 1642, b: 1680, text: "-0.5 °C", x: 330, y: 470, size: 120, col: "#2f6fd0", rot: -0.05 },
];
