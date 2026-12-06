// "Claude skills" promo: timeline timed to the voice (promo/voice/audio/words_new.json, 54.0 s). The village and
// volcano are the Pinatubo world (the montage of "it built a whole world"); studio, gallery and repo board are new.
// Camera grammar from the bridge short: smootherstep glides 18-40 f, cuts on big reframes, every hold creeps,
// impact kicks that flip sign every frame for 7 f.
import { LightName } from "./lights";
export const FPS = 30;
export const TOTAL = 1640;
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
export const STUDIO: V3 = [0, 0, 40000];
export const GALLERY: V3 = [0, 0, 50000];
export const BOARD: V3 = [0, 0, 60000];
/** laptop in the studio: base centre, screen centre, screen normal (toward the creator-left and the lens) */
export const LAP: V3 = [STUDIO[0] + 0.35, 0.97, STUDIO[2] - 0.55];
export const SCREEN_N: V3 = [-0.42, 0.18, 0.89];
export const SCREEN_C: V3 = [LAP[0] - 0.05, LAP[1] + 0.2, LAP[2] - 0.1];
export const GX = [0, 2.6, 5.2, 7.8, 10.4, 13.0]; // gallery frame centres (x, relative)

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
export type SetName = "village" | "globe" | "strato" | "beach" | "office" | "lake" | "studio" | "gallery" | "board";
export type ShotDef = { id: number; a: number; b: number; light: LightName; set: SetName; tau: (t: number) => number; scene?: string };
const real = (t: number) => t;
const at = (v: number) => (t: number) => v + (t - 0) * 0; // frozen story time
const run2 = (v: number, f0: number) => (t: number) => v + (t - f0 / 30);
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 110, light: "day", set: "village", tau: (t) => 19.2 + t, scene: "erupt" }, // hook: the eruption Claude built
  { id: 2, a: 110, b: 168, light: "day", set: "studio", tau: real, scene: "code" }, // "made by Claude, from code"
  { id: 3, a: 168, b: 288, light: "day", set: "studio", tau: real, scene: "prompt" }, // one sentence typed
  { id: 4, a: 288, b: 390, light: "day", set: "studio", tau: real, scene: "work" }, // script, facts, voice
  { id: 5, a: 390, b: 444, light: "day", set: "village", tau: run2(9, 390), scene: "calm" }, // a whole world
  { id: 6, a: 444, b: 462, light: "day", set: "village", tau: run2(9, 444), scene: "huts" }, // houses
  { id: 7, a: 462, b: 476, light: "day", set: "village", tau: run2(31.5, 462), scene: "camp" }, // people
  { id: 8, a: 476, b: 505, light: "storm", set: "village", tau: run2(20.6, 476), scene: "erupt" }, // a volcano
  { id: 9, a: 505, b: 525, light: "storm", set: "village", tau: run2(23.4, 505), scene: "typhoon" }, // the weather
  { id: 10, a: 525, b: 566, light: "day", set: "village", tau: run2(9, 525), scene: "crane" }, // aimed the cameras
  { id: 11, a: 566, b: 637, light: "day", set: "studio", tau: real, scene: "timeline" }, // captions + music
  { id: 12, a: 637, b: 685, light: "day", set: "studio", tau: real, scene: "render" }, // rendered it
  { id: 13, a: 685, b: 768, light: "day", set: "studio", tau: real, scene: "relax" }, // luckily
  { id: 14, a: 768, b: 880, light: "day", set: "gallery", tau: real, scene: "hall" }, // unluckily: every style
  { id: 15, a: 880, b: 1060, light: "day", set: "studio", tau: real, scene: "card" }, // a skill = a recipe card
  { id: 16, a: 1060, b: 1310, light: "day", set: "gallery", tau: real, scene: "tour" }, // the styles one by one
  { id: 17, a: 1310, b: 1400, light: "day", set: "board", tau: real, scene: "link" }, // free on GitHub
  { id: 18, a: 1400, b: 1565, light: "day", set: "board", tau: real, scene: "cta" }, // star, follow, subscribe
  { id: 19, a: 1565, b: TOTAL, light: "day", set: "studio", tau: real, scene: "wink" }, // made with them too
];
void at;
export const XFADE: Record<number, number> = { 5: 6, 14: 8, 17: 8 };
export const FLASH_AT = 168;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- what the laptop screen and the board show ----------------
export const T_TYPE0 = 7.45, T_TYPE1 = 9.3; // the prompt types itself
export const T_SCRIPT = 10.0, T_FACTS = 11.0, T_VOICE = 11.85, T_TL = 18.7, T_MUSIC = 20.1, T_REND0 = 21.4, T_REND1 = 22.5;
export const T_SKILL = 30.2, T_CARD = 31.6, T_STEPS = [33.9, 34.3, 34.55, 34.8, 35.0];
export const T_STAR = 46.8, T_FOLLOW = 47.84, T_SUB = 48.4, T_MORE = 50.6;
export const GT = [36.2, 37.98, 39.26, 40.54, 41.58, 42.54]; // the gallery tour stops (stick, 3D, Minecraft, space, Blender, Roblox)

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
const sc = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });
const St = (v: V3) => add(STUDIO, v), Ga = (v: V3) => add(GALLERY, v), Bo = (v: V3) => add(BOARD, v), C2 = (v: V3) => add(CAMP, v);
/** in front of the laptop screen, `d` metres out along its normal */
const screenCam = (d: number, f: number, f0: number, rate: number, punch = 0, rest: Partial<Cam> = {}): Shot =>
  dolly(add(SCREEN_C, add(sc(SCREEN_N, d), [0, 0.02, 0])), SCREEN_C, pushK(f, f0, rate, punch), { fov: 40, ...rest });

