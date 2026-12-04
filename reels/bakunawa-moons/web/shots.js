// ---------- shared helpers (Filipino mythology series) ----------
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const popK = (lt, t0, d = .3) => backOut(clamp((lt - t0) / d));
function scaled(ctx, x, y, k, fn) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); fn(); ctx.restore(); }
function flashOver(ctx, a, col = '255,250,235') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function tintOver(ctx, col, a, op = 'multiply') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = op; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function speedLines(ctx, a, t, seed = 1) { if (a <= 0) return; const R = rng(seed); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; for (let i = 0; i < 14; i++) { const y = 200 + R() * 1500, x = ((R() * 1600 - t * 2600) % 1600 + 1600) % 1600 - 260; line(ctx, x, y, x + 160 + R() * 200, y, 5, 'rgba(255,255,255,.55)'); } ctx.restore(); }
function impact(ctx, lt, t0, x, y, r = 200, col = '#ffd23a', seed = 7) { const k = lt - t0; if (k <= 0 || k > .45) return; const sc = backOut(clamp(k / .12)) * (1 - clamp((k - .28) / .17)); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); burst(ctx, 0, 0, r, 12, col, seed); burst(ctx, 0, 0, r * .55, 10, '#fff6c4', seed + 1); ctx.restore(); }
function shakeAmt(lt, t0, amp = 22, decay = 3) { return lt > t0 ? Math.max(0, 1 - (lt - t0) * decay) * amp : 0; }
function nightSky(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawNightSky(ctx, t);
  if (o.moon !== false) { applyCam(ctx, cam, .12); const m = o.moon || [820, 300, 90]; drawMoon(ctx, m[0], m[1], m[2], t); }
  applyCam(ctx, cam, .18); drawCloud(ctx, 200 + t * 8, 520, 90, 2, .25); drawCloud(ctx, 900 + t * 5, 640, 70, 4, .2);
}
function daySky(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawSky(ctx, o.top || '#3ea6ee', o.bot || '#d4f0fb');
  if (o.sun !== false) { applyCam(ctx, cam, .1); const s = o.sun || [860, 260, 80]; drawSun(ctx, s[0], s[1], s[2], t, o.sunPow || .9); }
  applyCam(ctx, cam, .15); drawCloud(ctx, 160 + t * 6, 300, 110, 1); drawCloud(ctx, 780 + t * 4, 180, 85, 2); drawCloud(ctx, 1050 + t * 5, 480, 70, 3, .9);
}
const torchProp = (c, k, h, a, side) => { if (k !== 'R') return; c.save(); c.translate(h[0], h[1]); rrect(c, -.022, -.02, .044, .1, .01); fillStroke(c, '#d8dde6', .012); rrect(c, -.028, -.035, .056, .03, .008); fillStroke(c, '#fff6c4', .01); c.restore(); };
function upLight(ctx, x, y, r, a = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y + r * .3, r * .05, x, y, r); g.addColorStop(0, `rgba(255,220,140,${.55 * a})`); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
function glow(ctx, x, y, r, rgb = '255,220,140', a = .5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, r * .05, x, y, r); g.addColorStop(0, `rgba(${rgb},${a})`); g.addColorStop(1, `rgba(${rgb},0)`); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
function pennant(ctx, x, y, k, label, col = '#c0392b', size = 110) { scaled(ctx, x, y, k, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(-.05); ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(label).width + 90; rrect(ctx, -w / 2, -size * .72, w, size * 1.45, 20); fillStroke(ctx, col, 8); text(ctx, label, 0, 4, size, '#fff6e0', INK, 0, 'Poppins', 700); ctx.restore(); }); }
const SHOTS = [];
// ---------- the Bakunawa and the seven moons ----------
const V1 = { cols: PAL.red, hat: 'none', belt: false }, V2 = { cols: PAL.blue, hat: 'none', belt: false, hair: .4 }, V3 = { cols: PAL.yellow, hat: 'salakot' }, V4 = { cols: PAL.green, hat: 'none', belt: false };
const BATHALA = { cols: ['#fff6dc', '#fff6dc'], hat: 'none', belt: false, dress: 1, beard: true };
const WRITER = { cols: ['#3a2a4a', '#3a2a4a'], hat: 'captain', vest: '#e8dcc0' };
// serpent body from a base point in the sea to its head, with a wave
function serpentPts(bx, by, hx, hy, t, amp = 60, n = 9) {
  const pts = []; for (let i = 0; i <= n; i++) { const k = i / n; const x = lerp(bx, hx, k), y = lerp(by, hy, k) - Math.sin(k * Math.PI) * 120; const nx = -(hy - by), ny = hx - bx, L = Math.hypot(nx, ny) || 1; const w = Math.sin(k * 7 - t * 3) * amp * Math.sin(k * Math.PI); pts.push([x + nx / L * w, y + ny / L * w]); }
  return pts;
}
function seaBand(ctx, top, t, tint = 0) { drawSeaNight(ctx, top, t, tint); }
function potProp(kind) {
  return (c, k, h, a, side) => { if (k !== 'R') return; c.save(); c.translate(h[0], h[1]);
    if (kind === 'pot') { c.rotate(-.3); rrect(c, -.12, -.02, .2, .12, .02); fillStroke(c, '#8a8f9a', .012); line(c, .08, .02, .16, .0, .012); }
    else if (kind === 'spoon') { c.rotate(.9); line(c, 0, 0, 0, -.18, .016, '#a87b4f'); ellipse(c, 0, -.2, .03, .045); fillStroke(c, '#a87b4f', .01); }
    else if (kind === 'stick') { c.rotate(.6); line(c, 0, .02, 0, -.2, .018, '#8a5a30'); circle(c, 0, -.21, .025); fillStroke(c, '#e8dcc0', .01); }
    c.restore(); };
}
function hitLines(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 6; i++) { const an = -Math.PI / 2 + (i - 2.5) * .45; line(ctx, x + Math.cos(an) * r, y + Math.sin(an) * r, x + Math.cos(an) * r * 1.6, y + Math.sin(an) * r * 1.6, 8, '#ffe14d'); } ctx.restore(); }
function drum(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -80, -100, 160, 110, 12); fillStroke(ctx, '#c0392b', 6); ellipse(ctx, 0, -100, 80, 22); fillStroke(ctx, '#f6ead0', 6); for (let i = -2; i <= 2; i++) line(ctx, i * 32, -80, i * 32 + 16, 0, 4, '#e8c04a'); ctx.restore(); }
function bathalaFig(ctx, x, y, s, t, o = {}) {
  glow(ctx, x, y - s * .7, s * .9, '255,225,140', .45);
  ctx.save(); ctx.translate(x, y - .765 * s); for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); path(ctx, [[-.03 * s, -.22 * s], [0, -.34 * s - Math.sin(t * 3 + i) * .02 * s], [.03 * s, -.22 * s]]); ctx.fillStyle = 'rgba(255,215,90,.8)'; ctx.fill(); } ctx.restore();
  drawStick(ctx, C(BATHALA, Object.assign({ x, y, s, t, shadow: false, face: { eyes: 'happy', mouth: 'smile' } }, o)));
}

