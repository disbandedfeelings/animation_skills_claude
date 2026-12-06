// "The Volcano That Cooled the World": the bridge short's renderer (ink -> lens blur -> bloom -> tone map -> grade,
// MSAA 4, crossfades, hook flash) driving the Pinatubo world, plus a 2D overlay: 1-2 word captions timed to the
// voice, short labels, a thermometer and sunlight arrows (captions + labels ON by the user's rule, 2026-12-04).
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World, loadKit } from "./world";
import { InkPass, noInkFallback } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./grade";
import { Kit } from "./build";
import { TOTAL, FLASH_AT, SHOTS, layersAt, dofAt, LABELS, FPS, shotAt, REPO } from "./story";
import WORDS from "./words.json";

export const PROMO_FRAMES = TOTAL;
type PostToggles = { ink: boolean; lens: boolean; bloom: boolean; grade: boolean; comp: boolean };
const toggles = (): PostToggles => ({ ink: true, lens: true, bloom: true, grade: true, comp: true, ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });
const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.5, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
const useKit = () => {
  const [kit, setKit] = useState<Kit | null>(null);
  const [handle] = useState(() => delayRender("kit"));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};
const Inner: React.FC<{ id: number; kit: Kit }> = ({ id, kit }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const world = useMemo(() => new World(kit), [kit]);
  const target = useMemo(() => new THREE.Vector3(), []);
  const on = useMemo(toggles, []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      {on.ink ? <primitive object={fx.ink} dispose={null} /> : null}
      {on.lens ? <primitive object={fx.lens.pre} dispose={null} /> : null}
      {on.lens ? <primitive object={fx.lens.main} dispose={null} /> : null}
      {on.bloom ? <primitive object={fx.bloom} dispose={null} /> : null}
      <primitive object={fx.tone} dispose={null} />
      {on.grade ? <primitive object={fx.grade} dispose={null} /> : null}
    </EffectComposer>
  ), [fx, on]);
  const cam = camera as THREE.PerspectiveCamera;
  target.copy(world.update(id, f, cam, scene));
  noInkFallback(world.root);
  const d = dofAt(f);
  cam.getWorldDirection(fwd);
  if (d.focus) fpt.set(...d.focus(f)); else fpt.copy(target);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = d.cInf;
  gradeFor(fx.grade, SHOTS[id - 1].light);
  return (<><primitive object={world.root} dispose={null} />{on.comp ? post : null}</>);
};
/** Remotion advances the canvas once per frame, before the EffectComposer has mounted its passes (the first
 *  composer render then leaves a black buffer): render once more after mount and hold the frame until it is done. */
const Again: React.FC = () => {
  const advance = useThree((st) => st.advance), f = useCurrentFrame();
  useEffect(() => { const h = delayRender("again"); requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => continueRender(h)); }); }, [f, advance]);
  return null;
};
const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ id: number; kit: Kit; alpha: number }> = ({ id, kit, alpha }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} kit={kit} />
      <Again />
    </ThreeCanvas>
  </AbsoluteFill>
);

