// Who and what is on screen in each shot of the Pinatubo short: our own cast (farmers, kid, volcanologist, NASA
// scientist, tourists) as lit billboards from castcore, plus painted effect cards (steam, ash column, rain, falling
// ash, dust ring, sulfur haze, zzz, little plane). Everything here is a pure function of (shot, time, camera).
import * as THREE from "three";
import { Pen, INK, Outfit, Expr, FrontOpts, SideOpts, fxBurst } from "./toon";
import { CamInfo, Stage, person, blob, lidAt, q, hh, viewOf, setLight, findSun, SUN, LEAD, Who } from "./castcore";
import {
  SHOTS, V3, VOLC, colFade, CAMP, SEIS, HUT_FALL, BEACH, OFFICE, LAKE, STRATO, T_STEAM, T_BLOW, T_RAIN, T_ROOF, T_SUMMIT, summitH, craterR, column, smooth, clamp01, FPS,
} from "./story";

// ---------------- outfits (our own cast) ----------------
const FARMER: Outfit = { jacket: "#f1ece0", pants: "#3b5b9a", boots: "#6a4a32", hat: "salakot", skin: "#c99067" };
const FARMER2: Outfit = { jacket: "#d9573f", pants: "#3d4440", boots: "#4a3426", hat: "hair", hair: "#1d1a22", skin: "#e0a87a", dress: "#2f7a6a" };
const KIDO: Outfit = { jacket: "#3fa35b", pants: "#2f4a8a", boots: "#f4f1ea", hat: "hair", hair: "#1d1a22", skin: "#d9a070", build: "kid" };
const ELDER: Outfit = { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#4a3426", hat: "salakot", skin: "#b9805a", build: "stout" };
const VOLCANOLOGIST: Outfit = { jacket: "#f08a2c", pants: "#3b3f52", boots: "#4a3426", hat: "hardhat", cap: "#f2c230", skin: "#e8b88a" };
const NASA: Outfit = { jacket: "#f4f1ea", pants: "#3b3f52", boots: "#3a2a20", hat: "hair", hair: "#6a4a30", skin: "#ffe2c2", build: "stout" };
const TOUR1: Outfit = { jacket: "#f2b52a", pants: "#2f5f8a", boots: "#f4f1ea", hat: "cap", cap: "#e2453c", skin: "#f5c9a0" };
const TOUR2: Outfit = { jacket: "#f2b52a", pants: "#3b3f52", boots: "#f4f1ea", hat: "hair", hair: "#3a2a1a", skin: "#ecd0b6" };
const SUNNY: Outfit = { jacket: "#e2453c", pants: "#f2d14a", boots: "#ffe2c2", hat: "cap", cap: "#ffffff", skin: "#f5c9a0" };
const W = (i: number, o: Outfit, k: string): Who => ({ i, o, okey: k });

// ---------------- painted effect cards ----------------
/** cartoon puff: ink rim around the union of blobs, base fill, light cap upper-left, shade lower-right */
export const puff = (col: string, lite: string, dark: string, seed: number) => (p: Pen) => {
  const g = p.g, R = (k: number) => hh(seed, k);
  const bl: [number, number, number][] = [];
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + R(i) * 0.6, d = 38 + 26 * R(i + 9); bl.push([128 + Math.cos(a) * d, 132 + Math.sin(a) * d * 0.8, 44 + 22 * R(i + 20)]); }
  bl.push([128, 128, 66]);
  const circ = (x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
  for (const [x, y, r] of bl) circ(x, y, r + 6, INK);
  for (const [x, y, r] of bl) circ(x, y, r, dark);
  for (const [x, y, r] of bl) circ(x - r * 0.12, y - r * 0.16, r * 0.86, col);
  for (const [x, y, r] of bl) if (y < 140) circ(x - r * 0.28, y - r * 0.3, r * 0.42, lite);
};
const ASH = ["#8d8790", "#b3adb5", "#5f5a66"], STEAM = ["#f3f1ee", "#ffffff", "#c9cad6"], SO2 = ["#f1e3a3", "#fff6cf", "#cdb97a"], DUST = ["#a89c8e", "#cdc2b3", "#7a6f66"];
const zzz = (p: Pen) => { const g = p.g; g.font = "700 150px Poppins, sans-serif"; g.lineWidth = 16; g.strokeStyle = INK; g.fillStyle = "#ffffff"; g.lineJoin = "round"; g.strokeText("Z", 40, 170); g.fillText("Z", 40, 170); };
const streak = (p: Pen) => { const g = p.g; const gr = g.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, "rgba(90,130,200,0)"); gr.addColorStop(1, "rgba(70,110,190,0.95)"); g.fillStyle = gr; g.fillRect(5, 0, 6, 128); };
const ashFlake = (p: Pen) => { p.ell(16, 16, 10, 8, "#6d6870", 3); };
const plane = (p: Pen) => {
  p.poly([[20, 60], [200, 50], [236, 62], [200, 74], [20, 66]], "#f4f1ea", 5);
  p.poly([[90, 60], [140, 20], [156, 20], [120, 62]], "#d9e2ee", 4);
  p.poly([[90, 66], [140, 104], [156, 104], [120, 64]], "#c9d2de", 4);
  p.poly([[24, 60], [40, 34], [52, 34], [44, 60]], "#d9432f", 4);
};
const spanArrow = (p: Pen) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  for (const [c, w] of [[INK, 18], ["#ffe14d", 9]] as const) {
    g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(20, 32); g.lineTo(492, 32);
    g.moveTo(52, 10); g.lineTo(20, 32); g.lineTo(52, 54); g.moveTo(460, 10); g.lineTo(492, 32); g.lineTo(460, 54); g.stroke();
  }
};
const steamPuff = (seed: number) => puff(STEAM[0], STEAM[1], STEAM[2], seed);

