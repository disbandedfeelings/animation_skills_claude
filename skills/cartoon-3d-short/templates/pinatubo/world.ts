// The Pinatubo world as one three.js scene. Sets far apart in space: the village under the volcano (with the camp),
// the globe, the stratosphere, the beach, the NASA office and the crater lake. update(id, f, camera) poses everything
// for shot `id` at frame f (pure function of id + f). Built on the bridge engine: two-tone materials (shade.ts),
// painted HD textures (paint.ts), character cards (castcore.ts), world ink (ink.ts).
import * as THREE from "three";
import { Batch, boxGeo, V, lam, Kit, prop } from "./build";
import { ctex, rng, grassHD, cloudHD } from "./paint";
import { Pen, INK } from "./toon";
import { LIGHTS, LOOK, LightPreset } from "./lights";
import { TONE, CHAR, twoTone, untone } from "./shade";
import { NOINK } from "./ink";
import { Pool, Actor, Fx } from "./castcore";
import { stage, kayakPos, KAYAKS } from "./pincast";
import {
  FPS, SHOTS, ShotDef, camAt, V3, VOLC, VR, CAMP, GLOBE, GR, STRATO, BEACH, OFFICE, LAKE, SEIS, HUT_FALL,
  summitH, craterR, ashy, T_ROOF, T_SHAKE, smooth, clamp01,
} from "./story";

export const loadKit = () => Promise.resolve({} as Kit);