// ---------------- captions ----------------
type Word = { w: string; s: number; e: number; line: number };
type Chunk = { text: string; s: number; e: number };
const CHUNKS: Chunk[] = (() => {
  const ws = WORDS as Word[], ch: (Chunk & { n: number })[] = [];
  let cur: (Chunk & { n: number }) | null = null;
  ws.forEach((w, i) => {
    const prev = ws[i - 1];
    const brk = !cur || cur.n >= 2 || (cur.text + " " + w.w).length > 13 || /[.,?!]$/.test(prev ? prev.w : "") || (prev && prev.line !== w.line);
    if (brk) { cur = { text: w.w, s: w.s, e: w.e, n: 1 }; ch.push(cur); } else { cur!.text += " " + w.w; cur!.e = w.e; cur!.n++; }
  });
  ch.forEach((c, i) => { const n = ch[i + 1]; c.e = n && n.s - c.e < 0.5 ? n.s : c.e + 0.25; });
  return ch;
})();
const capText = (s: string) => s.toLowerCase().replace(/[-–—]/g, " ").replace(/[^\p{L}\p{N}%., ]/gu, "").replace(/(?<!\d)[.,]|[.,](?!\d)/g, "").replace(/\s+/g, " ").trim();
const backOut = (t: number) => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const OUT = "#1a1420";
const Caption: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS, c = CHUNKS.find((x) => t >= x.s && t < x.e);
  if (!c) return null;
  const k = Math.min(1, (t - c.s) / 0.1), sc = 0.82 + 0.18 * backOut(k);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1345 - 60, height: 120, display: "flex", justifyContent: "center", alignItems: "center", transform: `scale(${sc})` }}>
      <span style={{ fontFamily: "PoppinsCap", fontWeight: 700, fontSize: 74, color: "#fff", WebkitTextStroke: `14px ${OUT}`, paintOrder: "stroke fill", textShadow: "0 6px 18px rgba(0,0,0,.5)", letterSpacing: 0.5 }}>{capText(c.text)}</span>
    </div>
  );
};
const Labels: React.FC<{ f: number }> = ({ f }) => (
  <>
    {LABELS.filter((l) => f >= l.a && f < l.b).map((l, i) => {
      const k = Math.min(1, (f - l.a) / 8), out = Math.min(1, (l.b - f) / 5), sc = backOut(k) * out, size = l.size ?? 78;
      return (
        <div key={i} style={{ position: "absolute", left: l.x, top: l.y, transform: `translate(-50%,-50%) rotate(${l.rot ?? -0.03}rad) scale(${sc})` }}>
          <div style={{ fontFamily: "PoppinsCap", fontWeight: 700, fontSize: size, color: "#fff8e8", background: l.col ?? "#c0392b", border: `8px solid ${OUT}`, borderRadius: 26, padding: "4px 34px", whiteSpace: "nowrap", boxShadow: "0 8px 0 rgba(26,20,32,.35)" }}>{l.text}</div>
        </div>
      );
    })}
  </>
);
/** thermometer (shots 2 and 17): level drops on the cue */
const Thermo: React.FC<{ f: number }> = ({ f }) => {
  const show = (f >= 88 && f < 157) || (f >= 1572 && f < 1680);
  if (!show) return null;
  const a0 = f < 157 ? 88 : 1572, drop = f < 157 ? Math.min(1, Math.max(0, (f - 100) / 30)) : Math.min(1, Math.max(0, (f - 1630) / 24));
  const pop = backOut(Math.min(1, (f - a0) / 9)), lvl = 0.82 - 0.3 * drop;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`translate(900 ${f < 157 ? 640 : 700}) scale(${pop})`}>
        <rect x={-34} y={-330} width={68} height={400} rx={34} fill="#fbfaf4" stroke={OUT} strokeWidth={10} />
        <rect x={-16} y={-310 + 360 * (1 - lvl)} width={32} height={360 * lvl} rx={16} fill="#e2453c" />
        <circle cx={0} cy={110} r={62} fill="#e2453c" stroke={OUT} strokeWidth={10} />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-34} x2={-6} y1={-270 + i * 70} y2={-270 + i * 70} stroke={OUT} strokeWidth={7} />)}
        {drop > 0.5 ? <path d="M 70 -120 l 0 120 m -34 -40 l 34 40 l 34 -40" stroke="#2f6fd0" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
      </g>
    </svg>
  );
};
/** sunlight arrows: beach (shot 15, at the umbrella) and globe (shot 16, at the haze) */
const Rays: React.FC<{ f: number }> = ({ f }) => {
  let a0 = -1, hit: [number, number] = [0, 0], from: [number, number] = [0, 0], n = 0;
  if (f >= 1400 && f < 1476) { a0 = 1400; hit = [560, 560]; from = [1000, 120]; n = 4; }
  else if (f >= 1480 && f < 1554) { a0 = 1480; hit = [500, 840]; from = [1060, 260]; n = 6; }
  if (a0 < 0) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: n }, (_, i) => {
        const u = Math.min(1, Math.max(0, (f - a0 - i * 6) / 18));
        if (u <= 0) return null;
        const off = (i - (n - 1) / 2) * 70, tx = hit[0] + off, ty = hit[1] + off * 0.3, sx = from[0] + off, sy = from[1] + off * 0.4;
        const bounce = i % 3 === 1; // a little of the light bounces back to space
        const ex = sx + (tx - sx) * u, ey = sy + (ty - sy) * u;
        const v = Math.min(1, Math.max(0, (f - a0 - i * 6 - 18) / 16));
        const bx = tx + (bounce ? (sx - tx) * 0.55 * v : 0) + (bounce ? -120 * v : 0), by = ty + (bounce ? (sy - ty) * 0.55 * v : 0);
        const head = (x: number, y: number, ang: number, col: string) => <path d={`M ${x} ${y} l ${-44 * Math.cos(ang - 0.5)} ${-44 * Math.sin(ang - 0.5)} M ${x} ${y} l ${-44 * Math.cos(ang + 0.5)} ${-44 * Math.sin(ang + 0.5)}`} stroke={col} strokeWidth={16} strokeLinecap="round" />;
        const ang = Math.atan2(ty - sy, tx - sx), bang = Math.atan2(by - ty, bx - tx);
        return (
          <g key={i}>
            <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={OUT} strokeWidth={26} strokeLinecap="round" />
            <line x1={sx} y1={sy} x2={ex} y2={ey} stroke="#ffd23a" strokeWidth={14} strokeLinecap="round" />
            {u < 1 || !bounce ? head(ex, ey, ang, "#ffd23a") : null}
            {bounce && v > 0 ? <g><line x1={tx} y1={ty} x2={bx} y2={by} stroke={OUT} strokeWidth={26} strokeLinecap="round" /><line x1={tx} y1={ty} x2={bx} y2={by} stroke="#fff3a0" strokeWidth={14} strokeLinecap="round" />{head(bx, by, bang, "#fff3a0")}</g> : null}
          </g>
        );
      })}
    </svg>
  );
};

