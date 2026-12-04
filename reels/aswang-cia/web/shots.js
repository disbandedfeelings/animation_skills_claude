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
// ---------- the aswang the CIA used ----------
const AGENT = { cols: ['#2b2f3a', '#2b2f3a'], hat: 'fedora', hatCol: '#2b2230', press: false, glasses: true, belt: false, vest: '#e8e4da' };
const LANSDALE = { cols: ['#b9a36a', '#b9a36a'], hat: 'cap', hatCol: '#8a7a4a' };
const SOLDIER = { cols: ['#5b6b3a', '#5b6b3a'], hat: 'helmet' };
const REBEL = { cols: ['#e6dcc2', '#e6dcc2'], hat: 'salakot', belt: false };
const VIL1 = { cols: PAL.red, hat: 'none', belt: false }, VIL2 = { cols: PAL.blue, hat: 'none', belt: false };
const FOLK = { cols: PAL.purple, hat: 'none', belt: false };
function aswangSil(ctx, x, y, s, t, o = {}) {
  // spiky mane behind a hunched silhouette with glowing eyes
  const col = '#1c1426';
  ctx.save(); ctx.translate(x, y - .74 * s); for (let i = 0; i < 9; i++) { const a = -2.8 + i * .32; ctx.beginPath(); ctx.moveTo(Math.cos(a) * .15 * s, Math.sin(a) * .15 * s); ctx.lineTo(Math.cos(a) * .32 * s, Math.sin(a) * .3 * s + Math.sin(t * 6 + i) * 6); ctx.lineTo(Math.cos(a + .2) * .15 * s, Math.sin(a + .2) * .15 * s); ctx.fillStyle = col; ctx.fill(); } ctx.restore();
  drawStick(ctx, Object.assign({ x, y, s, sil: col, eyesGlow: true, lean: .25, shadow: false, arms: { L: [1.3, .6], R: [1.5, .5] }, legs: { L: [.5, -.9], R: [.3, -.7] }, face: { eyes: 'normal', pupil: .2 } }, o));
  glow(ctx, x + s * .05, y - s * .74, s * .5, '255,60,60', .25);
}
function dogSil(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#1c1426';
  for (const lx of [-60, -30, 40, 70]) line(ctx, lx, -40, lx + Math.sin(t * 10 + lx) * 6, 0, 16, c);
  ellipse(ctx, 0, -60, 90, 42); ctx.fillStyle = c; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-85, -70); ctx.quadraticCurveTo(-140, -120 + Math.sin(t * 9) * 10, -150, -90); ctx.lineWidth = 12; ctx.strokeStyle = c; ctx.stroke();
  ellipse(ctx, 95, -100, 40, 32); ctx.fill(); path(ctx, [[75, -125], [85, -165], [100, -125]]); ctx.fill(); path(ctx, [[105, -125], [120, -160], [125, -118]]); ctx.fill();
  ellipse(ctx, 135, -88, 30, 16); ctx.fill(); circle(ctx, 105, -108, 8); ctx.fillStyle = '#ff5a3a'; ctx.fill();
  ctx.restore();
}
function birdSil(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const c = '#1c1426', f = Math.sin(t * 12);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sd * 90, -60 - f * 50, sd * 190, -20 - f * 70); ctx.quadraticCurveTo(sd * 110, 10, 0, 20); ctx.fillStyle = c; ctx.fill(); }
  ellipse(ctx, 0, 0, 40, 30); ctx.fill(); path(ctx, [[30, -10], [70, 0], [30, 8]]); ctx.fillStyle = '#e8c04a'; ctx.fill(); circle(ctx, 18, -8, 6); ctx.fillStyle = '#ff5a3a'; ctx.fill();
  ctx.restore();
}
function briefcase(ctx, x, y, s, open) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // lid behind when open
  ctx.save(); ctx.translate(0, -160); ctx.scale(1, 1 - open * 1.6); rrect(ctx, -230, -20, 460, 30, 8); fillStroke(ctx, '#5a3a22', 6); ctx.restore();
  rrect(ctx, -230, -160, 460, 160, 14); fillStroke(ctx, '#7a4a28', 7);
  ctx.save(); rrect(ctx, -230, -160, 460, 160, 14); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(60, -170, 300, 200); ctx.restore();
  for (const bx of [-140, 120]) { rrect(ctx, bx, -170, 30, 26, 4); fillStroke(ctx, '#e8c04a', 4); }
  if (open < .3) { ctx.save(); ctx.rotate(-.1); rrect(ctx, -150, -115, 300, 70, 8); ctx.lineWidth = 7; ctx.strokeStyle = '#d42a2a'; ctx.stroke(); text(ctx, 'TOP SECRET', 0, -80, 46, '#d42a2a', null, 0, 'Poppins', 700); ctx.restore(); }
  ctx.restore();
}
function roundSpecs(ctx, x, y, r) { for (const sd of [-1, 1]) { circle(ctx, x + sd * r * 1.05, y, r); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = 'rgba(200,230,255,.25)'; ctx.fill(); } line(ctx, x - r * .1, y, x + r * .1, y, 6); }
function tank(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -300, -90, 600, 110, 55); fillStroke(ctx, '#3a3a40', 8);
  for (let i = 0; i < 6; i++) { circle(ctx, -230 + i * 92, -35, 38); fillStroke(ctx, '#6c7280', 6); ctx.save(); ctx.translate(-230 + i * 92, -35); ctx.rotate(t * 6); line(ctx, -20, 0, 20, 0, 6); ctx.restore(); }
  rrect(ctx, -260, -200, 520, 120, 20); fillStroke(ctx, '#5b6b3a', 8);
  ctx.save(); rrect(ctx, -260, -200, 520, 120, 20); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(60, -210, 300, 140); ctx.restore();
  // the "turret" is an open storybook
  const op = o.open || 0;
  ctx.save(); ctx.translate(0, -200);
  for (const sd of [-1, 1]) { ctx.save(); ctx.scale(sd, 1); ctx.rotate(-.15 * op); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(230, -20); ctx.lineTo(230, -220); ctx.quadraticCurveTo(110, -250, 0, -210); ctx.closePath(); fillStroke(ctx, '#fffbe8', 7); for (let k = 0; k < 5; k++) line(ctx, 40, -170 + k * 30, 190, -180 + k * 30, 6, '#c9c0a8'); ctx.restore(); }
  line(ctx, 0, 0, 0, -210, 7); ctx.restore();
  rrect(ctx, -190, -175, 380, 50, 10); fillStroke(ctx, '#c0392b', 6); text(ctx, 'GHOST STORY', 0, -149, 36, '#fff6e0', null, 0, 'Poppins', 700);
  ctx.restore();
}