// ---------------- painted textures ----------------
const rainforest = () => ctex("rainforest", 1024, 1024, (g, r) => {
  g.fillStyle = "#4f9a47"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i++) {
    const x = r() * 1024, y = r() * 1024, s = 8 + r() * 26, k = r();
    g.fillStyle = k < 0.4 ? "#3f8a3e" : k < 0.7 ? "#5daa50" : k < 0.9 ? "#2f7536" : "#74b85a";
    g.beginPath(); g.ellipse(x, y, s, s * 0.8, 0, 0, Math.PI * 2); g.fill();
  }
  g.strokeStyle = "rgba(40,70,30,0.35)"; g.lineWidth = 6;
  for (let i = 0; i < 26; i++) { const x = (i / 26) * 1024 + r() * 20; g.beginPath(); g.moveTo(x, 1024); g.quadraticCurveTo(x + (r() - 0.5) * 60, 512, x + (r() - 0.5) * 30, 0); g.stroke(); }
});
const paddy = () => ctex("paddy", 512, 512, (g, r) => {
  g.fillStyle = "#7cc35a"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(120,190,220,0.35)"; for (let y = 0; y < 512; y += 16) g.fillRect(0, y + 10, 512, 4);
  for (let y = 0; y < 512; y += 16) for (let x = 0; x < 512; x += 12) { g.fillStyle = r() < 0.5 ? "#5aa84a" : "#8fd068"; g.fillRect(x + r() * 3, y + r() * 3, 4, 9); }
});
const thatch = () => ctex("thatch", 512, 512, (g, r) => {
  g.fillStyle = "#c9a35a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1400; i++) { const x = r() * 512, y = r() * 512; g.strokeStyle = r() < 0.5 ? "#a9823e" : "#e0bf78"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 6, y + 30 + r() * 20); g.stroke(); }
  g.fillStyle = "rgba(90,60,20,0.35)"; for (let y = 0; y < 512; y += 64) g.fillRect(0, y, 512, 5);
});
const bamboo = () => ctex("bamboo", 512, 512, (g, r) => {
  g.fillStyle = "#d8b878"; g.fillRect(0, 0, 512, 512);
  for (let x = 0; x < 512; x += 22) { g.fillStyle = r() < 0.5 ? "#c9a462" : "#e4c98e"; g.fillRect(x, 0, 18, 512); g.fillStyle = "rgba(90,60,20,0.5)"; g.fillRect(x + 18, 0, 4, 512); for (let y = 30 + r() * 40; y < 512; y += 90) g.fillRect(x, y, 18, 4); }
});
const sandTex = () => ctex("sand", 512, 512, (g, r) => { g.fillStyle = "#ead39a"; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2500; i++) { g.fillStyle = r() < 0.5 ? "#dcc285" : "#f3e1b0"; g.fillRect(r() * 512, r() * 512, 3, 3); } });
const seaTex = () => ctex("sea", 512, 512, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#1f86c9"); gr.addColorStop(1, "#38c3d6"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(230,250,255,0.7)"; g.lineWidth = 4; for (let i = 0; i < 70; i++) { const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 14, y - 6, x + 28, y); g.stroke(); }
});
const umbrellaTex = () => ctex("umbrella", 512, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#ffffff" : "#e2453c"; g.fillRect(i * 64, 0, 64, 64); } });
const earthTex = () => ctex("earth", 2048, 1024, (g, r) => {
  g.fillStyle = "#2f7fd0"; g.fillRect(0, 0, 2048, 1024);
  const X = (lon: number) => ((lon + 180) / 360) * 2048, Y = (lat: number) => ((90 - lat) / 180) * 1024;
  const land = (pts: [number, number][], col = "#5fb05a") => {
    g.fillStyle = col; g.strokeStyle = "#2f6a38"; g.lineWidth = 6; g.beginPath();
    pts.forEach(([lo, la], i) => (i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)))); g.closePath(); g.fill(); g.stroke();
  };
  land([[-165, 68], [-140, 70], [-95, 72], [-75, 62], [-55, 50], [-80, 30], [-97, 18], [-85, 10], [-78, 8], [-105, 22], [-118, 33], [-125, 48], [-150, 60]]); // N America
  land([[-80, 10], [-60, 5], [-35, -7], [-40, -22], [-58, -38], [-70, -54], [-75, -40], [-72, -18], [-81, -4]], "#55a850"); // S America
  land([[-17, 15], [-10, 35], [10, 37], [32, 31], [43, 12], [51, 11], [40, -15], [32, -28], [20, -35], [12, -18], [9, 4], [-8, 5]], "#c9b26a"); // Africa
  land([[-10, 36], [-9, 44], [0, 50], [10, 55], [25, 60], [30, 70], [60, 70], [100, 76], [140, 72], [170, 66], [160, 58], [142, 50], [130, 42], [121, 31], [120, 22], [108, 20], [105, 10], [100, 14], [95, 18], [80, 8], [72, 20], [57, 25], [48, 30], [35, 36], [28, 41], [15, 40], [3, 43]], "#6ab55c"); // Eurasia
  land([[114, -22], [122, -18], [131, -12], [137, -12], [145, -15], [153, -26], [150, -37], [141, -38], [130, -32], [116, -34]], "#d4a85a"); // Australia
  land([[95, 5], [105, -6], [114, -8], [119, -2], [117, 4], [109, 2]], "#5fb05a"); // Sumatra-Borneo-ish
  land([[130, 32], [135, 35], [141, 41], [141, 36], [133, 33]], "#5fb05a"); // Japan
  // the Philippines, with a little red volcano marker
  land([[120, 18.5], [122.3, 18.4], [122, 14], [124, 13], [125.5, 10], [126.2, 7], [125, 6], [123, 8], [122, 10.5], [120.5, 14.5]], "#4fa84a");
  g.fillStyle = "#e2453c"; g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(X(120.35), Y(15.13), 11, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = "#f2f4f8"; g.fillRect(0, 0, 2048, 40); g.fillRect(0, 990, 2048, 34);
  void r;
});
const wallpaper = () => ctex("officeWall", 512, 512, (g) => { g.fillStyle = "#cfd9e6"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#c2cddd"; for (let x = 0; x < 512; x += 32) g.fillRect(x, 0, 14, 512); });

/** the forecast chart (shot 18): dashed NASA forecast, observed line drawn up to `k` */
const drawChart = (g: CanvasRenderingContext2D, k: number) => {
  g.fillStyle = "#fbfaf4"; g.fillRect(0, 0, 1024, 768);
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 1014, 758);
  g.font = "700 64px Poppins, sans-serif"; g.fillStyle = "#1f2a44"; g.textAlign = "center"; g.fillText("GLOBAL TEMPERATURE", 512, 96);
  g.lineWidth = 6; g.beginPath(); g.moveTo(110, 150); g.lineTo(110, 660); g.lineTo(960, 660); g.stroke();
  g.font = "700 44px Poppins, sans-serif"; g.fillText("1991", 220, 720); g.fillText("1992", 560, 720); g.fillText("1993", 880, 720);
  const curve = (x: number, wig: number) => { const u = (x - 120) / 830; return 260 + 300 * Math.sin(Math.min(1, u * 1.6) * Math.PI * 0.5) ** 2 * (u < 0.62 ? 1 : 1 - (u - 0.62) * 1.2) + wig; };
  g.setLineDash([26, 18]); g.strokeStyle = "#2f6fd0"; g.lineWidth = 12; g.beginPath();
  for (let x = 120; x <= 950; x += 10) (x === 120 ? g.moveTo(x, curve(x, 0)) : g.lineTo(x, curve(x, 0))); g.stroke(); g.setLineDash([]);
  g.strokeStyle = "#e2453c"; g.lineWidth = 12; g.beginPath();
  const xe = 120 + 830 * k;
  for (let x = 120; x <= xe; x += 10) { const w = 14 * Math.sin(x * 0.07) + 8 * Math.sin(x * 0.19); (x === 120 ? g.moveTo(x, curve(x, w)) : g.lineTo(x, curve(x, w))); }
  g.stroke();
  g.font = "700 40px Poppins, sans-serif"; g.textAlign = "left";
  g.fillStyle = "#2f6fd0"; g.fillText("FORECAST", 640, 200); g.fillStyle = "#e2453c"; g.fillText("ACTUAL", 640, 250);
};

// ---------------- geometry helpers ----------------
const quadUp = (x0: number, x1: number, z0: number, z1: number, u: number, v: number, y = 0) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute([x0, y, z1, x1, y, z1, x1, y, z0, x0, y, z1, x1, y, z0, x0, y, z0], 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, u, 0, u, v, 0, 0, u, v, 0, v], 2));
  return g;
};
const T4 = (x: number, y: number, z: number, ry = 0, s = 1) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(s, s, s));

