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
// ---------- the nuno sa punso ----------
const KID1 = { cols: PAL.red, hat: 'none', belt: false }, KID2 = { cols: PAL.blue, hat: 'none', belt: false, hair: .3 };
const NUNO = { cols: ['#7a5a3a', '#7a5a3a'], hat: 'none', beard: true, vest: '#c9a070' };
const ALB = { cols: ['#3f8a6a', '#e8dcc0'], hat: 'none', belt: false, hair: .25 };
const MOM = { cols: PAL.purple, hat: 'none', belt: false, hair: .5 };
function field(ctx, t, cam, o = {}) {
  daySky(ctx, t, cam, { sun: o.sun || [860, 260, 70], top: o.top, bot: o.bot });
  applyCam(ctx, cam, .45); drawHills(ctx, 950, t, ['#7cc36a', '#5aa85a'], 0, o.seed || 3);
  applyCam(ctx, cam, 1); drawGround(ctx, o.ground || 1240, '#86cc6c');
}
function nunoFig(ctx, x, y, s, t, o = {}) {
  drawStick(ctx, C(NUNO, Object.assign({ x, y, s, t, arms: { L: [.3, -.1], R: [.5, -.6] }, face: { eyes: 'normal', mouth: 'flat', browAng: .1 },
    prop: (c, k, h) => { if (k === 'R') { line(c, h[0], h[1] - .05, h[0] + .02, h[1] + .35, .02, '#8a5a30'); circle(c, h[0], h[1] - .06, .03); fillStroke(c, '#8a5a30', .01); } } }, o)));
}
function swollenFeet(ctx, x, y, s, k) { if (k <= 0) return; for (const sd of [-1, 1]) { ellipse(ctx, x + sd * .11 * s, y - .02 * s, .1 * s * k, .065 * s * k); fillStroke(ctx, '#f4a6a6', Math.max(4, .012 * s)); ellipse(ctx, x + sd * .11 * s - .03 * s * k, y - .05 * s * k, .025 * s * k, .015 * s * k); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); } }
function mound(ctx, x, base, s, t, o = {}) { drawMound(ctx, x, base, s, t, Object.assign({ ants: true }, o)); }