// A — hook: the agent opens a TOP SECRET briefcase, a little monster pops out
SHOTS.push({ start: 0, end: 3.75, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 800 + hh[1], z: kf(lt, [[0, 1.12], [3.7, 1.24]]), r: 0 };
  applyCam(ctx, cam, 1);
  const g = ctx.createRadialGradient(540, 700, 80, 540, 700, 1100); g.addColorStop(0, '#4a4f6a'); g.addColorStop(1, '#171a2a'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2100, 2900);
  glow(ctx, 540, 260, 700, '255,230,170', .35);
  line(ctx, 540, -400, 540, 150, 6); ctx.beginPath(); ctx.moveTo(440, 230); ctx.lineTo(640, 230); ctx.lineTo(580, 150); ctx.lineTo(500, 150); ctx.closePath(); fillStroke(ctx, '#3d4256', 6);
  drawDesk(ctx, 540, 1180, 1000, 500);
  const open = kf(lt, [[2.25, 0], [2.5, 1, backOut]]);
  drawStick(ctx, C(AGENT, { x: 300, y: 1420, s: 640, arms: open > .1 ? { L: [.3, -.1], R: [1.7, -.1] } : { L: [.9, -2.1], R: { ik: [.42, -.42] } }, face: open > .1 ? { eyes: 'normal', mouth: 'smirk', browOne: 1 } : { eyes: 'normal', mouth: 'flat', look: [1, .3] } }));
  briefcase(ctx, 640, 1180, 1.0, open);
  if (open > 0) {
    const rise = kf(lt, [[2.35, 0], [2.7, 1, backOut]]);
    ctx.save(); ctx.beginPath(); ctx.rect(300, -500, 700, 1520); ctx.clip();
    aswangSil(ctx, 660, 1020 + (1 - rise) * 260, 420, t, { arms: lt > 3.1 ? { L: [2.4, .4], R: [2.4, .4] } : { L: [1.3, .6], R: [1.5, .5] } });
    ctx.restore();
    impact(ctx, lt, 2.4, 660, 760, 220, '#ff6a4a');
  }
  const sh = shakeAmt(lt, 2.4, 1); if (sh > 0) flashOver(ctx, sh * .25, '255,120,100');
} });
// B1 — the 1950s: army in the jungle
SHOTS.push({ start: 3.75, end: 7.1, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0] + lt * 20, y: 820 + hh[1], z: kf(lt, [[0, 1.08], [3.3, 1.16]]), r: 0 };
  daySky(ctx, t, cam, { sun: [880, 300, 70] });
  applyCam(ctx, cam, .4); drawHills(ctx, 900, t, ['#6dbb63', '#4b9a50']);
  applyCam(ctx, cam, 1); drawGround(ctx, 1150, '#7cc36a');
  drawPalm(ctx, 60, 1180, 620, t, 0, .1); drawPalm(ctx, 1040, 1180, 560, t, 0, -.12);
  for (let i = 0; i < 3; i++) { const x = -150 + lt * 160 + i * 230; drawStick(ctx, C(SOLDIER, { x, y: 1240, s: 460, legs: walkLegs(t + i * .3, 9, .5), arms: { L: walkArms(t + i * .3, 9, .4).L, R: [.2, -1.9] }, face: { eyes: 'normal', mouth: 'flat', browAng: .3, look: [1, 0] },
    prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0], h[1]); c.rotate(-.6); rrect(c, -.01, -.3, .025, .36, .01); fillStroke(c, '#5a3a22', .01); c.restore(); } } })); }
  drawBush(ctx, 200, 1290, 1.3, 0, 3); drawBush(ctx, 900, 1300, 1.2, 0, 4);
  pennant(ctx, 540, 330, popK(lt, .55, .35), '1950s');
} });
// B2 — the rebels hiding in the hills
SHOTS.push({ start: 7.1, end: 9.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 760 + hh[1], z: kf(lt, [[0, 1.0], [2.1, 1.12]]), r: 0 };
  daySky(ctx, t, cam, { sun: [880, 260, 70], top: '#5aa8d8' });
  applyCam(ctx, cam, .5); drawHills(ctx, 820, t, ['#5aa060', '#3f8a4c'], 0, 6);
  applyCam(ctx, cam, 1); drawGround(ctx, 1050, '#3f8a4c');
  drawPalm(ctx, 980, 1000, 520, t, 0, -.1);
  const peek = [[230, 920, .2], [560, 860, .35], [860, 980, .5]];
  peek.forEach(([x, y, d], i) => {
    const up = kf(lt, [[d, 0], [d + .25, 1, backOut], [1.5 + i * .1, 1], [1.75 + i * .1, 0]]);
    ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, y - 30 + 500); ctx.clip();
    drawStick(ctx, C(REBEL, { x, y: y + 230 - up * 150, s: 380, face: { eyes: 'normal', look: [i % 2 ? -1 : 1, 0], mouth: 'flat', browAng: .3 } }));
    ctx.restore();
    drawBush(ctx, x, y + 20, 1.35, 0, 10 + i);
  });
} });
// C1 — American adviser Edward Lansdale
SHOTS.push({ start: 9.2, end: 12.0, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.18], [2.8, 1.08]]), r: 0 };
  applyCam(ctx, cam, 1);
  // tent interior
  ctx.fillStyle = '#c9b47a'; ctx.fillRect(-500, -500, 2100, 2900);
  path(ctx, [[-200, 1100], [540, -200], [1300, 1100]]); ctx.fillStyle = '#d8c48a'; ctx.fill(); line(ctx, 540, -200, 540, 1100, 10, '#8a6a3a');
  ctx.fillStyle = '#8a7a5a'; ctx.fillRect(-500, 1150, 2100, 1500);
  // map board
  rrect(ctx, 520, 300, 480, 380, 10); fillStroke(ctx, '#f2e6c4', 7);
  ctx.save(); rrect(ctx, 520, 300, 480, 380, 10); ctx.clip(); ctx.fillStyle = '#9fd0e6'; ctx.fillRect(520, 300, 480, 380); ctx.beginPath(); ctx.moveTo(640, 320); ctx.quadraticCurveTo(820, 380, 760, 520); ctx.quadraticCurveTo(700, 640, 840, 680); ctx.lineTo(960, 680); ctx.quadraticCurveTo(900, 520, 980, 360); ctx.lineTo(980, 300); ctx.closePath(); fillStroke(ctx, '#7cc36a', 5);
  for (const [px, py] of [[800, 420], [880, 560]]) { path(ctx, [[px - 40, py + 30], [px, py - 30], [px + 40, py + 30]]); fillStroke(ctx, '#5a8a4a', 4); }
  const red = kf(lt, [[1.6, 0], [2.0, 1]]); if (red > 0) { ctx.save(); ctx.globalAlpha = red; circle(ctx, 840, 470, 70); ctx.lineWidth = 9; ctx.strokeStyle = '#d42a2a'; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  drawStick(ctx, C(LANSDALE, { x: 330, y: 1400, s: 660, armLen: 1.4, arms: lt > 1.2 ? { L: [.3, -.1], R: { ik: [.72, -.98], bend: -1 } } : POSE.hips.arms, face: lt > 1.2 ? { eyes: 'normal', mouth: 'smirk', look: [1, -.3], browAng: .25 } : { eyes: 'normal', mouth: 'smile', look: [0, 0] } }));
  const k = popK(lt, 1.25, .3); scaled(ctx, 330, 330, k, () => { rrect(ctx, 130, 290, 400, 80, 12); fillStroke(ctx, '#fffbe8', 6); text(ctx, 'E. LANSDALE', 330, 331, 44, '#4a2614', null, 0, 'Poppins', 700); });
} });
// C2 — the village fears the aswang, a shapeshifter
SHOTS.push({ start: 12.0, end: 15.85, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.05], [3.8, 1.18]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [250, 280, 80] });
  applyCam(ctx, cam, .45); drawHills(ctx, 860, t, ['#2e4a50', '#223a40'], .4, 2);
  applyCam(ctx, cam, 1); drawGround(ctx, 1150, '#3f6a4a', .3);
  drawNipaHut(ctx, 620, 1160, 1.35, .3, .8);
  glow(ctx, 620, 830, 260, '255,200,110', .3);
  // the aswang on the roof, shifting shapes
  const ax = 760, ay = 520;
  const form = lt < 2.6 ? 0 : lt < 3.0 ? 1 : lt < 3.4 ? 2 : 0;
  const show = kf(lt, [[1.0, 0], [1.35, 1]]);
  if (show > 0) { ctx.save(); ctx.globalAlpha = show;
    if (form === 0) aswangSil(ctx, ax, ay + 100, 340, t);
    else if (form === 1) dogSil(ctx, ax, ay + 100, 1.2, t);
    else birdSil(ctx, ax, ay - 40 + Math.sin(t * 5) * 20, 1.3, t);
    ctx.restore(); }
  for (const ts of [2.6, 3.0, 3.4]) if (lt > ts && lt < ts + .3) puff(ctx, ax, ay, 120, t, '#5a4a6a', 3, 1 - (lt - ts) / .3);
  // villagers huddle
  const scared = lt > .7;
  drawStick(ctx, C(VIL1, { x: 170, y: 1330, s: 450, arms: scared ? POSE.handsUp.arms : POSE.idle.arms, face: scared ? { eyes: 'wide', mouth: 'teeth', look: [1, -.6], browUp: 1 } : { eyes: 'normal', mouth: 'smile' }, squash: scared ? .96 + Math.sin(t * 30) * .01 : 1 }));
  drawStick(ctx, C(VIL2, { x: 330, y: 1350, s: 400, arms: scared ? { L: [1.4, -1.6], R: [1.4, -1.6] } : POSE.idle.arms, face: scared ? { eyes: 'wide', mouth: 'o', look: [1, -.6], browUp: 1 } : { eyes: 'normal', mouth: 'smile' } }));
  if (scared) { sweat(ctx, 300, 890, 26, clamp((lt - .8) * 4)); sweat(ctx, 450, 950, 22, clamp((lt - 1) * 4)); }
} });
// D — rumors float up to the rebels' hill
SHOTS.push({ start: 15.85, end: 19.6, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 900], [3.7, 760]]) + hh[1], z: kf(lt, [[0, 1.12], [3.7, 1.0]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [900, 200, 70] });
  applyCam(ctx, cam, 1);
  // big hill with the rebel camp on top
  ctx.beginPath(); ctx.moveTo(-500, 1500); ctx.quadraticCurveTo(300, 1250, 650, 700); ctx.quadraticCurveTo(820, 520, 1000, 560); ctx.lineTo(1700, 600); ctx.lineTo(1700, 2400); ctx.lineTo(-500, 2400); ctx.closePath(); fillStroke(ctx, '#2f5a40', 7);
  drawPalm(ctx, 1000, 600, 380, t, .4, -.1);
  // campfire + rebels
  glow(ctx, 820, 560, 260, '255,170,80', .5);
  const fl = Math.sin(t * 20) * 6; path(ctx, [[790, 580], [820, 510 + fl], [850, 580]]); fillStroke(ctx, '#ffb347', 5); line(ctx, 780, 590, 860, 580, 10, '#6a4a2a');
  const heard = lt > 3.0;
  drawStick(ctx, C(REBEL, { x: 700, y: 640, s: 260, face: heard ? { eyes: 'wide', mouth: 'teeth', look: [-1, .3], browUp: 1 } : { eyes: 'normal', mouth: 'smile', look: [1, 0] } }));
  drawStick(ctx, C(REBEL, { x: 930, y: 610, s: 250, flip: -1, face: heard ? { eyes: 'wide', mouth: 'o', look: [1, .3], browUp: 1 } : { eyes: 'normal', mouth: 'smile', look: [1, 0] } }));
  if (heard) { sweat(ctx, 760, 420, 18, clamp((lt - 3.1) * 4)); sweat(ctx, 990, 400, 18, clamp((lt - 3.2) * 4)); }
  // the soldier whispering at the bottom
  const wh = lt > .6;
  drawStick(ctx, C(SOLDIER, { x: 230, y: 1500, s: 560, arms: wh ? { L: [.3, -.1], R: { ik: [.22, -.76], bend: -1 } } : POSE.idle.arms, face: { eyes: wh ? 'half' : 'normal', mouth: 'smirk', look: [1, -.4], browOne: 1 } }));
  // rumor bubbles float uphill
  for (let i = 0; i < 4; i++) {
    const k = clamp((lt - .8 - i * .45) / 1.6); if (k <= 0 || k >= 1) continue;
    const bx = lerp(380, 780, easeOut(k)) + Math.sin(t * 3 + i) * 20, by = lerp(1050, 480, easeOut(k));
    ctx.save(); ctx.globalAlpha = 1 - clamp((k - .85) / .15);
    drawBubble(ctx, bx, by, 150, 120, bx - 50, by + 90, 1, false);
    ctx.save(); ctx.beginPath(); ctx.rect(bx - 70, by - 55, 140, 110); ctx.clip(); aswangSil(ctx, bx, by + 50, 110, t); ctx.restore();
    ctx.restore();
  }
} });
// E1 — the night patrol loses its last man
SHOTS.push({ start: 19.6, end: 23.05, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const grab = 2.3;
  const cam = { x: 540 + hh[0] + lt * 15, y: 820 + hh[1], z: kf(lt, [[0, 1.05], [grab, 1.1], [grab + .2, 1.2, easeOut], [3.4, 1.22]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [880, 250, 70] });
  applyCam(ctx, cam, .45); drawHills(ctx, 900, t, ['#2a4448', '#1f363a'], .45, 8);
  applyCam(ctx, cam, 1); drawGround(ctx, 1170, '#35583f', .35);
  const walkers = [[640, 0], [430, 1], [220, 2]];
  walkers.forEach(([x0, i]) => {
    const x = x0 + lt * 90;
    if (i === 2 && lt > grab) return;
    const scared = lt > grab + .35 && i < 2;
    drawStick(ctx, C(REBEL, { x, y: 1260, s: 420, legs: scared ? POSE.idle.legs : walkLegs(t + i * .4, 7, .4), arms: scared ? POSE.handsUp.arms : walkArms(t + i * .4, 7, .4), face: scared ? { eyes: 'wide', mouth: 'teeth', look: [-1, 0], browUp: 1 } : { eyes: 'normal', mouth: 'flat', look: [1, 0] } }));
  });
  drawBush(ctx, 130, 1290, 1.6, .35, 21);
  if (lt > grab && lt < grab + .5) { const a = 1 - (lt - grab) / .5; for (let i = 0; i < 6; i++) { const ang = i * 1.1, d = (lt - grab) * 400; ctx.save(); ctx.globalAlpha = a; ctx.translate(200 + Math.cos(ang) * d, 1150 + Math.sin(ang) * d * .5); ctx.rotate(t * 8 + i); ellipse(ctx, 0, 0, 22, 10); fillStroke(ctx, '#3f8a4c', 4); ctx.restore(); } }
  if (lt > grab + .35) { const k = popK(lt, grab + .35, .2); scaled(ctx, 560, 700, k, () => { text(ctx, '!', 520, 700, 140, '#ffe14d', INK, 16); text(ctx, '!', 720, 690, 140, '#ffe14d', INK, 16); }); }
  tintOver(ctx, '#6a7ab8', .25);
} });
// E2 — morning: a hat on the trail, and an evidence photo
SHOTS.push({ start: 23.05, end: 26.1, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.08], [3, 1.18]]), r: 0 };
  daySky(ctx, t, cam, { top: '#f0a868', bot: '#ffe2b0', sun: [180, 640, 70] });
  applyCam(ctx, cam, .45); drawHills(ctx, 900, t, ['#6aa060', '#4e8a50'], .1, 8);
  applyCam(ctx, cam, 1); drawGround(ctx, 1150, '#7cbf6a');
  drawPath(ctx, 1150, 600, 540);
  // the dropped salakot
  ctx.save(); ctx.translate(560, 1360); ctx.rotate(.2); ctx.scale(380, 380); drawSalakot(ctx, 0, .2, .19, .017, '#d9b26a'); ctx.restore();
  const look = lt > .3;
  drawStick(ctx, C(REBEL, { x: 200, y: 1300, s: 440, arms: look ? { L: [1.4, -1.6], R: [1.4, -1.6] } : POSE.idle.arms, face: look ? { eyes: 'wide', mouth: 'o', look: [1, .6], browUp: 1 } : { eyes: 'normal', mouth: 'flat' } }));
  drawStick(ctx, C(REBEL, { x: 900, y: 1290, s: 430, flip: -1, arms: look ? POSE.handsUp.arms : POSE.idle.arms, face: look ? { eyes: 'wide', mouth: 'teeth', look: [1, .6], browUp: 1 } : { eyes: 'normal', mouth: 'flat' } }));
  // evidence photo: two little holes
  const pk = popK(lt, 1.85, .3);
  scaled(ctx, 560, 520, pk, () => { ctx.save(); ctx.translate(560, 520); ctx.rotate(-.06); rrect(ctx, -190, -190, 380, 420, 8); fillStroke(ctx, '#ffffff', 7); rrect(ctx, -160, -160, 320, 300, 4); ctx.fillStyle = '#e8c3a0'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
    for (const dx of [-30, 30]) { circle(ctx, dx, -10, 12); ctx.fillStyle = '#4a1a20'; ctx.fill(); }
    const rr = kf(lt, [[2.3, 0], [2.6, 1]]); if (rr > 0) { ctx.beginPath(); ctx.arc(0, -10, 85, -1.5, -1.5 + rr * TAU); ctx.lineWidth = 9; ctx.strokeStyle = '#d42a2a'; ctx.stroke(); }
    text(ctx, '2 HOLES', 0, 190, 42, '#4a2614', null, 0, 'Poppins', 700); ctx.restore(); });
} });
// F1 — Lansdale's own account
SHOTS.push({ start: 26.1, end: 27.95, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.2], [1.85, 1.1]]), r: -.02 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#7a4527'; ctx.fillRect(-500, -500, 2100, 2900); for (let y = -500; y < 2400; y += 190) line(ctx, -500, y, 1600, y + 20, 6, '#5e321b');
  ctx.save(); ctx.translate(540, 860); ctx.rotate(-.05);
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-300, -390, 640, 820);
  rrect(ctx, -320, -410, 640, 820, 14); fillStroke(ctx, '#2a4a7a', 8);
  rrect(ctx, -280, -370, 560, 740, 8); ctx.lineWidth = 5; ctx.strokeStyle = '#e8c04a'; ctx.stroke();
  text(ctx, 'IN THE MIDST', 0, -240, 64, '#f6efe0', null, 0, 'Lora', 700); text(ctx, 'OF WARS', 0, -160, 64, '#f6efe0', null, 0, 'Lora', 700);
  line(ctx, -150, -100, 150, -100, 5, '#e8c04a');
  text(ctx, 'EDWARD G.', 0, 210, 44, '#e8c04a', null, 0, 'Poppins', 700); text(ctx, 'LANSDALE', 0, 270, 54, '#e8c04a', null, 0, 'Poppins', 700);
  text(ctx, '1972', 0, 340, 34, '#f6efe0', null, 0, 'Poppins', 700);
  ctx.restore();
  impact(ctx, lt, .2, 860, 400, 90, '#ffe14d', 3);
} });
// F2 — the rebels flee the hill
SHOTS.push({ start: 27.95, end: 29.9, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: 1.08, r: 0 };
  daySky(ctx, t, cam, { sun: [880, 240, 70] });
  applyCam(ctx, cam, 1);
  ctx.beginPath(); ctx.moveTo(-500, 1600); ctx.quadraticCurveTo(200, 1300, 500, 900); ctx.quadraticCurveTo(700, 650, 1100, 600); ctx.lineTo(1700, 600); ctx.lineTo(1700, 2400); ctx.lineTo(-500, 2400); ctx.closePath(); fillStroke(ctx, '#6dbb63', 7);
  drawPalm(ctx, 1000, 620, 360, t, 0, -.1);
  for (let i = 0; i < 4; i++) {
    const k = clamp(lt / 1.9 + i * .12) , x = lerp(950, -150, k), y = lerp(640, 1500, k * k * .7 + k * .3) ;
    drawStick(ctx, C(REBEL, { x, y, s: 360, lean: -.3, legs: walkLegs(t + i, 24, .8), arms: POSE.handsUp.arms, face: { eyes: 'wide', mouth: 'teeth', look: [-1, 0], browUp: 1 }, flip: -1 }));
    puff(ctx, x + 120, y, 50, t, '#e9dcc0', 30 + i, .6);
  }
  speedLines(ctx, .4, t, 9);
} });
// G1 — some folklorists doubt it
SHOTS.push({ start: 29.9, end: 32.3, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 800 + hh[1], z: kf(lt, [[0, 1.15], [2.4, 1.22]]), r: 0 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#e9d8b0'; ctx.fillRect(-500, -500, 2100, 2900);
  for (let i = 0; i < 4; i++) { rrect(ctx, -100, 150 + i * 190, 1300, 26, 4); fillStroke(ctx, '#8a5a34', 5); for (let k = 0; k < 22; k++) { const bw = 36 + (k % 3) * 8; rrect(ctx, -80 + k * 60, 150 + i * 190 - 140 + (k % 4) * 6, bw, 140 - (k % 4) * 6, 4); fillStroke(ctx, ['#c0392b', '#2f63c9', '#3fa35b', '#e8b84a', '#7a4bc4'][(k + i) % 5], 4); } }
  ctx.fillStyle = '#c9b48a'; ctx.fillRect(-500, 1200, 2100, 1500);
  const shake_ = lt > 1.2 && lt < 2.1 ? Math.sin(t * 22) * .18 : 0;
  drawStick(ctx, C(FOLK, { x: 540, y: 1450, s: 700, headTilt: shake_, arms: lt > 1.2 ? { L: [.3, -.1], R: [2.4, .3] } : POSE.hips.arms, face: { eyes: 'normal', mouth: lt > 1.2 ? 'frown' : 'flat', browAng: -.25, look: [0, 0] },
    prop: (c, k, h) => { if (k === 'R' && lt > 1.2) { c.save(); c.translate(h[0], h[1] - .05); c.rotate(Math.sin(t * 14) * .3); line(c, 0, 0, 0, -.12, .02); c.restore(); } } }));
  ctx.save(); ctx.translate(540, 1450 - .765 * 700); ctx.rotate(shake_); roundSpecs(ctx, 0, -2, 40); ctx.restore();
  qmark(ctx, 880, 520, 150 * popK(lt, 1.3, .25), 1, .2);
} });
// G2 — aswang tales weren't about blood-drinking
SHOTS.push({ start: 32.3, end: 35.55, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.12], [3.2, 1.04]]), r: 0 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#f2e3bf'; ctx.fillRect(-500, -500, 2100, 2900);
  ctx.strokeStyle = 'rgba(120,90,50,.15)'; ctx.lineWidth = 3; for (let y = 0; y < 2000; y += 60) { ctx.beginPath(); ctx.moveTo(-500, y); ctx.lineTo(1600, y); ctx.stroke(); }
  text(ctx, 'ASWANG TALES', 540, 300, 80, '#4a2614', null, 0, 'Lora', 700); line(ctx, 260, 360, 820, 360, 6, '#4a2614');
  // three panels: dog, bird, the vampire version
  const cards = [[260, 'dog'], [540, 'bird'], [820, 'fang']];
  cards.forEach(([x, kind], i) => {
    const k = popK(lt, .15 + i * .3, .3);
    scaled(ctx, x, 700, k, () => {
      rrect(ctx, x - 130, 540, 260, 320, 18); fillStroke(ctx, kind === 'fang' ? '#ffe0e0' : '#e8f4ea', 7);
      if (kind === 'dog') dogSil(ctx, x - 30, 800, .9, t);
      else if (kind === 'bird') birdSil(ctx, x, 690, .9, t);
      else { circle(ctx, x, 690, 90); fillStroke(ctx, '#f6f2ea', 7); for (const sd of [-1, 1]) { path(ctx, [[x + sd * 30 - 12, 730], [x + sd * 30, 775], [x + sd * 30 + 12, 730]]); fillStroke(ctx, '#ffffff', 5); circle(ctx, x + sd * 32, 670, 12); ctx.fillStyle = INK; ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(x - 40, 730); ctx.quadraticCurveTo(x, 745, x + 40, 730); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 70, 780); ctx.quadraticCurveTo(x + 95, 820, x + 70, 835); ctx.quadraticCurveTo(x + 45, 820, x + 70, 780); fillStroke(ctx, '#d42a2a', 5); }
      const ck = kind === 'fang' ? kf(lt, [[2.55, 0], [2.8, 1, backOut]]) : kf(lt, [[.9 + i * .3, 0], [1.1 + i * .3, 1, backOut]]);
      if (ck > 0) { ctx.save(); ctx.translate(x, 940); ctx.scale(ck, ck);
        if (kind === 'fang') { line(ctx, -60, -60, 60, 60, 22, '#d42a2a'); line(ctx, 60, -60, -60, 60, 22, '#d42a2a'); }
        else { ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-10, 30); ctx.lineTo(45, -40); ctx.lineWidth = 18; ctx.strokeStyle = '#2f9a4a'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
        ctx.restore(); }
    });
  });
  if (lt > 2.55) { const sh = shakeAmt(lt, 2.55, 1, 4); flashOver(ctx, sh * .2, '255,120,120'); }
} });
// H — a superpower fought a war with a ghost story
SHOTS.push({ start: 35.55, end: 39.5, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.2], [1.2, 1.06], [3.9, 1.12]]), r: 0 };
  daySky(ctx, t, cam, { sun: [880, 260, 70], top: '#f0a868', bot: '#ffe2b0' });
  applyCam(ctx, cam, .45); drawHills(ctx, 900, t, ['#6aa060', '#4e8a50'], .05, 12);
  applyCam(ctx, cam, 1); drawGround(ctx, 1110, '#7cbf6a');
  const tx = kf(lt, [[0, -350], [1.4, 470, easeOut]]);
  const op = kf(lt, [[1.6, 0], [2.0, 1, backOut]]);
  tank(ctx, tx, 1200, .95, t, { open: op });
  if (op > 0) { const rise = kf(lt, [[1.75, 0], [2.15, 1, backOut]]);     ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, 1510); ctx.clip(); aswangSil(ctx, tx, 1010 - rise * 240 + 100, 380, t, { arms: { L: [2.4, .4], R: [2.4, .4] } }); ctx.restore(); }
  // the agent pops out of a side hatch and winks
  const ag = kf(lt, [[2.6, 0], [2.9, 1, backOut]]);
  if (ag > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, 1590); ctx.clip(); drawStick(ctx, C(AGENT, { x: tx + 330, y: 1310 - ag * 230, s: 380, flip: -1, arms: { L: [.3, -.1], R: [2.6, .2] }, face: { eyes: 'normal', mouth: 'grin', browOne: 1 } })); ctx.restore(); }
  // rebels flee off the right edge
  for (let i = 0; i < 2; i++) { const x = kf(lt, [[1.9 + i * .2, 820 + i * 120], [3.2, 1400 + i * 120]]); drawStick(ctx, C(REBEL, { x, y: 1200, s: 360, lean: .25, legs: walkLegs(t + i, 24, .8), arms: POSE.handsUp.arms, face: { eyes: 'wide', mouth: 'teeth', look: [-1, 0], browUp: 1 } })); }
} });