/** lathe-style mountain with ridges: profile [r, y] from the base inward, 160 sides */
const mountain = (prof: [number, number][], sides = 160, ridge = 0.06, seed = 1) => {
  const n = prof.length, pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const top = Math.max(...prof.map((p) => p[1]));
  for (let j = 0; j < n; j++) {
    const [r, y] = prof[j], inner = j >= n - 3;
    for (let i = 0; i <= sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      const rid = 1 + ridge * (Math.sin(a * 9 + seed) * 0.6 + Math.sin(a * 17 + seed * 2.3) * 0.4) * Math.min(1, y / (0.3 * top + 1)) * (inner ? 0.3 : 1);
      pos.push(Math.cos(a) * r * rid, y, Math.sin(a) * r * rid);
      uv.push((i / sides) * 10, (y / top) * 4);
      const c = inner ? 0.62 : 1; col.push(c, c, c);
    }
  }
  for (let j = 0; j < n - 1; j++) for (let i = 0; i < sides; i++) {
    const a = j * (sides + 1) + i, b = a + 1, c = a + sides + 1, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
const volcanoProfile = (H: number, cr: number): [number, number][] => [
  [VR, 0], [VR * 0.86, H * 0.08], [VR * 0.66, H * 0.22], [VR * 0.48, H * 0.4], [VR * 0.32, H * 0.6], [cr + 70, H * 0.84], [cr + 22, H * 0.97],
  [cr, H], [cr * 0.8, H - 24], [cr * 0.4, H - 34], [0.5, H - 36],
];

// ---------------- the world ----------------
export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actors: Actor[] = [];
  private fxs: Fx[] = [];
  private hemi: THREE.HemisphereLight; private sun: THREE.DirectionalLight;
  private sky: THREE.Mesh; private skyMat: THREE.ShaderMaterial;
  private stars: THREE.Points;
  private fog = new THREE.Fog("#bccbec", 25, 420);
  private sunCache = new Map<number, THREE.Vector3>();
  private clouds: THREE.Mesh[] = [];
  private cloudMaps: Record<string, THREE.Texture[]>;
  private volcano: THREE.Mesh; private volKey = "";
  private volMat: THREE.MeshLambertMaterial;
  private roof: THREE.Group; private roofMat!: THREE.MeshLambertMaterial;
  private globe: THREE.Group; private haze: THREE.ShaderMaterial;
  private chartTex: THREE.CanvasTexture; private chartK = -1; private chartCv: HTMLCanvasElement;
  private seisTex: THREE.CanvasTexture; private seisCv: HTMLCanvasElement; private seisDrum: THREE.Mesh; private seisK = -1;
  private kayaks: THREE.Group[] = [];
  private frustum = new THREE.Frustum(); private m4 = new THREE.Matrix4(); private v = new THREE.Vector3(); private sph = new THREE.Sphere();

  constructor(_kit: Kit) {
    const R = this.root;
    // ---- sky + light (from the bridge rig) ----
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { c0: { value: new THREE.Color() }, c1: { value: new THREE.Color() }, c2: { value: new THREE.Color() }, c3: { value: new THREE.Color() }, c4: { value: new THREE.Color() }, e: { value: new THREE.Vector4() } },
      vertexShader: "varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4; uniform vec4 e; varying vec3 vP;
        void main(){ float el = asin(clamp(normalize(vP).y, -1.0, 1.0));
          vec3 c = mix(c0, c1, smoothstep(0.0, e.x, el)); c = mix(c, c2, smoothstep(e.x, e.y, el));
          c = mix(c, c3, smoothstep(e.y, e.z, el)); c = mix(c, c4, smoothstep(e.z, e.w, el));
          gl_FragColor = vec4(c, 1.0); }`,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(1100, 48, 24), this.skyMat);
    this.sky.renderOrder = -1; this.sky.frustumCulled = false; this.sky.layers.set(NOINK); R.add(this.sky);
    const sp: number[] = [], rs = rng(7);
    for (let i = 0; i < 900; i++) { const th = rs() * Math.PI * 2, ph = Math.acos(2 * rs() - 1); sp.push(1000 * Math.sin(ph) * Math.cos(th), 1000 * Math.cos(ph), 1000 * Math.sin(ph) * Math.sin(th)); }
    const sg = new THREE.BufferGeometry(); sg.setAttribute("position", new THREE.Float32BufferAttribute(sp, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: "#fff8e6", size: 2.4, sizeAttenuation: false, fog: false, depthWrite: false }));
    this.stars.renderOrder = -0.9; this.stars.frustumCulled = false; this.stars.layers.set(NOINK); R.add(this.stars);
    this.hemi = new THREE.HemisphereLight("#cfe6ff", "#6c5c8c", 1.1);
    this.sun = new THREE.DirectionalLight("#fff0d6", 2.6);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096);
    R.add(this.hemi, this.sun, this.sun.target);
    this.cloudMaps = { day: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.day.cloud)), golden: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.golden.cloud)), storm: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.storm.cloud)), space: [0, 1, 2, 3].map((k) => cloudHD(k, LOOK.day.cloud)) };
    for (let i = 0; i < 9; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.cloudMaps.day[i % 4], color: new THREE.Color(1.1, 1.1, 1.1), transparent: true, depthWrite: false, fog: false }));
      m.layers.set(NOINK); this.clouds.push(m); R.add(m);
    }

    // ---- village under the volcano ----
    const b = new Batch();
    const grassM = lam("grassHD", () => ({ map: grassHD() }));
    b.add(quadUp(-3000, 3000, -3000, 3000, 750, 750, 0), grassM);
    const paddyM = lam("paddy", () => ({ map: paddy() }));
    for (const [x0, x1, z0, z1] of [[-60, -6, -40, 8], [-4, 30, -30, 4], [6, 70, 30, 60], [-70, -8, 22, 70], [-120, -64, -30, 30], [34, 110, -60, -10]] as const)
      b.add(quadUp(x0, x1, z0, z1, (x1 - x0) / 8, (z1 - z0) / 8, 0.03), paddyM);
    const dirtM = lam("dirt", () => ({ color: "#c9a26a" }));
    b.add(quadUp(-200, 200, 15, 19, 50, 1, 0.04), dirtM); // the road out
    b.add(quadUp(-2, 2, 19, 120, 1, 25, 0.04), dirtM);
    // bahay kubo
    const thatchM = lam("thatch", () => ({ map: thatch(), side: THREE.DoubleSide })), bambooM = lam("bamboo", () => ({ map: bamboo() })), postM = lam("post", () => ({ color: "#7a5636" }));
    const hut = (bb: Batch, x: number, z: number, yaw: number, s = 1, roof = true) => {
      const m = T4(x, 0, z, yaw, s);
      for (const [px, pz] of [[-1.6, -1.3], [1.6, -1.3], [-1.6, 1.3], [1.6, 1.3]]) bb.add(boxGeo(V(px - 0.1, 0, pz - 0.1), V(px + 0.1, 1.1, pz + 0.1)), postM, m);
      bb.add(boxGeo(V(-1.8, 1.1, -1.5), V(1.8, 1.25, 1.5)), postM, m);
      bb.add(boxGeo(V(-1.7, 1.25, -1.4), V(1.7, 3.0, 1.4), 1), bambooM, m);
      bb.add(boxGeo(V(-0.5, 1.4, 1.38), V(0.5, 2.6, 1.46)), postM, m); // door
      if (roof) { const c = new THREE.ConeGeometry(3.1, 2.4, 4, 1, true); c.rotateY(Math.PI / 4); c.translate(0, 4.2, 0); bb.add(c, thatchM, m); }
      bb.add(boxGeo(V(-0.6, 0, 1.5), V(0.6, 0.12, 2.4)), postM, m); // step
    };
    const huts: [number, number, number][] = [[-20, 4, 0.3], [-16, -8, -0.2], [11, 2, -0.4], [18, -12, 0.2], [-26, -20, 0.5], [26, 8, -0.1], [-4, -22, 0.1], [36, -4, 0.6]];
    for (const [x, z, yaw] of huts) hut(b, x, z, yaw);
    hut(b, HUT_FALL[0], HUT_FALL[2], 0.25, 1, false);
    // palms + trees
    const trunkM = lam("palmTrunk", () => ({ color: "#a87b4f" })), leafM = lam("palmLeaf", () => ({ color: "#4fa64a", side: THREE.DoubleSide }));
    const palm = (bb: Batch, x: number, z: number, h: number, lean: number, seed: number) => {
      const rr = rng(seed); let px = x, py = 0;
      for (let k = 0; k < 6; k++) { const u = (k + 1) / 6, nx = x + lean * h * u * u, ny = h * u; bb.add(boxGeo(V(-0.13, 0, -0.13), V(0.13, Math.hypot(nx - px, ny - py) + 0.05, 0.13)), trunkM, new THREE.Matrix4().compose(V(px, py, z), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(nx - px, ny - py, 0).normalize()), V(1, 1, 1))); px = nx; py = ny; }
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + rr(), L2 = h * 0.45;
        const leaf = new THREE.BufferGeometry(); const pts = [0, 0, 0, L2 * 0.5, 0.35, 0.35 * L2 * 0.25, L2, -0.9, 0, L2 * 0.5, 0.35, -0.35 * L2 * 0.25];
        leaf.setAttribute("position", new THREE.Float32BufferAttribute([pts[0], pts[1], pts[2], pts[3], pts[4], pts[5], pts[6], pts[7], pts[8], pts[0], pts[1], pts[2], pts[6], pts[7], pts[8], pts[9], pts[10], pts[11]], 3));
        leaf.computeVertexNormals();
        bb.add(leaf, leafM, new THREE.Matrix4().compose(V(px, py, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), a), V(1, 1, 1)));
      }
    };
    const pr = rng(11);
    for (let i = 0; i < 70; i++) { const x = (pr() - 0.5) * 260, z = -120 + pr() * 260; if (Math.abs(z - 17) < 4 || (Math.abs(x) < 5 && z > 10) || (Math.hypot(x - 2, z - 25) < 14) || (Math.hypot(x - SEIS[0], z - SEIS[2]) < 6)) continue; palm(b, x, z, 7 + pr() * 6, (pr() - 0.5) * 0.25, i); }
    for (let i = 0; i < 60; i++) { const x = (pr() - 0.5) * 900, z = -200 - pr() * 260; prop(b, {} as Kit, pr() < 0.5 ? "tree_oak" : "tree_fat", x, 0, z, 10 + pr() * 10, pr() * 6); }
    // seismograph on a table
    const tableM = lam("table", () => ({ color: "#8a5a34" })), metalM = twoTone(new THREE.MeshPhongMaterial({ color: "#7d8088", specular: "#b0b0b0", shininess: 45 }), 0.15);
    b.add(boxGeo(V(SEIS[0] - 0.9, 0.78, SEIS[2] - 0.5), V(SEIS[0] + 0.9, 0.86, SEIS[2] + 0.5)), tableM);
    for (const [dx, dz] of [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]]) b.add(boxGeo(V(SEIS[0] + dx - 0.04, 0, SEIS[2] + dz - 0.04), V(SEIS[0] + dx + 0.04, 0.78, SEIS[2] + dz + 0.04)), tableM);
    b.add(boxGeo(V(SEIS[0] - 0.55, 0.86, SEIS[2] - 0.3), V(SEIS[0] + 0.55, 0.95, SEIS[2] + 0.3)), metalM);
    // camp tents
    const tarpM = lam("tarp", () => ({ color: "#3f7fc8", side: THREE.DoubleSide })), tarp2 = lam("tarp2", () => ({ color: "#f2f0e8", side: THREE.DoubleSide }));
    for (const [x, z, yaw, c] of [[-6, -6, 0.2, 0], [5, -7, -0.3, 1], [-12, -1, 0.6, 1], [11, -1, -0.5, 0], [0, -14, 0, 0]] as const) {
      const tg = new THREE.ConeGeometry(2.6, 2.6, 4, 1, true); tg.rotateY(Math.PI / 4); tg.translate(0, 1.3, 0); tg.scale(1.4, 1, 1);
      b.add(tg, c ? tarp2 : tarpM, T4(CAMP[0] + x, 0, CAMP[2] + z, yaw));
    }
    b.build(R);
    // the hut roof that gives way under wet ash (its own group)
    this.roof = new THREE.Group();
    const rc = new THREE.ConeGeometry(3.1, 2.4, 4, 1, true); rc.rotateY(Math.PI / 4);
    this.roofMat = (thatchM as THREE.MeshLambertMaterial).clone() as THREE.MeshLambertMaterial; this.roofMat.onBeforeCompile = (thatchM as THREE.MeshLambertMaterial).onBeforeCompile; this.roofMat.customProgramCacheKey = (thatchM as THREE.MeshLambertMaterial).customProgramCacheKey;
    const rm = new THREE.Mesh(rc, this.roofMat); rm.castShadow = true; rm.receiveShadow = true; this.roof.add(rm);
    this.roof.position.set(HUT_FALL[0], 4.2, HUT_FALL[2]); this.roof.rotation.y = 0.25; R.add(this.roof);
    // seismograph drum + paper (its own canvas, redrawn while shaking)
    this.seisCv = document.createElement("canvas"); this.seisCv.width = 512; this.seisCv.height = 128;
    this.seisTex = new THREE.CanvasTexture(this.seisCv); this.seisTex.colorSpace = THREE.SRGBColorSpace;
    this.seisDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.9, 32, 1, true), new THREE.MeshBasicMaterial({ map: this.seisTex }));
    this.seisDrum.rotation.z = Math.PI / 2; this.seisDrum.position.set(SEIS[0], 1.15, SEIS[2]); R.add(this.seisDrum);
    // the volcano (rebuilt while the summit collapses)
    this.volMat = lam("volcano", () => ({ map: rainforest(), vertexColors: true })) as THREE.MeshLambertMaterial;
    this.volcano = new THREE.Mesh(new THREE.BufferGeometry(), this.volMat);
    this.volcano.position.set(...VOLC); this.volcano.castShadow = true; this.volcano.receiveShadow = true; R.add(this.volcano);

    // ---- the globe ----
    this.globe = new THREE.Group(); this.globe.position.set(...GLOBE);
    const earth = new THREE.Mesh(new THREE.SphereGeometry(GR, 96, 64), lam("earth", () => ({ map: earthTex() })));
    earth.rotation.set(0.12, -((0.835 - 0.25) * Math.PI * 2), 0);
    this.globe.add(earth);
    this.haze = new THREE.ShaderMaterial({
      uniforms: { uBand: { value: 0 }, uCover: { value: 0 }, uCol: { value: new THREE.Color("#fff3c0") } },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vO;
        void main(){ vO = normalize(position); vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uBand, uCover; uniform vec3 uCol; varying vec3 vN; varying vec3 vV; varying vec3 vO;
        void main(){ float lat = asin(clamp(vO.y, -1.0, 1.0)); float phi = atan(vO.z, -vO.x); if (phi < 0.0) phi += 6.2831853;
          float d = abs(phi - 0.835 * 6.2831853); d = min(d, 6.2831853 - d);
          float band = smoothstep(0.5, 0.3, abs(lat) - 0.25 * uCover * 3.0) * smoothstep(uBand * 3.3 + 0.05, uBand * 3.3 - 0.25, d);
          float a = clamp(band + uCover * 0.85, 0.0, 1.0);
          float rim = pow(1.0 - max(dot(vN, vV), 0.0), 2.0);
          float n = 0.94 + 0.06 * sin(phi * 7.0 + lat * 5.0);
          gl_FragColor = vec4(uCol, a * n * (0.14 + 0.62 * rim)); }`,
      transparent: true, depthWrite: false,
    });
    const hz = new THREE.Mesh(new THREE.SphereGeometry(GR * 1.045, 96, 64), this.haze);
    hz.rotation.copy(earth.rotation); hz.layers.set(NOINK); hz.renderOrder = 2; this.globe.add(hz);
    R.add(this.globe);

    // ---- stratosphere: nothing solid, only cards (pincast) ----
    // ---- beach ----
    const bb = new Batch();
    bb.add(quadUp(BEACH[0] - 80, BEACH[0] + 80, BEACH[2] - 8, BEACH[2] + 60, 40, 17, 0), lam("sand", () => ({ map: sandTex() })));
    bb.add(quadUp(BEACH[0] - 600, BEACH[0] + 600, BEACH[2] - 600, BEACH[2] - 8, 60, 30, -0.05), lam("sea", () => ({ map: seaTex() })));
    bb.add(boxGeo(V(BEACH[0] - 0.035, 0, BEACH[2] - 0.035), V(BEACH[0] + 0.035, 2.3, BEACH[2] + 0.035)), lam("pole", () => ({ color: "#f4f1ea" })));
    const um = new THREE.ConeGeometry(1.6, 0.55, 16, 1, true); um.translate(0, 2.35, 0);
    bb.add(um, lam("umbrella", () => ({ map: umbrellaTex(), side: THREE.DoubleSide })), T4(BEACH[0], 0, BEACH[2], 0.2));
    bb.add(quadUp(BEACH[0] - 0.5, BEACH[0] + 0.4, BEACH[2] - 0.3, BEACH[2] + 1.6, 1, 1, 0.02), lam("towel", () => ({ color: "#3f7fc8" })));
    for (let i = 0; i < 10; i++) palm(bb, BEACH[0] - 40 + i * 9 + (i % 3) * 2, BEACH[2] + 22 + (i % 2) * 6, 8 + (i % 3) * 2, 0.15, 50 + i);
    bb.build(R);
    // ---- NASA office ----
    const ob = new Batch();
    ob.add(quadUp(OFFICE[0] - 8, OFFICE[0] + 8, OFFICE[2] - 3, OFFICE[2] + 10, 8, 6, 0), lam("officeFloor", () => ({ color: "#9a8a7a" })));
    ob.add(boxGeo(V(OFFICE[0] - 8, 0, OFFICE[2] - 3.2), V(OFFICE[0] + 8, 4, OFFICE[2] - 3)), lam("officeWall", () => ({ map: wallpaper() })));
    ob.add(boxGeo(V(OFFICE[0] - 3.4, 0.75, OFFICE[2] - 1.6), V(OFFICE[0] - 1.2, 0.82, OFFICE[2] - 0.4)), tableM);
    ob.add(boxGeo(V(OFFICE[0] - 3.0, 0.82, OFFICE[2] - 1.4), V(OFFICE[0] - 2.2, 1.35, OFFICE[2] - 1.1)), lam("monitor", () => ({ color: "#d9d4c8" })));
    ob.add(boxGeo(V(OFFICE[0] - 1.2, 0, OFFICE[2] - 1.15), V(OFFICE[0] + 1.6, 0.06, OFFICE[2] - 0.9)), postM);
    ob.build(R);
    this.chartCv = document.createElement("canvas"); this.chartCv.width = 1024; this.chartCv.height = 768;
    this.chartTex = new THREE.CanvasTexture(this.chartCv); this.chartTex.colorSpace = THREE.SRGBColorSpace; this.chartTex.anisotropy = 8;
    const chart = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.275), new THREE.MeshBasicMaterial({ map: this.chartTex }));
    chart.position.set(OFFICE[0] - 0.05, 1.85, OFFICE[2] - 2.9); chart.layers.set(NOINK); R.add(chart);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.82, 1.4, 0.06), lam("chartFrame", () => ({ color: "#3a3d47" }))); frame.position.set(OFFICE[0] - 0.05, 1.85, OFFICE[2] - 2.95); R.add(frame);
    // ---- crater lake ----
    const lb = new Batch();
    const rimG = mountain([[160, -1], [120, 8], [95, 20], [80, 27], [70, 24], [64, 12], [61, 2], [58, -2]], 160, 0.08, 4);
    lb.add(rimG, lam("calderaRock", () => ({ map: rainforest(), side: THREE.DoubleSide })), T4(LAKE[0], 0, LAKE[2] - 40, 0));
    lb.build(R);
    const lake = new THREE.Mesh(new THREE.CircleGeometry(62, 96), lam("lakeWater", () => ({ map: ctex("lakeTex", 512, 512, (g, r) => { g.fillStyle = "#3cc8c0"; g.fillRect(0, 0, 512, 512); g.strokeStyle = "rgba(235,255,250,0.75)"; g.lineWidth = 3; for (let i = 0; i < 90; i++) { const x = r() * 512, y = r() * 512; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 4, x + 20, y); g.stroke(); } }) })));
    lake.rotation.x = -Math.PI / 2; lake.position.set(LAKE[0], 0.0, LAKE[2] - 40); lake.receiveShadow = true; R.add(lake);
    (lake.material as THREE.MeshLambertMaterial).map!.wrapS = (lake.material as THREE.MeshLambertMaterial).map!.wrapT = THREE.RepeatWrapping;
    (lake.material as THREE.MeshLambertMaterial).map!.repeat.set(12, 12);
    const hullCols = ["#e2453c", "#f2c230", "#3f7fc8"];
    KAYAKS.forEach((_, i) => {
      const g = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lam("hull" + i, () => ({ color: hullCols[i], side: THREE.DoubleSide })));
      hull.scale.set(0.42, 0.28, 1.75); hull.castShadow = true; g.add(hull);
      const deck = new THREE.Mesh(new THREE.CircleGeometry(1, 24), lam("deck" + i, () => ({ color: hullCols[i] }))); deck.rotation.x = -Math.PI / 2; deck.scale.set(0.42, 1.75, 1); deck.position.y = 0.005; g.add(deck);
      const paddle = new THREE.Group();
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.2, 8), lam("shaft", () => ({ color: "#3a3d47" }))); shaft.rotation.z = Math.PI / 2; paddle.add(shaft);
      for (const s of [-1, 1]) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.02, 0.16), lam("blade", () => ({ color: "#f4f1ea" }))); bl.position.x = s * 1.1; paddle.add(bl); }
      paddle.position.set(0, 0.55, 0.2); g.add(paddle);
      this.kayaks.push(g); R.add(g);
    });
  }

  private shotSun(id: number, s: ShotDef, L: LightPreset) {
    let v = this.sunCache.get(id);
    if (v) return v;
    let fx = 0, fz = 0;
    for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
    const n = Math.hypot(fx, fz) || 1; fx /= n; fz /= n;
    const az = THREE.MathUtils.degToRad(L.az), el = THREE.MathUtils.degToRad(L.el);
    const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
    v = new THREE.Vector3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
    this.sunCache.set(id, v);
    return v;
  }
  private actor(i: number) { while (this.actors.length <= i) this.actors.push(new Actor(this.root)); return this.actors[i]; }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const t = f / FPS, s = SHOTS[id - 1], tau = s.tau(t), L = LIGHTS[s.light], K = LOOK[s.light];
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = s.set === "village" && (id === 7 || id === 9 || id === 10 || id === 12 || id === 1) ? 1 : 0.15; cam.far = s.set === "globe" ? 3000 : 6000;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    const focus = V(...c.look), dist = cam.position.distanceTo(focus);
    cam.layers.enable(NOINK);
    // ---- light rig ----
    const sunDir = this.shotSun(id, s, L);
    this.hemi.color.set(L.sky); this.hemi.groundColor.set(L.ground); this.hemi.intensity = L.hemiI;
    this.sun.color.set(L.sunCol); this.sun.intensity = L.sunI;
    const Rr = THREE.MathUtils.clamp(dist * 1.15 + 7, 12, s.set === "village" && dist > 200 ? 900 : 140);
    this.sun.position.copy(focus).addScaledVector(sunDir, Math.max(220, Rr * 2)); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera;
    sc.left = -Rr; sc.right = Rr; sc.top = Rr; sc.bottom = -Rr; sc.near = 10; sc.far = Math.max(480, Rr * 4); sc.updateProjectionMatrix();
    this.sun.shadow.bias = L.bias; this.sun.shadow.normalBias = L.normalBias * (Rr / 12);
    TONE.uLitCol.value.set(...L.lit); TONE.uShadeCol.value.set(...L.shade); TONE.uShadeLift.value.set(...L.lift);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(...K.bounce); TONE.uSat.value = K.sat;
    CHAR.uCharTint.value.set(...L.charTint); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(...L.sideTint);
    const su = this.skyMat.uniforms;
    K.sky.c.forEach((h, i) => untone(h, su["c" + i].value));
    const e = K.sky.e.map((deg) => THREE.MathUtils.degToRad(deg));
    su.e.value.set(e[1], e[2], e[3], e[4]);
    this.sky.position.copy(cam.position); this.stars.position.copy(cam.position);
    this.stars.visible = s.light === "space";
    untone(L.fog, this.fog.color);
    const FOG: Record<string, [number, number]> = { village: [260, 3400], strato: [400, 3000], beach: [80, 900], office: [50, 200], lake: [120, 900], globe: [L.fogNear, L.fogFar] };
    [this.fog.near, this.fog.far] = FOG[s.set];
    if (s.light === "storm" && s.set === "village") [this.fog.near, this.fog.far] = id === 8 ? [150, 2400] : [500, 6500];
    scene.fog = this.fog; scene.background = null;
    // horizon clouds around the camera (not in space)
    for (let i = 0; i < this.clouds.length; i++) {
      const m = this.clouds[i], mat = m.material as THREE.MeshBasicMaterial;
      m.visible = s.light !== "space" && s.set !== "office";
      const a = (i / 9) * Math.PI * 2 + 0.3, d = 900;
      m.position.set(cam.position.x + Math.cos(a) * d, (s.set === "strato" ? cam.position.y + 60 : 160) + (i % 4) * 40, cam.position.z + Math.sin(a) * d);
      const w = 220 + (i % 4) * 50; m.scale.set(w, w / 2, 1); m.lookAt(cam.position.x, m.position.y, cam.position.z);
      mat.map = this.cloudMaps[s.light][i % 4];
    }
    // ---- volcano state ----
    const H = summitH(tau), cr = craterR(tau), key = `${H.toFixed(1)}|${cr.toFixed(1)}`;
    if (key !== this.volKey) { this.volcano.geometry.dispose(); this.volcano.geometry = mountain(volcanoProfile(H, cr)); this.volKey = key; }
    const ash = s.set === "village" ? ashy(tau) : 0;
    this.volMat.color.setRGB(1 - 0.42 * ash, 1 - 0.45 * ash, 1 - 0.38 * ash);
    // ---- roof under wet ash ----
    const fall = smooth((tau - T_ROOF) / 0.35), wet = s.set === "village" ? smooth((tau - 22.4) / 2.4) : 0;
    this.roofMat.color.setRGB(1 - 0.5 * wet, 1 - 0.48 * wet, 1 - 0.4 * wet);
    this.roof.position.y = 4.2 - 1.6 * fall; this.roof.rotation.set(0.35 * fall, 0.25, -0.25 * fall);
    // ---- seismograph paper ----
    const sk = Math.round(tau * 15);
    if (s.set === "village" && id === 5 && sk !== this.seisK) {
      this.seisK = sk;
      const g = this.seisCv.getContext("2d")!;
      g.fillStyle = "#fbfaf2"; g.fillRect(0, 0, 512, 128); g.strokeStyle = "#cfd6e0"; g.lineWidth = 1; for (let x = 0; x < 512; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); }
      g.strokeStyle = "#d42a2a"; g.lineWidth = 3; g.beginPath();
      for (let x = 0; x < 512; x += 2) { const tt = tau - (512 - x) / 120, amp = tt > T_SHAKE ? 40 : tt > 12.8 ? 9 : 2; const y = 64 + amp * Math.sin(x * 1.7 + tt * 30) * Math.sin(x * 0.31); x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke(); this.seisTex.needsUpdate = true;
    }
    this.seisDrum.rotation.x = tau * 0.6;
    // ---- globe haze ----
    if (s.set === "globe") {
      const band = id === 14 ? smooth((t - 42.8) / 3.3) : id === 2 || id >= 16 ? 1 : 0;
      const cover = id === 14 ? smooth((t - 44.6) / 1.8) : id === 2 || id >= 16 ? 1 : 0;
      this.haze.uniforms.uBand.value = band; this.haze.uniforms.uCover.value = cover;
      this.globe.rotation.y = 0.02 * Math.sin(t * 0.3);
    }
    // ---- chart ----
    if (s.set === "office") {
      const k = Math.round(clamp01((t - 56.3) / 2.6) * 40) / 40;
      if (k !== this.chartK) { this.chartK = k; drawChart(this.chartCv.getContext("2d")!, k); this.chartTex.needsUpdate = true; }
    }
    // ---- kayaks ----
    this.kayaks.forEach((g, i) => {
      const [x, z, y] = kayakPos(i, t);
      g.position.set(x, y - 0.12, z); g.rotation.set(0.03 * Math.sin(t * 2 + i), 0.08 * Math.sin(t * 0.5 + i), 0.04 * Math.sin(t * 1.7 + i));
      (g.children[2] as THREE.Group).rotation.set(0, 0, 0.5 * Math.sin(t * 2.6 + i * 1.3));
    });
    // ---- cast + effects ----
    const right = V(0, 0, 0).setFromMatrixColumn(cam.matrixWorld, 0);
    const st = stage(id, t, { pos: cam.position, right }, cam);
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const tint = s.light === "golden" ? "#ffcf9e" : "#ffffff";
    let ai = 0;
    const used: Actor[] = [];
    for (const p of st.places) {
      const sc2 = p.scale ?? 1;
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y + 1.1 * sc2, p.z), 3.5))) continue;
      const a = this.actor(ai++);
      const [w, h, k] = p.size ?? [300, 500, 0.5];
      a.r = this.pool.req(p.key, w, h, k, p.draw);
      a.mesh.visible = true; a.mesh.position.set(p.x, p.y, p.z);
      a.mesh.rotation.set(0, p.yaw ?? Math.atan2(cam.position.x - p.x, cam.position.z - p.z), p.roll ?? 0);
      a.mesh.scale.set(p.mirror ? -sc2 : sc2, sc2, sc2);
      if (a.mat.emissiveMap) a.mat.emissive.set(tint);
      a.mesh.castShadow = L.actorShadow;
      used.push(a);
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    let fi = 0;
    const fused: Fx[] = [];
    for (const p of st.fx) {
      if (!this.frustum.intersectsSphere(this.sph.set(this.v.set(p.x, p.y, p.z), Math.max(p.w, p.h)))) continue;
      const ef = this.fx(fi++);
      ef.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw);
      ef.use(!!p.soft); ef.mesh.visible = true; ef.mesh.position.set(p.x, p.y, p.z);
      if (p.flat) ef.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0);
      else { ef.mesh.quaternion.copy(cam.quaternion); ef.mesh.rotateZ(p.rot ?? 0); }
      ef.mesh.scale.set(p.w, p.h, 1);
      fused.push(ef);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush();
    for (const a of used) a.bind();
    for (const ef of fused) ef.bind();
    return focus;
  }
}