// A — hook: saying excuse me to a pile of dirt
SHOTS.push({ start: 0, end: 2.7, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.1], [2.7, 1.22]]), r: 0 };
  field(ctx, t, cam);
  mound(ctx, 720, 1300, 1.3, t, { door: 0 });
  const bow = kf(lt, [[.7, 0], [1.0, 1], [2.2, 1], [2.5, .4]]);
  drawStick(ctx, C(KID1, { x: 300, y: 1420, s: 620, lean: bow * .55, arms: { L: [.2 + bow * .3, -.1], R: [.2 + bow * .3, -.1] }, face: { eyes: bow > .5 ? 'happy' : 'normal', mouth: 'smile', look: [1, .3] } }));
  if (bow > .5) { const k = popK(lt, 1.0, .3); scaled(ctx, 560, 600, k, () => { drawBubble(ctx, 560, 600, 360, 130, 420, 760, 1, false); text(ctx, 'excuse me', 560, 604, 52, '#4a2614', null, 0, 'Poppins', 700); }); }
  qmark(ctx, 880, 820, 120 * popK(lt, 1.9, .25), 1, .2);
} });
// B1 — kids learn it all over the Philippines
SHOTS.push({ start: 2.7, end: 5.3, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0] + lt * 20, y: 860 + hh[1], z: kf(lt, [[0, 1.05], [2.6, 1.12]]), r: 0 };
  field(ctx, t, cam, { seed: 7 });
  drawPalm(ctx, 80, 1260, 600, t, 0, .1); drawNipaHut(ctx, 900, 1250, .8, 0, 0);
  drawPath(ctx, 1240, 560, 540);
  mound(ctx, 760, 1330, .8, t);
  const x = kf(lt, [[0, 160], [2.6, 420]]);
  drawStick(ctx, C(KID1, { x, y: 1420, s: 480, legs: walkLegs(t, 9, .45), arms: walkArms(t, 9, .4), face: { eyes: 'normal', mouth: 'smile', look: [1, 0] } }));
  drawStick(ctx, C(KID2, { x: x - 150, y: 1440, s: 440, legs: walkLegs(t + .3, 9, .45), arms: walkArms(t + .3, 9, .4), face: { eyes: 'normal', mouth: 'smile', look: [1, 0] } }));
} });
// B2 — they whisper tabi tabi po
SHOTS.push({ start: 5.3, end: 8.05, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 880 + hh[1], z: kf(lt, [[0, 1.25], [2.7, 1.32]]), r: 0 };
  field(ctx, t, cam, { seed: 7 });
  mound(ctx, 800, 1330, 1.0, t);
  drawStick(ctx, C(KID1, { x: 400, y: 1460, s: 640, lean: .12, arms: { L: [.3, -.1], R: { ik: [.22, -.76], bend: -1 } }, face: { eyes: 'half', mouth: 'o', look: [1, .4] }, legs: { L: [.4, -.6], R: [-.1, -.2] } }));
  const k = popK(lt, .15, .3);
  scaled(ctx, 620, 560, k, () => { drawBubble(ctx, 620, 560, 460, 150, 540, 740, 1, false); ctx.save(); ctx.globalAlpha = .85; text(ctx, 'tabi tabi po', 620, 564, 56, '#4a2614', null, 0, 'Lora', 700); ctx.restore(); });
  for (let i = 0; i < 3; i++) { const kk = (t * 1.2 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - kk; text(ctx, '~', 600 + kk * 160, 760 - kk * 40 + i * 20, 50, '#ffffff', INK, 6); ctx.restore(); }
} });
// C — it means please step aside, and it isn't for the ants
SHOTS.push({ start: 8.05, end: 11.1, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 880], [1.8, 880], [2.2, 1050]]) + hh[1], z: kf(lt, [[0, 1.15], [1.8, 1.15], [2.2, 1.8, easeOut], [3, 1.9]]), r: 0 };
  field(ctx, t, cam, { seed: 9 });
  mound(ctx, 540, 1330, 1.4, t, { ants: lt < 1.8 });
  // card: please step aside
  const k = popK(lt, .3, .3) * (1 - clamp((lt - 1.75) * 5));
  scaled(ctx, 540, 520, k, () => { rrect(ctx, 220, 430, 640, 200, 30); fillStroke(ctx, '#fffaf0', 7); text(ctx, 'please', 540, 490, 64, '#4a2614', null, 0, 'Poppins', 700); text(ctx, 'step aside', 540, 570, 64, '#4a2614', null, 0, 'Poppins', 700); path(ctx, [[760, 470], [820, 530], [760, 590]]); fillStroke(ctx, '#ffe14d', 6); });
  // close on two ants pointing at themselves
  if (lt > 1.9) for (const [ax, sd] of [[470, 1], [610, -1]]) { const ay = 1080; ctx.save(); ctx.translate(ax, ay); ctx.scale(sd, 1); for (let j = 0; j < 3; j++) { circle(ctx, j * 26 - 26, 0, 16); ctx.fillStyle = INK; ctx.fill(); } line(ctx, -26, -14, -40, -50, 4); line(ctx, -26, -14, -14, -52, 4); circle(ctx, -32, -6, 6); ctx.fillStyle = '#fff'; ctx.fill(); for (let j = 0; j < 3; j++) line(ctx, j * 22 - 20, 10, j * 22 - 30, 34, 4); line(ctx, 0, 0, -30, 10 + Math.sin(t * 8) * 4, 4); ctx.restore(); qmark(ctx, ax, ay - 90, 70 * popK(lt, 2.2, .2), 1, sd * .2); }
} });
// D1 — the nuno sa punso: a tiny old man with a long beard
SHOTS.push({ start: 11.1, end: 15.4, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 570 + hh[0], y: kf(lt, [[0, 1080], [3.9, 1190]]) + hh[1], z: kf(lt, [[0, 1.45], [2.2, 1.65], [3.9, 2.1]]), r: 0 };
  field(ctx, t, cam, { seed: 9 });
  const door = kf(lt, [[.4, 0], [.8, 1, backOut]]);
  mound(ctx, 540, 1330, 1.5, t, { door, ants: false });
  const out = kf(lt, [[.9, 0], [1.6, 1, easeOut]]);
  if (door > .2) { ctx.save(); if (out < 1) { ctx.beginPath(); ctx.rect(-500, -500, 2200, 2400); ctx.clip(); } nunoFig(ctx, lerp(540, 600, out), 1330, 160, t, { alpha: clamp(out * 3), face: { eyes: lt > 2.4 ? 'normal' : 'half', mouth: 'flat', browAng: .1, look: [-.4, 0] } }); ctx.restore(); }
  // a ruler shows how tiny he is
  if (lt > 2.3) { const k = popK(lt, 2.3, .3); scaled(ctx, 720, 1250, k, () => { rrect(ctx, 700, 1150, 40, 180, 4); fillStroke(ctx, '#ffe14d', 4); for (let i = 0; i < 6; i++) line(ctx, 700, 1170 + i * 28, 718, 1170 + i * 28, 3); }); }
  if (lt > 3.9) { const k = popK(lt, 3.95, .25); scaled(ctx, 680, 1120, k, () => { circle(ctx, 600, 1240, 50); ctx.lineWidth = 7; ctx.strokeStyle = '#e0392f'; ctx.stroke(); }); }
} });
// D2 — he lives inside the mound (cross-section)
SHOTS.push({ start: 15.4, end: 17.05, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 1100 + hh[1], z: kf(lt, [[0, 1.2], [1.6, 1.28]]), r: 0 };
  field(ctx, t, cam, { seed: 9 });
  ctx.save(); ctx.translate(540, 1350); ctx.scale(3.2, 3.2);
  ctx.beginPath(); ctx.moveTo(-200, 0); ctx.quadraticCurveTo(-150, -40, -90, -150); ctx.quadraticCurveTo(-40, -240, 0, -245); ctx.quadraticCurveTo(40, -240, 90, -150); ctx.quadraticCurveTo(150, -40, 200, 0); ctx.closePath(); fillStroke(ctx, '#b9773e', 3);
  ctx.save(); ctx.clip(); ctx.beginPath(); ctx.moveTo(-160, -5); ctx.quadraticCurveTo(-120, -40, -75, -130); ctx.quadraticCurveTo(-35, -205, 0, -210); ctx.quadraticCurveTo(35, -205, 75, -130); ctx.quadraticCurveTo(120, -40, 160, -5); ctx.closePath(); ctx.fillStyle = '#f2d9a8'; ctx.fill(); ctx.restore();
  // cozy room: bed, lamp, a tiny table
  rrect(ctx, -120, -40, 80, 30, 4); fillStroke(ctx, '#e0392f', 2); rrect(ctx, -120, -55, 26, 20, 4); fillStroke(ctx, '#ffffff', 2);
  glow(ctx, 60, -110, 70, '255,220,140', .5); line(ctx, 60, -110, 60, -6, 2); path(ctx, [[45, -110], [75, -110], [68, -130], [52, -130]]); fillStroke(ctx, '#ffd86a', 2);
  rrect(ctx, 80, -30, 50, 8, 2); fillStroke(ctx, '#8a5a30', 2); line(ctx, 90, -22, 90, -4, 2); line(ctx, 120, -22, 120, -4, 2);
  ctx.restore();
  nunoFig(ctx, 540, 1330, 230, t, { arms: { L: [.3, -.1], R: { ik: [.12, -.68], bend: -1 } }, face: { eyes: 'happy', mouth: 'smile' }, prop: (c, k, h) => { if (k === 'R') { rrect(c, h[0] - .04, h[1] - .06, .08, .07, .01); fillStroke(c, '#ffffff', .01); } } });
  for (let i = 0; i < 3; i++) { const kk = (t * .8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - kk; text(ctx, '~', 580 + Math.sin(t * 3 + i) * 10, 1110 - kk * 60, 40, '#ffffff', INK, 5); ctx.restore(); }
} });
// E — disrespect him, and he curses you back
SHOTS.push({ start: 17.05, end: 20.4, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const zap = 2.4;
  const sk = shake(t * 3, shakeAmt(lt, zap, 14, 4), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 1050 + hh[1] + sk[1], z: kf(lt, [[0, 1.1], [3.3, 1.2]]), r: 0 };
  field(ctx, t, cam, { seed: 11, top: lt > zap ? '#5a5a8a' : undefined });
  mound(ctx, 700, 1330, 1.1, t, { door: 1, ants: false });
  const rude = lt > .2;
  drawStick(ctx, C(KID1, { x: 300, y: 1460, s: 600, arms: rude ? { L: { ik: [-.28, -.78], bend: 1 }, R: { ik: [.28, -.78], bend: 1 } } : POSE.idle.arms, face: lt > zap + .2 ? { eyes: 'wide', mouth: 'o', browUp: 1, look: [1, 0] } : { eyes: 'squint', mouth: 'grin', look: [1, 0] } }));
  const angry = lt > 1.0;
  nunoFig(ctx, 760, 1330, 220, t, { arms: angry && lt > zap - .3 ? { L: [.3, -.1], R: [1.6, -.1] } : { L: [.3, -.1], R: [.5, -.6] }, face: angry ? { eyes: 'normal', mouth: 'frown', browAng: .5, look: [-1, 0] } : { eyes: 'wide', mouth: 'o', look: [-1, 0] } });
  if (angry) puff(ctx, 760, 1080 - (lt - 1) * 60, 30 + (lt - 1) * 20, t, '#ffffff', 3, Math.max(0, 1 - (lt - 1) * .8));
  if (lt > zap) { const k = clamp((lt - zap) / .25); ctx.save(); ctx.globalAlpha = 1 - clamp((lt - zap - .4) * 3); ctx.beginPath(); ctx.moveTo(800, 1290); for (let i = 1; i <= 6; i++) ctx.lineTo(lerp(800, 380, i / 6 * k) + (i % 2 ? 30 : -30), lerp(1290, 1100, i / 6 * k)); ctx.lineWidth = 14; ctx.strokeStyle = '#c8a8ff'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke(); ctx.restore(); impact(ctx, lt, zap + .2, 380, 1220, 120, '#c8a8ff', 4); }
} });
// F — kick his home, and your feet swell up
SHOTS.push({ start: 20.4, end: 22.45, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const kick = .15, swell = 1.4;
  const sk = shake(t * 3, shakeAmt(lt, kick + .15, 12, 5), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 960 + hh[1] + sk[1], z: kf(lt, [[0, 1.1], [1.2, 1.1], [1.5, 1.35, easeOut], [2.1, 1.4]]), r: 0 };
  field(ctx, t, cam, { seed: 13 });
  mound(ctx, 760, 1350, 1.0, t, { door: 1, squash: 1 - shakeAmt(lt, kick + .15, .15, 4), ants: false });
  const kk = kf(lt, [[kick, 0], [kick + .15, 1], [kick + .45, 0]]);
  const sw = kf(lt, [[swell, 0], [swell + .4, 1, elastic]]);
  drawStick(ctx, C(KID1, { x: 420, y: 1440, s: 620, legs: { L: [.1, -.05], R: [.1 + kk * 1.2, -kk * .4] }, arms: sw > .1 ? POSE.handsUp.arms : { L: [.6, -.3], R: [.6, -.3] }, face: sw > .1 ? { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [0, 1] } : { eyes: 'squint', mouth: 'grin' } }));
  swollenFeet(ctx, 420, 1440, 620, lerp(.45, 1.9, sw) * (sw > 0 ? 1 : 0));
  impact(ctx, lt, kick + .15, 640, 1280, 100, '#ffe14d', 3);
} });
// G — pee on it, and something else swells
SHOTS.push({ start: 22.45, end: 24.65, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const swell = 1.55;
  const sk = shake(t * 3, shakeAmt(lt, swell, 14, 4), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 1050 + hh[1] + sk[1], z: kf(lt, [[0, 1.15], [2.2, 1.25]]), r: 0 };
  field(ctx, t, cam, { seed: 13 });
  mound(ctx, 760, 1340, 1.0, t, { door: 1, ants: false });
  const jumped = lt > swell;
  drawStick(ctx, C(KID1, { x: 470, y: 1440 - (jumped ? Math.max(0, Math.sin((lt - swell) * 8)) * 120 * Math.exp(-(lt - swell) * 2) : 0), s: 620, flip: jumped ? 1 : -1, arms: jumped ? { L: { ik: [-.05, -.34], bend: 1 }, R: { ik: [.05, -.34], bend: 1 } } : { L: [.3, -.1], R: [.3, -.1] }, face: jumped ? { eyes: 'wide', mouth: 'teeth', browUp: 1 } : { eyes: 'normal', mouth: 'smile', look: [-1, 0] } }));
  drawBush(ctx, 520, 1460, 1.5, 0, 6);
  if (jumped) { const k = popK(lt, swell, .2); scaled(ctx, 470, 1240, k, () => { ctx.save(); ctx.translate(470, 1240); ctx.rotate(-.08); rrect(ctx, -230, -55, 460, 110, 10); ctx.fillStyle = '#111'; ctx.fill(); text(ctx, 'CENSORED', 0, 4, 64, '#ffffff', null, 0, 'Poppins', 700); ctx.restore(); }); text(ctx, '!!', 700, 700, 130 * popK(lt, swell + .1, .2), '#ffe14d', INK, 14); }
} });
// H — when medicine fails, families call an albularyo
SHOTS.push({ start: 24.65, end: 28.4, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 880 + hh[1], z: kf(lt, [[0, 1.12], [3.7, 1.05]]), r: 0 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#e8d2a0'; ctx.fillRect(-500, -500, 2100, 2900); ctx.fillStyle = 'rgba(120,80,40,.08)'; for (let x = -500; x < 1600; x += 60) ctx.fillRect(x, -500, 30, 2900);
  ctx.fillStyle = '#b08050'; ctx.fillRect(-500, 1260, 2100, 1500);
  // door
  const open = kf(lt, [[2.0, 0], [2.4, 1, backOut]]);
  rrect(ctx, 760, 520, 260, 740, 6); ctx.fillStyle = '#4a7ab8'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save(); ctx.translate(760, 0); ctx.scale(1 - open * .85, 1); rrect(ctx, 0, 520, 260, 740, 6); fillStroke(ctx, '#8a5a34', 7); circle(ctx, 220, 900, 12); fillStroke(ctx, '#e8c04a', 4); ctx.restore();
  if (open > .3) drawStick(ctx, C(ALB, { x: 890, y: 1300, s: 560, alpha: clamp(open), arms: { L: [.3, -.1], R: [2.4, .3] }, face: { eyes: 'happy', mouth: 'smile' }, prop: (c, k, h) => { if (k === 'L') { c.save(); c.translate(h[0], h[1]); rrect(c, -.06, 0, .12, .1, .02); fillStroke(c, '#c9a070', .01); c.restore(); } } }));
  // kid in bed with a swollen foot
  rrect(ctx, 60, 1080, 560, 170, 16); fillStroke(ctx, '#ffffff', 7); rrect(ctx, 40, 1240, 600, 40, 8); fillStroke(ctx, '#8a5a34', 6);
  ctx.save(); ctx.translate(130, 1110); ctx.rotate(Math.PI / 2 - .1); drawStick(ctx, C(KID1, { x: 0, y: 0, s: 400, shadow: false, face: { eyes: 'half', mouth: 'frown' } })); ctx.restore();
  ellipse(ctx, 120, 1080, 90, 60); fillStroke(ctx, '#f4a6a6', 6);
  // medicine bottles that didn't work
  rrect(ctx, 100, 800, 320, 22, 4); fillStroke(ctx, '#8a5a34', 5);
  for (let i = 0; i < 3; i++) { rrect(ctx, 130 + i * 90, 700 - (i % 2) * 10, 60, 100, 10); fillStroke(ctx, '#e8f4ff', 5); rrect(ctx, 140 + i * 90, 690 - (i % 2) * 10, 40, 20, 4); fillStroke(ctx, '#e0392f', 4); }
  crossOut(ctx, 260, 745, 110, popK(lt, .6, .25));
} });
function crossOut(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); line(ctx, -r, -r, r, r, r * .2, '#d42a2a'); line(ctx, r, -r, -r, r, r * .2, '#d42a2a'); ctx.restore(); }
// I — candle wax into water, read the shape
SHOTS.push({ start: 28.4, end: 32.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.15], [3.7, 1.35]]), r: 0 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#4a3a3a'; ctx.fillRect(-500, -500, 2100, 2900); glow(ctx, 540, 800, 700, '255,190,100', .4);
  ctx.fillStyle = '#7a5032'; ctx.fillRect(-500, 1150, 2100, 1500); line(ctx, -500, 1150, 1600, 1150, 7);
  const wax = kf(lt, [[1.3, 0], [2.8, 1]]);
  drawBasin(ctx, 540, 1140, 1.4, t, { wax });
  // the candle tilts over the basin
  ctx.save(); ctx.translate(560, 820); ctx.rotate(-.6); drawCandle(ctx, 0, 0, 1.3, t); ctx.restore();
  for (let i = 0; i < 3; i++) { const k = (t * 1.4 + i / 3) % 1; if (lt > .9 && lt < 3.0) { ellipse(ctx, 520, lerp(800, 1130, k), 10, 14); ctx.fillStyle = '#fff4c8'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); } }
  // the healer's hands and a reading
  drawStick(ctx, C(ALB, { x: 250, y: 1500, s: 640, armLen: 1.4, arms: { L: [.3, -.1], R: { ik: [.5, -.62], bend: -1 } }, face: { eyes: lt > 2.8 ? 'wide' : 'half', mouth: lt > 2.8 ? 'o' : 'flat', look: [1, .5], browUp: lt > 2.8 ? 1 : 0 } }));
  if (lt > 2.85) { const k = popK(lt, 2.85, .3); scaled(ctx, 800, 520, k, () => { drawBubble(ctx, 800, 520, 300, 260, 660, 760, 1, true); nunoFig(ctx, 800, 620, 190, t, { face: { eyes: 'normal', mouth: 'frown', browAng: .4 } }); }); }
} });
// J — go back to the mound and apologize
SHOTS.push({ start: 32.2, end: 35.25, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 880 + hh[1], z: kf(lt, [[0, 1.05], [3, 1.14]]), r: 0 };
  field(ctx, t, cam, { seed: 17, sun: [880, 240, 70] });
  mound(ctx, 820, 1320, 1.0, t, { door: 0, ants: false });
  const bow = kf(lt, [[1.8, 0], [2.2, 1]]);
  drawStick(ctx, C(MOM, { x: 250, y: 1440, s: 600, lean: bow * .5, arms: POSE.idle.arms, face: { eyes: bow > .5 ? 'happy' : 'normal', mouth: 'smile', look: [1, 0] } }));
  drawStick(ctx, C(KID1, { x: 500, y: 1440, s: 470, lean: bow * .55, arms: POSE.idle.arms, face: { eyes: bow > .5 ? 'happy' : 'normal', mouth: bow > .5 ? 'o' : 'frown', look: [1, 0] } }));
  swollenFeet(ctx, 500, 1440, 470, 1.5);
  if (bow > .5) { const k = popK(lt, 2.05, .3); scaled(ctx, 560, 640, k, () => { drawBubble(ctx, 560, 640, 360, 130, 470, 840, 1, false); text(ctx, 'sorry po', 560, 644, 56, '#4a2614', null, 0, 'Poppins', 700); }); }
} });
// K — usually with a gift of food
SHOTS.push({ start: 35.25, end: 37.5, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 600 + hh[0], y: 1000 + hh[1], z: kf(lt, [[0, 1.35], [2.2, 1.45]]), r: 0 };
  field(ctx, t, cam, { seed: 17, sun: [880, 240, 70] });
  const door = kf(lt, [[.9, 0], [1.2, 1, backOut]]);
  mound(ctx, 760, 1320, 1.1, t, { door, ants: false });
  const place_ = kf(lt, [[0, 0], [.6, 1, easeOut]]);
  drawFoodPlate(ctx, lerp(420, 560, place_), lerp(1180, 1310, place_), .9);
  if (door > .3) nunoFig(ctx, 810, 1320, 190, t, { arms: { L: [.9, -2.1], R: [2.5, .3] }, face: { eyes: 'happy', mouth: 'grin' } });
  // the kid's foot shrinks back, with a sparkle
  const heal = kf(lt, [[1.3, 1], [1.7, 0]]);
  drawStick(ctx, C(KID1, { x: 340, y: 1420, s: 520, arms: heal < .5 ? POSE.handsUp.arms : POSE.idle.arms, face: { eyes: heal < .5 ? 'happy' : 'normal', mouth: 'grin' } }));
  swollenFeet(ctx, 340, 1420, 520, heal * 1.5);
  if (lt > 1.5 && lt < 2.2) for (let i = 0; i < 4; i++) sparkle(ctx, 340 + Math.cos(i * 1.6) * 120, 1380 + Math.sin(i * 1.6) * 40, 36, 1 - (lt - 1.5) * 1.4);
} });