const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: (f) => zoom([40, 12, 140], [0, 560, -1500], 50, pushK(f, 0, 0.0025), { roll: -0.03 }) },
    { f: 50, dur: 34, s: (f) => zoom([40, 12, 140], [0, 900, -1500], 56, pushK(f, 50, 0.003), { roll: 0.03 }) },
  ],
  2: [{ f: 110, s: (f) => screenCam(1.8, f, 110, 0.003, 0.006, { roll: -0.03 }) }],
  3: [
    { f: 168, s: (f) => dolly(St([0.9, 1.5, 2.3]), St([-0.15, 1.3, -0.8]), pushK(f, 168, 0.0022), { fov: 42 }) },
    { f: 218, dur: 26, s: (f) => screenCam(1.8, f, 218, 0.0025) }, // over to the screen as the prompt types
  ],
  4: [{ f: 288, s: (f) => screenCam(1.8, f, 288, 0.0022, 0, { roll: 0.02 }) }],
  5: [{ f: 390, s: (f) => zoom([5, 2.2, 34], [0, 260, -1500], 40, pushK(f, 390, 0.003)) }],
  6: [{ f: 444, s: (f) => dolly([-7, 2.0, 17], [-19, 2.6, 4], pushK(f, 444, 0.004), { fov: 42 }) }],
  7: [{ f: 462, s: (f) => dolly(C2([0.6, 1.7, 9]), C2([0, 1.4, 0]), pushK(f, 462, 0.004), { fov: 42 }) }],
  8: [{ f: 476, s: (f) => zoom([30, 8, 120], [0, 700, -1500], 52, pushK(f, 476, 0.004), { roll: 0.03 }) }],
  9: [{ f: 505, s: (f) => dolly(add(HUT_FALL, [5.5, 2.3, 13]), add(HUT_FALL, [0, 2.6, 0]), pushK(f, 505, 0.004), { fov: 42 }) }],
  10: [{ f: 525, s: (f): Shot => { const u = glide((f - 525) / 41); return { pos: [60 - 110 * u, 6 + 70 * u, 70 - 20 * u], look: [-10 * u, 30 + 60 * u, -300], fov: 46, roll: -0.04 + 0.08 * u }; } }],
  11: [{ f: 566, s: (f) => screenCam(1.8, f, 566, 0.0025, 0, { roll: -0.02 }) }],
  12: [{ f: 637, s: (f) => screenCam(1.75, f, 637, 0.004, 0.007) }],
  13: [{ f: 685, s: (f) => dolly(St([-0.2, 1.55, 2.9]), St([-0.4, 1.35, -0.8]), pushK(f, 685, 0.0022), { fov: 42 }) }],
  14: [{ f: 768, s: (f) => dolly(Ga([-1.8, 1.55, 5.6]), Ga([4.2, 1.5, -2.2]), pushK(f, 768, 0.0018), { fov: 48, roll: 0.03 }) }],
  15: [
    { f: 880, s: (f) => dolly(St([0.5, 1.6, 2.6]), St([0.2, 1.5, -0.5]), pushK(f, 880, 0.002), { fov: 42 }) },
    { f: 940, dur: 30, s: (f) => dolly(St([0.25, 1.62, 2.5]), St([0.2, 1.86, -0.4]), pushK(f, 940, 0.0015), { fov: 42 }) }, // into the recipe card
  ],
  16: [
    { f: 1060, s: (f) => dolly(Ga([GX[0], 1.5, 2.4]), Ga([GX[0], 1.45, -2]), pushK(f, 1060, 0.0015), { fov: 44 }) },
    ...GX.slice(1).map((x, i) => ({ f: Math.round(GT[i + 1] * 30) - 10, dur: 18, s: (f: number) => dolly(Ga([x, 1.5, 2.4]), Ga([x, 1.45, -2]), pushK(f, Math.round(GT[i + 1] * 30) - 10, 0.0015), { fov: 44, roll: i % 2 ? 0.02 : -0.02 }) })),
  ],
  17: [{ f: 1310, s: (f) => dolly(Bo([0.5, 2.3, 10.2]), Bo([0.2, 2.2, -2]), pushK(f, 1310, 0.0018), { fov: 42 }) }],
  18: [
    { f: 1400, s: (f) => dolly(Bo([0.3, 2.2, 9.4]), Bo([0.2, 2.15, -2]), pushK(f, 1400, 0.0015), { fov: 42 }) },
    { f: 1480, dur: 30, s: (f) => dolly(Bo([0.5, 2.1, 8.4]), Bo([0.35, 2.05, -2]), pushK(f, 1480, 0.0015), { fov: 42, roll: 0.03 }) },
  ],
  19: [{ f: 1565, s: (f) => dolly(St([-0.4, 1.6, 2.2]), St([-0.55, 1.45, -1.0]), pushK(f, 1565, 0.003, 0.006, 30), { fov: 40 }) }],
};
const KICKS: [number, number][] = [[T_STAR, 0.9], [T_FOLLOW, 0.7], [T_SUB, 0.9]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
const KICK_SHOTS = new Set([18]);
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
  { f: 168, cInf: 8, focus: () => St([-0.55, 1.6, -1.0]) }, // creator at the desk
  { f: 218, cInf: 0 }, // screen close-ups stay sharp: the text has to read
  { f: 462, cInf: 10 }, // camp
  { f: 476, cInf: 0 },
  { f: 685, cInf: 9, focus: () => St([-0.55, 1.6, -1.0]) },
  { f: 768, cInf: 4 },
  { f: 880, cInf: 3 }, // recipe card: mild only
  { f: 1060, cInf: 6 },
  { f: 1310, cInf: 0 },
  { f: 1565, cInf: 9, focus: () => St([-0.55, 1.6, -1.0]) },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};

// ---------------- on-screen labels ----------------
export type Label = { a: number; b: number; text: string; x: number; y: number; size?: number; col?: string; rot?: number };
export const REPO = "github.com/disbandedfeelings/animation_skills_claude";
export const LABELS: Label[] = [
  { a: 118, b: 168, text: "MADE WITH CODE", x: 540, y: 300 },
  { a: 400, b: 444, text: "BUILT BY CLAUDE", x: 540, y: 300, col: "#2f6fd0" },
];