type FxArgs = { x: number; y: number; z: number; s: number; key: string; draw: (p: Pen) => void; soft?: boolean; rot?: number; cw?: number; ch?: number; flat?: boolean; h?: number };
const card = (out: Stage, a: FxArgs) => out.fx.push({ key: a.key, cw: a.cw ?? 256, ch: a.ch ?? 256, draw: a.draw, x: a.x, y: a.y, z: a.z, w: a.s, h: a.h ?? a.s, soft: a.soft, rot: a.rot, flat: a.flat });

// ---------------- volcano effects ----------------
const steamFx = (tau: number, out: Stage, k = 1) => {
  const H = summitH(tau);
  for (let i = 0; i < 9; i++) {
    const u = ((tau - T_STEAM) * 0.22 + i / 9) % 1;
    if (tau < T_STEAM + (i / 9) * 4.5) continue;
    const s = (120 + 230 * u) * k;
    card(out, { key: `steam${i % 3}`, draw: steamPuff(i % 3 + 1), x: VOLC[0] + 18 * Math.sin(i * 2.1) + u * 60, y: H + 20 + u * 260, z: VOLC[2], s, soft: true });
  }
};
const ashColumn = (tau: number, out: Stage, H: number) => {
  const c = column(tau);
  if (c <= 0) return;
  const top = H + 2100 * c, n = 46;
  const fade = colFade(tau);
  for (let i = 0; i < n; i++) {
    const v = i / (n - 1), y = H + (top - H) * v;
    if (y > top || v < fade * 0.9) continue;
    const wob = Math.sin(i * 1.7 + tau * 0.8) * (30 + 80 * v), r = 95 + 170 * v + 50 * hh(i, 3);
    card(out, { key: `ash${i % 4}`, draw: puff(ASH[0], ASH[1], ASH[2], i % 4 + 10), x: VOLC[0] + wob + (hh(i) - 0.5) * 60, y, z: VOLC[2] + 30, s: r * 2 });
  }
  // umbrella cloud spreading at the top
  const um = clamp01((c - 0.55) / 0.45);
  for (let i = 0; i < 12 && um > 0; i++) {
    const a = (i / 12) * Math.PI * 2, d = (160 + 560 * um) * (0.6 + 0.4 * hh(i, 7));
    card(out, { key: `ash${i % 4}`, draw: puff(ASH[0], ASH[1], ASH[2], i % 4 + 10), x: VOLC[0] + Math.cos(a) * d, y: top - 60 + Math.sin(a) * 40, z: VOLC[2] + Math.sin(a) * d * 0.3, s: 340 + 160 * um });
  }
  // pyroclastic skirt rolling down the flanks
  if (tau > T_BLOW + 0.3 && fade < 0.5) for (let i = 0; i < 10; i++) {
    const u = clamp01((tau - T_BLOW - 0.3) / 2.5), a = -1.2 + (i / 9) * 2.4, d = 80 + 360 * u * (0.7 + 0.3 * hh(i, 5));
    card(out, { key: `ash${i % 4}`, draw: puff(ASH[0], ASH[1], ASH[2], i % 4 + 10), x: VOLC[0] + Math.sin(a) * d, y: Math.max(50, H * (1 - d / 680)) + 40, z: VOLC[2] + Math.cos(a) * d, s: 170 + 80 * u });
  }
};
const so2Plume = (t: number, out: Stage, H: number) => {
  const rise = clamp01((t - 33.6) / 3.4);
  for (let i = 0; i < 26; i++) {
    const v = i / 25, y = H + 260 + 1900 * v * rise;
    if (v > rise + 0.05) continue;
    card(out, { key: `so2${i % 3}`, draw: puff(SO2[0], SO2[1], SO2[2], i % 3 + 20), x: VOLC[0] + Math.sin(i * 1.3 + t) * 50 * v, y, z: VOLC[2] + 40, s: 220 + 160 * v, soft: true });
  }
};