// A — hook: the village bangs pots at a moon-chomping serpent
SHOTS.push({ start: 0, end: 3.15, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const hits = [.35, .9, 2.1, 2.45]; const lastHit = hits.filter(h => lt > h).pop() || -1;
  const sk = shake(t * 3, shakeAmt(lt, lastHit, 10, 4), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 820 + hh[1] + sk[1], z: kf(lt, [[0, 1.05], [3.1, 1.15]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, .3); seaBand(ctx, 900, t);
  applyCam(ctx, cam, .6);
  const bite = .5 + .5 * Math.sin(t * 5);
  drawMoonCute(ctx, 640, 360, 110, t, 'scared');
  drawSerpent(ctx, serpentPts(1200, 1000, 820, 460, t, 50), t, { w: 80, open: bite * .9, eyeWide: true });
  applyCam(ctx, cam, 1); drawGround(ctx, 1180, '#3f6a4a', .35);
  drawNipaHut(ctx, 140, 1190, .9, .35, .9);
  const people = [[280, V1, 'pot'], [540, V2, 'pot'], [800, V3, 'stick']];
  people.forEach(([x, ch, kind], i) => { const up = Math.sin(t * 14 + i) > 0; drawStick(ctx, C(ch, { x, y: 1360, s: 430, armLen: 1.1, arms: { L: [2.3, .4], R: up ? [2.7, .3] : [2.0, .6] }, prop: potProp(i === 2 ? 'stick' : 'spoon'), propBehind: (c, k, h) => { if (k === 'L' && i < 2) { c.save(); c.translate(h[0], h[1] - .03); rrect(c, -.1, -.05, .2, .1, .02); fillStroke(c, '#8a8f9a', .012); c.restore(); } },
    face: { eyes: 'wide', mouth: 'teeth', browAng: -.3, look: [.4, -1] } })); });
  drum(ctx, 920, 1370, .9);
  for (const h of hits) impact(ctx, lt, h, 300 + (h * 300) % 500, 830, 110, '#ffe14d', 3 + h);
  noteMarks(ctx, 540, 800, 1.2, t, 1);
} });
// B — Bathala made seven moons
SHOTS.push({ start: 3.15, end: 7.75, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.15], [4.5, 1.02]]), r: 0 };
  applyCam(ctx, cam, .08); drawNightSky(ctx, t, -400, 1400, ['#1b2a6a', '#4a3a8a', '#8a5aa0']);
  applyCam(ctx, cam, .2); for (let i = 0; i < 5; i++) drawCloud(ctx, -100 + i * 300, 1250 + (i % 2) * 60, 180, 30 + i, .9);
  applyCam(ctx, cam, 1);
  pennant(ctx, 540, 280, popK(lt, .2, .3), 'VISAYAN MYTH', '#7a4bc4', 70);
  drawCloud(ctx, 540, 1230, 260, 9);
  bathalaFig(ctx, 540, 1200, 620, t, { arms: lt > 2.7 ? { L: [2.5, .3], R: [2.5, .3] } : { L: [.5, -.3], R: [.5, -.3] } });
  for (let i = 0; i < 7; i++) {
    const a = Math.PI + (i + .5) / 7 * Math.PI, mx = 540 + Math.cos(a) * 420, my = 760 + Math.sin(a) * 330;
    const k = popK(lt, 3.05 + i * .09, .25); if (k <= 0) continue;
    scaled(ctx, mx, my, k, () => drawMoonCute(ctx, mx, my, 52, t, 'smile', .6));
  }
} });
// C — a giant sea serpent rises
SHOTS.push({ start: 7.75, end: 10.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const rise = kf(lt, [[.1, 0], [1.4, 1, easeOut]]);
  const sk = shake(t * 3, 8 * (1 - rise) * (lt > .1 ? 1 : 0), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 860 + hh[1] + sk[1], z: kf(lt, [[0, 1.0], [2.4, 1.12]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, .2); for (let i = 0; i < 7; i++) { const a = Math.PI + (i + .5) / 7 * Math.PI; drawMoonCute(ctx, 540 + Math.cos(a) * 430, 560 + Math.sin(a) * 260, 40, t, lt > 1.6 ? 'scared' : 'smile', .4); }
  applyCam(ctx, cam, 1); seaBand(ctx, 1150, t);
  const hy = lerp(1500, 620, rise);
  drawSerpent(ctx, serpentPts(300, 1700, 560, hy, t, 50), t, { w: 130, open: lt > 1.7 ? .5 + .2 * Math.sin(t * 6) : .1, eyeWide: lt > 1.5, brow: lt > 1.5 ? 1 : 0 });
  // splash where it breaks the surface
  if (lt > .2 && lt < 1.6) { const a = 1 - (lt - .2) / 1.4; for (let i = 0; i < 8; i++) { const an = -Math.PI + i / 7 * Math.PI, d = (lt - .2) * 300; circle(ctx, 420 + Math.cos(an) * d, 1180 + Math.sin(an) * d * .8, 22 * a + 4); fillStroke(ctx, '#bfe6ff', 4); } }
  ctx.save(); ctx.globalAlpha = .9; ctx.fillStyle = '#22336f'; ctx.fillRect(-500, 1300, 2100, 900); ctx.restore();
  for (let i = 0; i < 12; i++) { const x = ((i * 190 + t * 40) % 1900) - 400; ctx.beginPath(); ctx.moveTo(x, 1300); ctx.quadraticCurveTo(x + 45, 1280, x + 90, 1300); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(200,230,255,.6)'; ctx.stroke(); }
} });
// D — swallowed them, one by one
SHOTS.push({ start: 10.2, end: 13.35, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const eats = [1.24, 1.8, 2.36, 2.6, 2.84, 3.0]; // six moons go
  const lastE = eats.filter(e => lt > e).pop() || -1;
  const sk = shake(t * 3, shakeAmt(lt, lastE, 9, 5), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 820 + hh[1] + sk[1], z: kf(lt, [[0, 1.0], [3.1, 1.08]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, 1);
  const moons = []; for (let i = 0; i < 7; i++) { const a = Math.PI + (i + .5) / 7 * Math.PI; moons.push([540 + Math.cos(a) * 430, 640 + Math.sin(a) * 320]); }
  // target the next uneaten moon
  const next = eats.findIndex(e => lt < e); const idx = next < 0 ? 6 : next;
  const tgt = moons[idx]; const prevE = idx > 0 ? eats[idx - 1] : .3; const nextE = next < 0 ? 99 : eats[idx];
  const reach = clamp((lt - prevE) / Math.max(.1, nextE - prevE));
  const hx = lerp(560, tgt[0], easeIn(reach) * (next < 0 ? .4 : 1)), hy = lerp(980, tgt[1] + 40, easeIn(reach) * (next < 0 ? .4 : 1));
  moons.forEach(([mx, my], i) => { if (i < 6 && lt > eats[i]) return; drawMoonCute(ctx, mx, my, 56, t, i === idx ? 'scared' : 'smile', .5); });
  seaBand(ctx, 1280, t);
  drawSerpent(ctx, serpentPts(280, 1800, hx, hy, t, 40), t, { w: 120, open: reach > .6 && next >= 0 ? (reach - .6) * 2.5 : .15, eyeWide: true });
  for (const e of eats) { impact(ctx, lt, e, moons[eats.indexOf(e)][0], moons[eats.indexOf(e)][1], 90, '#fff3c4', 5); }
  // counter
  const left = 7 - eats.filter(e => lt > e).length; const ck = 1 + .25 * Math.max(0, 1 - (lt - lastE) * 5);
  scaled(ctx, 220, 1000, ck, () => { rrect(ctx, 120, 940, 200, 120, 20); fillStroke(ctx, '#fff3c4', 7); text(ctx, `${left}`, 180, 1002, 80, '#4a2614', null, 0, 'Poppins', 700); circle(ctx, 265, 1000, 28); fillStroke(ctx, '#fff3c4', 5); });
} });
// E1 — the last moon
SHOTS.push({ start: 13.35, end: 15.05, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.0], [1.7, 1.15]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, 1);
  drawMoonCute(ctx, 540 + Math.sin(t * 30) * 4, 560, 200, t, 'scared', 1);
  sweat(ctx, 760, 420, 50, 1);
  const hy = kf(lt, [[0, 1700], [1.7, 1150]]);
  drawSerpent(ctx, serpentPts(900, 2100, 520, hy, t, 30), t, { w: 200, open: .6 + .1 * Math.sin(t * 8), eyeWide: true, brow: 1 });
} });
// E2 — the people had had enough
SHOTS.push({ start: 15.05, end: 16.45, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.3], [1.4, 1.18]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#3f6a4a', .35);
  [[260, V1], [540, V4], [820, V3]].forEach(([x, ch], i) => { drawStick(ctx, C(ch, { x, y: 1370, s: 460, arms: POSE.hips.arms, face: { eyes: 'normal', mouth: 'frown', browAng: .45, look: [0, -.5] } }));
    if (lt > .6) puff(ctx, x + (i - 1) * 10, 900 - (lt - .6) * 200, 40 + (lt - .6) * 40, t, '#e8e4f0', 7 + i, Math.max(0, 1 - (lt - .6))); });
} });
// F — pots, drums and gongs, shouting for their moon
SHOTS.push({ start: 16.45, end: 21.0, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const hPot = .85, hDrum = 1.72, hGong = 2.35;
  const hits = [hPot, hPot + .25, hDrum, hDrum + .2, hGong, 3.1, 3.4, 3.7, 4.0];
  const lastH = hits.filter(h => lt > h).pop() || -1; const sk = shake(t * 3, shakeAmt(lt, lastH, 10, 5), 3);
  const cam = { x: kf(lt, [[0, 300], [1.0, 300], [1.4, 540], [1.9, 540], [2.2, 780], [2.9, 780], [3.3, 540]]) + hh[0] + sk[0], y: 860 + hh[1] + sk[1], z: kf(lt, [[0, 1.4], [2.9, 1.4], [3.4, 1.0, easeOut], [4.5, 1.04]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#3f6a4a', .35);
  drawNipaHut(ctx, 540, 1250, .8, .35, .9);
  const bang = (h) => lt > h && lt < h + .15;
  drawStick(ctx, C(V2, { x: 300, y: 1380, s: 420, armLen: 1.1, arms: { L: [2.1, .5], R: bang(hPot) || bang(hPot + .25) ? [2.0, .6] : [2.8, .2] }, prop: potProp('spoon'), propBehind: (c, k, h) => { if (k === 'L') { c.save(); c.translate(h[0], h[1] - .03); rrect(c, -.1, -.05, .2, .1, .02); fillStroke(c, '#8a8f9a', .012); c.restore(); } }, face: { eyes: 'wide', mouth: 'teeth', browAng: .35, look: [.2, -1] } }));
  drum(ctx, 540, 1400, 1.1);
  drawStick(ctx, C(V1, { x: 540, y: 1330, s: 400, armLen: 1.1, arms: { L: bang(hDrum) ? [1.2, .3] : [2.4, .3], R: bang(hDrum + .2) ? [1.2, .3] : [2.4, .3] }, prop: potProp('stick'), face: { eyes: 'wide', mouth: 'teeth', browAng: .35, look: [0, -1] } }));
  drawGong(ctx, 840, 1060, 120, t, clamp(1 - (lt - hGong) * 2) * (lt > hGong ? 1 : 0));
  line(ctx, 700, 1000, 980, 1000, 10, '#8a5a30'); line(ctx, 720, 1000, 700, 1380, 10, '#8a5a30'); line(ctx, 960, 1000, 980, 1380, 10, '#8a5a30');
  drawStick(ctx, C(V3, { x: 700, y: 1400, s: 400, armLen: 1.2, arms: { L: [.3, -.1], R: bang(hGong) ? [1.7, -.2] : [2.4, .2] }, prop: potProp('stick'), face: { eyes: 'wide', mouth: 'teeth', browAng: .35, look: [1, -.3] } }));
  for (const [h, x, y] of [[hPot, 300, 820], [hPot + .25, 300, 820], [hDrum, 540, 1260], [hDrum + .2, 540, 1260], [hGong, 840, 1060]]) impact(ctx, lt, h, x, y, 100, '#ffe14d', 3 + h * 7);
  if (lt > 3.0) { const k = popK(lt, 3.05, .3); scaled(ctx, 540, 440, k, () => { drawBubble(ctx, 540, 440, 640, 190, 400, 640, 1, false); text(ctx, 'GIVE IT BACK!', 540, 444, 64, '#d42a2a', null, 0, 'Poppins', 700); }); }
  noteMarks(ctx, 540, 900, 1.3, t, clamp((lt - .8) * 2));
} });
// G — startled, it spits the moon out and sinks
SHOTS.push({ start: 21.0, end: 24.15, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const spit = 1.48, sink = 1.95;
  const sk = shake(t * 3, shakeAmt(lt, .05, 14, 3) + shakeAmt(lt, spit, 14, 4), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 820 + hh[1] + sk[1], z: kf(lt, [[0, 1.12], [3.1, 1.02]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, 1);
  const hy = lt < sink ? kf(lt, [[0, 700], [.2, 620, backOut]]) : kf(lt, [[sink, 620], [2.6, 1700, ease]]);
  const mk = clamp((lt - spit) / .7);
  if (lt > spit) { const mx = lerp(640, 600, mk), my = lerp(700, 320, easeOut(mk)); ctx.save(); ctx.translate(mx, my); ctx.rotate((1 - mk) * 6); drawMoonCute(ctx, 0, 0, lerp(40, 130, easeOut(mk)), t, mk > .8 ? 'smile' : 'scared', 1); ctx.restore(); for (let i = 0; i < 5; i++) sparkle(ctx, mx + Math.cos(i * 1.3) * 160, my + Math.sin(i * 1.3) * 120, 30, 1 - mk * .5); }
  seaBand(ctx, 1250, t);
  drawSerpent(ctx, serpentPts(300, 1800, 520, hy, t, 50), t, { w: 140, open: lt > spit - .25 && lt < spit + .3 ? 1 : .15, eyeWide: true, brow: lt < sink ? -1 : 0 });
  if (lt < .6) { const k = popK(lt, .05, .2); scaled(ctx, 760, 480, k, () => text(ctx, '!!', 760, 480, 150, '#ffe14d', INK, 16)); }
  if (lt > 2.7 && lt < 3.2) { const a = 1 - (lt - 2.7) * 2; for (let i = 0; i < 9; i++) { const an = -Math.PI + i / 8 * Math.PI, d = (lt - 2.7) * 500; circle(ctx, 500 + Math.cos(an) * d, 1260 + Math.sin(an) * d * .9, 26 * a + 4); fillStroke(ctx, '#bfe6ff', 4); } }
} });
// H — that's why we only have one moon
SHOTS.push({ start: 24.15, end: 27.3, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.0], [3.1, 1.12]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, .5); seaBand(ctx, 1000, t);
  applyCam(ctx, cam, 1);
  drawMoonCute(ctx, 540, 520, 170, t, 'smile', 1);
  drawGround(ctx, 1250, '#3f6a4a', .3); drawPalm(ctx, 120, 1270, 560, t, .3, .1);
  [[330, V1], [560, V2], [790, V4]].forEach(([x, ch], i) => drawStick(ctx, C(ch, { x, y: 1380, s: 400, bob: Math.abs(Math.sin(t * 8 + i)) * -.04, arms: POSE.handsUp.arms, face: { eyes: 'happy', mouth: 'grin' } })));
  const k = popK(lt, 2.4, .3); scaled(ctx, 820, 340, k, () => { circle(ctx, 820, 340, 80); fillStroke(ctx, '#ffe14d', 8); text(ctx, '1', 820, 346, 100, '#4a2614', null, 0, 'Poppins', 700); });
} });
// I — Spanish writers recorded it
SHOTS.push({ start: 27.3, end: 31.0, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.12], [3.6, 1.04]]), r: 0 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#5a3a2a'; ctx.fillRect(-500, -500, 2100, 2900);
  glow(ctx, 760, 500, 600, '255,190,100', .35);
  drawCandle(ctx, 880, 1060, 1.1, t);
  drawDesk(ctx, 540, 1080, 1000, 500);
  // open journal
  ctx.save(); ctx.translate(560, 1050); ctx.rotate(-.04);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(sd * 260, -10); ctx.lineTo(sd * 260, -330); ctx.quadraticCurveTo(sd * 130, -350, 0, -320); ctx.closePath(); fillStroke(ctx, '#f6ecd0', 6); }
  const wr = clamp((lt - .9) / 1.2); for (let k = 0; k < 6; k++) { const w = clamp(wr * 6 - k) * 180; if (w > 0) line(ctx, -230, -280 + k * 42, -230 + w, -280 + k * 42, 5, '#6a4a3a'); }
  if (lt > 2.2) { const k = popK(lt, 2.2, .3); scaled(ctx, 130, -170, k, () => { rrect(ctx, 30, -300, 200, 230, 6); fillStroke(ctx, '#efe2c0', 4); drawGong(ctx, 130, -190, 45, t, 0); drawStick(ctx, C(V3, { x: 80, y: -90, s: 110, shadow: false, arms: { L: [.3, -.1], R: [1.6, -.2] } })); }); }
  ctx.restore();
  drawStick(ctx, C(WRITER, { x: 250, y: 1320, s: 560, armLen: 1.3, arms: { L: [.4, -.2], R: { ik: [.5 + Math.sin(t * 16) * .02 * (lt > .9 && lt < 2.1 ? 1 : 0), -.5], bend: 1 } }, face: { eyes: lt > 2.2 ? 'wide' : 'normal', mouth: lt > 2.2 ? 'o' : 'flat', look: [1, .5], browUp: lt > 2.2 ? 1 : 0 },
    prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0], h[1]); c.rotate(.5); line(c, 0, .03, 0, -.16, .008); c.beginPath(); c.moveTo(0, -.16); c.quadraticCurveTo(.06, -.1, .01, 0); c.quadraticCurveTo(-.03, -.08, 0, -.16); fillStroke(c, '#ffffff', .008); c.restore(); } } }));
  pennant(ctx, 540, 300, popK(lt, .1, .3), 'SPANISH RECORDS', '#c0392b', 70);
} });
// J — during eclipses, back in the 1700s
SHOTS.push({ start: 31.0, end: 33.9, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const sk = shake(t * 3, shakeAmt(lt, 1.2, 8, 4) + shakeAmt(lt, 2.0, 8, 4), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 820 + hh[1] + sk[1], z: kf(lt, [[0, 1.1], [2.9, 1.0]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, 1);
  const dark = kf(lt, [[.2, 0], [1.2, 1]]);
  drawMoonCute(ctx, 540, 560, 170, t, 'sleepy', 1 - dark * .7);
  ctx.save(); circle(ctx, 540, 560, 172); ctx.clip(); ctx.fillStyle = `rgba(150,40,30,${.65 * dark})`; ctx.fillRect(300, 300, 500, 500); circle(ctx, lerp(900, 560, dark), 560, 175); ctx.fillStyle = `rgba(20,10,20,${.6 * dark})`; ctx.fill(); ctx.restore();
  drawGround(ctx, 1250, '#3f6a4a', .45);
  drawGong(ctx, 300, 1050, 110, t, clamp(1 - (lt - 1.2) * 2) * (lt > 1.2 ? 1 : 0));
  drawGong(ctx, 780, 1060, 100, t, clamp(1 - (lt - 2.0) * 2) * (lt > 2.0 ? 1 : 0));
  pennant(ctx, 540, 240, popK(lt, 1.75, .3), '1700s', '#c0392b', 100);
  tintOver(ctx, '#e8c08a', .3);
} });
// K — some towns still bang pots
SHOTS.push({ start: 33.9, end: 37.95, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.0], [4, 1.1]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, .2);
  const dark = kf(lt, [[2.9, 0], [3.5, 1]]);
  drawMoonCute(ctx, 760, 330, 90, t, dark > .5 ? 'scared' : 'smile', 1 - dark * .8);
  ctx.save(); circle(ctx, 760, 330, 92); ctx.clip(); circle(ctx, lerp(950, 760, dark), 330, 95); ctx.fillStyle = `rgba(20,10,25,${.8 * dark})`; ctx.fill(); ctx.restore();
  applyCam(ctx, cam, 1);
  // modern houses with windows
  const houses = [[100, 420, '#e0a36a'], [420, 520, '#9fc0e0'], [760, 460, '#e8c96a']];
  houses.forEach(([x, h, c], i) => { rrect(ctx, x - 160, 1250 - h, 320, h, 6); fillStroke(ctx, c, 7); path(ctx, [[x - 190, 1250 - h], [x, 1250 - h - 120], [x + 190, 1250 - h]]); fillStroke(ctx, '#c0503a', 7);
    for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) { rrect(ctx, x - 110 + q * 140, 1250 - h + 50 + r * 150, 80, 90, 6); fillStroke(ctx, '#ffd86a', 5); } });
  drawGround(ctx, 1250, '#6a6a7a', .2);
  const people = [[180, V1], [440, V2], [700, V4], [930, V3]];
  people.forEach(([x, ch], i) => { const go = lt > 1.9; const up = go && Math.sin(t * 14 + i) > 0; drawStick(ctx, C(ch, { x, y: 1400, s: 380, armLen: 1.1, arms: go ? { L: [2.1, .5], R: up ? [2.8, .2] : [2.0, .6] } : POSE.idle.arms, prop: go ? potProp('spoon') : null, propBehind: go ? (c, k, h) => { if (k === 'L') { c.save(); c.translate(h[0], h[1] - .03); rrect(c, -.1, -.05, .2, .1, .02); fillStroke(c, '#8a8f9a', .012); c.restore(); } } : null,
    face: go ? { eyes: 'happy', mouth: 'grin' } : { eyes: 'normal', mouth: 'smile', look: [.5, -1] } })); });
  noteMarks(ctx, 540, 1000, 1.2, t, clamp((lt - 1.95) * 2));
} });
// L — just in case
SHOTS.push({ start: 37.95, end: 39.6, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.2], [1.6, 1.28]]), r: 0 };
  nightSky(ctx, t, cam, { moon: false });
  applyCam(ctx, cam, .4); seaBand(ctx, 1050, t);
  applyCam(ctx, cam, 1);
  drawMoonCute(ctx, 780, 380, 120, t, 'smile', 1);
  // the serpent peeks, then ducks back under
  const peek = kf(lt, [[.3, 0], [.6, 1, backOut], [1.1, 1], [1.4, 0]]);
  ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, 1560); ctx.clip(); drawSerpent(ctx, serpentPts(900, 1500, 880, 1060 - peek * 200, t, 10, 4), t, { w: 90, eyeWide: true, open: 0 }); ctx.restore();
  drawGround(ctx, 1250, '#3f6a4a', .3);
  const bang = lt > .35 && lt < .5;
  drawStick(ctx, C(V1, { x: 380, y: 1420, s: 520, armLen: 1.1, arms: { L: [2.1, .5], R: bang ? [2.0, .6] : [2.8, .2] }, prop: potProp('spoon'), propBehind: (c, k, h) => { if (k === 'L') { c.save(); c.translate(h[0], h[1] - .03); rrect(c, -.1, -.05, .2, .1, .02); fillStroke(c, '#8a8f9a', .012); c.restore(); } }, face: { eyes: lt > .7 ? 'smug' : 'normal', mouth: 'smirk', look: [1, 0], browOne: 1 } }));
  impact(ctx, lt, .35, 300, 820, 90, '#ffe14d', 4);
} });