const useFont = () => {
  const [h] = useState(() => delayRender("font"));
  useEffect(() => {
    const ff = new FontFace("PoppinsCap", `url(${staticFile("fonts/Poppins-Bold.ttf")})`, { weight: "700" });
    ff.load().then((x) => { document.fonts.add(x); continueRender(h); }).catch(() => continueRender(h));
  }, [h]);
};

/** the repo link, small and crisp, under the captions while the board is on (and to the end) */
const RepoLink: React.FC<{ f: number }> = ({ f }) => {
  if (f < 1330) return null;
  const k = Math.min(1, (f - 1330) / 10), sc = backOut(k);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1455, display: "flex", justifyContent: "center", transform: `scale(${sc})` }}>
      <div style={{ fontFamily: "PoppinsCap", fontWeight: 700, fontSize: 31, color: "#ffffff", background: "#24292f", border: `6px solid ${OUT}`, borderRadius: 20, padding: "6px 22px", whiteSpace: "nowrap" }}>★ {REPO}</div>
    </div>
  );
};
export const PromoShort: React.FC = () => {
  const f = useCurrentFrame();
  const kit = useKit();
  useFont();
  if (!kit) return null;
  const flash = f >= FLASH_AT && f < FLASH_AT + 4 ? [1, 0.75, 0.45, 0.2][f - FLASH_AT] : 0;
  void shotAt;
  return (
    <AbsoluteFill style={{ background: "#0b0e20" }}>
      {layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} kit={kit} alpha={l.alpha} />)}
      {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
      <Labels f={f} />
      <Caption f={f} />
      <RepoLink f={f} />
    </AbsoluteFill>
  );
};