// ---------------- weather near the lens ----------------
const nearRain = (cam: THREE.PerspectiveCamera, t: number, out: Stage, n = 70, ash = 0) => {
  const fw = new THREE.Vector3(), rt = new THREE.Vector3(), up = new THREE.Vector3();
  cam.getWorldDirection(fw); rt.crossVectors(fw, cam.up).normalize(); up.crossVectors(rt, fw).normalize();
  for (let i = 0; i < n; i++) {
    const d = 2.5 + 14 * hh(i, 1), x = (hh(i, 2) - 0.5) * d * 1.1, fall = ((t * (9 + 4 * hh(i, 4)) + hh(i, 3) * 20) % 20) - 10, y = -fall * d * 0.09;
    const p = cam.position.clone().addScaledVector(fw, d).addScaledVector(rt, x).addScaledVector(up, y);
    const isAsh = i < n * ash;
    card(out, isAsh ? { key: "ashflake", cw: 32, ch: 32, draw: ashFlake, x: p.x, y: p.y, z: p.z, s: 0.06 * d * 0.4 + 0.04 }
      : { key: "streak", cw: 16, ch: 128, draw: streak, x: p.x, y: p.y, z: p.z, s: 0.02 * d * 0.4 + 0.015, h: 0.5 * d * 0.08 + 0.2, soft: true, rot: 0.12 });
  }
};

// ---------------- the cast per shot ----------------
const stand = (cam: CamInfo, i: number, o: Outfit, ok: string, x: number, z: number, expr: Expr, t: number, extra: Partial<FrontOpts> = {}, y = 0, sc = 1, out?: Stage) => {
  out!.places.push(person(cam, W(i, o, ok), x, y, z, { side: false, mirror: false }, { mode: "stand", expr, blink: lidAt(t, i), ...extra }, {}, sc));
  blob(out!, x, y, z, sc);
};
const walker = (cam: CamInfo, i: number, o: Outfit, ok: string, x: number, z: number, dx: number, dz: number, ph: number, expr: Expr, t: number, out: Stage, sc = 1) => {
  const view = viewOf(cam, x, z, dx, dz);
  const fo: FrontOpts = { mode: "stroll", phase: ph, expr, blink: lidAt(t, i) };
  const so: SideOpts = { mode: "march", phase: ph, expr, stomp: 0.5, stride: 0.85 * view.fs, blink: lidAt(t, i) };
  out.places.push(person(cam, W(i, o, ok), x, 0, z, view, fo, so, sc));
  blob(out, x, 0, z, sc);
};

export const stage = (id: number, t: number, cam: CamInfo, cam3: THREE.PerspectiveCamera): Stage => {
  const out: Stage = { places: [], fx: [] };
  const s = SHOTS[id - 1], tau = s.tau(t), H = summitH(tau);
  setLight(s.light); findSun(cam, SUN);
  const L = LEAD;
  if (s.set === "village") {
    if (tau >= T_STEAM && tau < T_BLOW) steamFx(tau, out, tau > T_SHAKE() ? 1.4 : 1);
    if (tau >= T_BLOW) ashColumn(tau, out, H);
    if (id === 3) { // asleep for 500 years
      for (let i = 0; i < 3; i++) { const u = ((t * 0.5) + i / 3) % 1; card(out, { key: "zzz", draw: zzz, x: VOLC[0] + 60 + u * 170, y: H + 60 + u * 280, z: VOLC[2], s: 90 + 70 * u, rot: 0.2 }); }
      stand(cam, 1, FARMER, "farmer", -2.2, 14, "smile", t, { look: 1 }, 0, 1, out);
      stand(cam, 2, KIDO, "kid", 0.6, 15.5, "grin", t, { wave: q(Math.sin(t * 7), 20) }, 0, 0.75, out);
      stand(cam, 3, FARMER2, "farmer2", 3.2, 12.5, "smile_closed", t, {}, 0, 1, out);
    }
    if (id === 4) { // steam: villagers look up
      stand(cam, 1, FARMER, "farmer", -6, 30, t > T_STEAM + 0.6 - L ? "shock" : "neutral", t, {}, 0, 1, out);
      stand(cam, 2, KIDO, "kid", -4.6, 31.5, t > T_STEAM + 0.8 - L ? "nervous" : "smile", t, {}, 0, 0.75, out);
    }
    if (id === 5) { // seismograph
      const shaking = t > 14.1 - L;
      stand(cam, 5, VOLCANOLOGIST, "volc", SEIS[0] - 0.9, SEIS[2] - 0.6, shaking ? "shock" : "nervous", t, { look: 1 }, 0, 1, out);
    }
    if (id === 6) { // everyone leaves
      const who: [Outfit, string, number][] = [[FARMER, "farmer", 1], [FARMER2, "farmer2", 3], [KIDO, "kid", 2], [ELDER, "elder", 4], [FARMER, "farmer", 6]];
      who.forEach(([o, k, i], j) => {
        const x = -4 + j * 1.6 + (t - 14.83) * 1.25, z = 18 + (j % 2) * 1.6;
        walker(cam, i, o, k, x, z, 1, 0, q((t * 1.1 + j * 0.23) % 1, 60), j % 2 ? "nervous" : "neutral", t, out, o === KIDO ? 0.75 : 1);
      });
      stand(cam, 5, VOLCANOLOGIST, "volc", 4.6, 21.5, "stern", t, { wave: q(Math.sin(t * 8), 20) }, 0, 1, out);
    }
    if (id === 8) nearRain(cam3, t, out, 90, 0.35);
    if (id === 7 || id === 9 || id === 10) {
      if (tau > T_RAIN) nearRain(cam3, t, out, 50, 0.4);
    }
    if (id === 9 || id === 10) { // dust ring when the summit drops
      const u = clamp01((tau - T_SUMMIT) / 2.2);
      if (u > 0 && u < 1) for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2, d = craterR(tau) + 60 + 190 * u;
        card(out, { key: `dust${i % 3}`, draw: puff(DUST[0], DUST[1], DUST[2], i % 3 + 30), x: VOLC[0] + Math.cos(a) * d, y: H + 15 + 55 * u, z: VOLC[2] + Math.sin(a) * d, s: 130 + 110 * u, soft: u > 0.6 });
      }
    }
    if (id === 10) { // a measuring arrow across the new hole
      const k = clamp01((t - 28.9) / 0.3), w = 2 * craterR(tau) * k;
      if (k > 0) card(out, { key: "span", cw: 512, ch: 64, draw: spanArrow, x: VOLC[0], y: H + 8, z: VOLC[2], s: w, h: w / 8, flat: true });
    }
    if (id === 7) { // the little plane next to the column for scale
      const k = clamp01((t - 20.0) / 0.4);
      if (k > 0) card(out, { key: "plane", cw: 256, ch: 128, draw: plane, x: VOLC[0] + 700 - (t - 20) * 40, y: 1500, z: VOLC[2] + 60, s: 190 * k, h: 95 * k });
    }
    if (id === 11) { // the camp: everyone safe
      const crowd: [Outfit, string, number, number, number, Expr][] = [
        [FARMER, "farmer", 1, -2.2, 0.4, "grin"], [KIDO, "kid", 2, -0.9, 1.0, "laugh"], [FARMER2, "farmer2", 3, 0.4, 0.2, "smile"],
        [ELDER, "elder", 4, 1.7, 0.6, "smile_closed"], [VOLCANOLOGIST, "volc", 5, 2.9, 1.2, "grin"], [FARMER, "farmer", 6, -3.4, -1.4, "smile"],
      ];
      const cheer = t > 31.36 - L;
      crowd.forEach(([o, k, i, x, z, e]) => {
        const kid = o === KIDO, hop = kid && cheer ? Math.max(0, Math.sin(t * 7)) * 0.16 : 0;
        const extra: Partial<FrontOpts> = cheer && i % 2 ? { wave: q(Math.sin(t * 9 + i), 20) } : {};
        out.places.push(person(cam, W(i, o, k), CAMP[0] + x, hop, CAMP[2] + z, { side: false, mirror: false }, { mode: "stand", expr: cheer ? e : "neutral", blink: lidAt(t, i + 10), ...extra }, {}, kid ? 0.75 : 1));
        blob(out, CAMP[0] + x, 0, CAMP[2] + z, kid ? 0.75 : 1);
      });
    }
    if (id === 12) so2Plume(t, out, H);
  }
  if (s.set === "strato") {
    // haze sheet above, rain clouds below raining onto nothing
    for (let i = 0; i < 40; i++) {
      const x = STRATO[0] + (hh(i, 1) - 0.5) * 900, z = STRATO[2] - 80 - hh(i, 2) * 900, y = STRATO[1] + 40 + hh(i, 3) * 40;
      card(out, { key: `so2${i % 3}`, draw: puff(SO2[0], SO2[1], SO2[2], i % 3 + 20), x: x + Math.sin(t * 0.3 + i) * 6, y, z, s: 120 + 60 * hh(i, 4), soft: true });
    }
    for (let i = 0; i < 26; i++) {
      const x = STRATO[0] + (hh(i, 6) - 0.5) * 800, z = STRATO[2] - 60 - hh(i, 7) * 700, y = STRATO[1] - 230 + hh(i, 8) * 20;
      card(out, { key: `cloud${i % 3}`, draw: steamPuff(i % 3 + 40), x, y, z, s: 140 + 70 * hh(i, 9) });
      for (let k = 0; k < 4; k++) { const u = ((t * 0.9 + k / 4 + hh(i, k)) % 1); card(out, { key: "streak", cw: 16, ch: 128, draw: streak, x: x + (k - 1.5) * 25, y: y - 70 - u * 230, z, s: 7, h: 85, soft: true, rot: 0.1 }); }
    }
  }
  if (s.set === "beach") {
    const B = BEACH;
    out.places.push(person(cam, W(30, SUNNY, "sunny"), B[0] - 0.1, 0.05, B[2] + 0.4, { side: false, mirror: false }, { mode: "sit", expr: "smile_closed", blink: lidAt(t, 30) }, {}, 1));
    blob(out, B[0] - 0.1, 0, B[2] + 0.4, 1.1);
  }
  if (s.set === "office") {
    const right = t > 59.44 - L;
    out.places.push(person(cam, W(40, NASA, "nasa"), OFFICE[0] + 1.2, 0, OFFICE[2] + 0.2, { side: false, mirror: false },
      { mode: "stand", expr: right ? "grin" : t > 57.6 - L ? "smile" : "neutral", wave: t > 56.9 && !right ? q(0.3 + 0.2 * Math.sin(t * 3), 20) : undefined, blink: lidAt(t, 40), facing: -1 }, {}, 1));
    blob(out, OFFICE[0] + 1.2, 0, OFFICE[2] + 0.2);
    if (right) { const u = clamp01((t - 59.44) / 0.15); out.fx.push({ key: `burst${q(clamp01((t - 59.44) / 0.4), 20)}`, cw: 500, ch: 500, draw: (p) => fxBurst(p, q(clamp01((t - 59.44) / 0.4), 20)), x: OFFICE[0] + 0.5, y: 2.1, z: OFFICE[2] - 2.6, w: 0.8 * u, h: 0.8 * u }); }
  }
  if (s.set === "lake") {
    KAYAKS.forEach((k, i) => {
      const [x, z, y] = kayakPos(i, t);
      const o = i % 2 ? TOUR2 : TOUR1;
      out.places.push(person(cam, W(50 + i, o, i % 2 ? "tour2" : "tour1"), x, y - 0.55, z, { side: false, mirror: false },
        { mode: "sit", expr: i === 0 ? "laugh" : "grin", wave: i === 1 ? q(Math.sin(t * 8), 20) : undefined, blink: lidAt(t, 50 + i) }, {}, 0.95));
    });
  }
  return out;
};
const T_SHAKE = () => 14.1;

// ---------------- kayaks in the crater lake (shot 19) ----------------
export const KAYAKS: [number, number, number][] = [[-0.6, 1.2, 0.2], [2.8, -2.4, 1.1], [-3.6, -5.5, 2.4]];
export const kayakPos = (i: number, t: number): [number, number, number] => {
  const [x, z, ph] = KAYAKS[i];
  return [LAKE[0] + x + 0.25 * Math.sin(t * 0.4 + ph), LAKE[2] + z - 0.3 * (t - 60), 0.12 + 0.03 * Math.sin(t * 2 + ph)];
};
export { FPS };
