// ---------- characters ----------
const REPORTER = { cols: PAL.navy, hat: 'fedora', hatCol: '#6b5a48', belt: false };
const CUB2 = { cols: PAL.green, hat: 'fedora', hatCol: '#8a6a4a', belt: false };
const CUB3 = { cols: PAL.purple, hat: 'fedora', hatCol: '#4a4a5a', belt: false };
const EDITOR = { cols: PAL.yellow, hat: 'visor' };
const CLERK = { cols: PAL.blue, hat: 'visor', belt: false };
const PUBLISHER = { cols: ['#7a3b2e', '#7a3b2e'], hat: 'none', vest: '#3a2a3a' };
const KID1 = { cols: PAL.red, hat: 'none', belt: false };
const KID2 = { cols: PAL.green, hat: 'none', belt: false };
const LOLA = { cols: PAL.purple, hat: 'none', belt: false };
const C = (base, extra) => Object.assign({}, base, extra);
const walkLegs = (t, sp = 9, amp = .55) => ({ L: [Math.sin(t * sp) * amp + .05, -Math.max(0, Math.sin(t * sp + 1)) * .7], R: [-Math.sin(t * sp) * amp + .05, -Math.max(0, -Math.sin(t * sp + 1)) * .7] });
const walkArms = (t, sp = 9, amp = .6) => ({ L: [.3 - Math.sin(t * sp) * amp, -.3], R: [.3 + Math.sin(t * sp) * amp, -.3] });
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const popK = (lt, t0, d = .3) => backOut(clamp((lt - t0) / d));
function scaled(ctx, x, y, k, fn) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); fn(); ctx.restore(); }
function flashOver(ctx, a, col = '255,250,235') { if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function tintOver(ctx, col, a, op = 'multiply') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = op; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function speedLines(ctx, a, t, seed = 1) { if (a <= 0) return; const R = rng(seed); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; for (let i = 0; i < 14; i++) { const y = 200 + R() * 1500, x = ((R() * 1600 - t * 2600) % 1600 + 1600) % 1600 - 260; line(ctx, x, y, x + 160 + R() * 200, y, 5, 'rgba(255,255,255,.55)'); } ctx.restore(); }
// night street backdrop used by several shots
function nightStreet(ctx, t, cam, o = {}) {
  applyCam(ctx, cam, .08); drawNightSky(ctx, t);
  applyCam(ctx, cam, .12); drawMoon(ctx, o.moon ? o.moon[0] : 830, o.moon ? o.moon[1] : 300, o.moon ? o.moon[2] : 95, t);
  applyCam(ctx, cam, .18); drawCloud(ctx, 200 + t * 8, 520, 90, 2, .25); drawCloud(ctx, 900 + t * 5, 640, 70, 4, .2);
  if (o.farTree) { applyCam(ctx, cam, .45); drawBalete(ctx, o.farTree[0], o.top - 10, o.farTree[1], t, { tint: .65 }); }
  applyCam(ctx, cam, 1); drawStreet(ctx, o.top, t, { tint: o.tint == null ? .35 : o.tint, speed: o.speed || 0 });
}
// flashlight held under the chin
const torchProp = (c, k, h, a, side) => { if (k !== 'R') return; c.save(); c.translate(h[0], h[1]); rrect(c, -.022, -.02, .044, .1, .01); fillStroke(c, '#d8dde6', .012); rrect(c, -.028, -.035, .056, .03, .008); fillStroke(c, '#fff6c4', .01); c.restore(); };
function upLight(ctx, x, y, r, a = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y + r * .3, r * .05, x, y, r); g.addColorStop(0, `rgba(255,220,140,${.55 * a})`); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }

const SHOTS = [];
// A — hook: a reporter types, the ghost pops out of the page
SHOTS.push({ start: 0, end: 4.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 560 + hh[0], y: 770 + hh[1] - lt * 10, z: kf(lt, [[0, 1.15], [4, 1.26]]), r: Math.sin(t * .6) * .004 };
  applyCam(ctx, cam, 1);
  drawNewsroom(ctx, t, { wall: '#d9c79c', clock: 2.9 + lt * .05, winX: 820, clockX: 230, clockY: 300, pins: [[140, 560], [330, 610]] });
  tintOver(ctx, '#7b6fae', .38);
  // desk lamp glow
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(560, 900, 30, 560, 900, 700); lg.addColorStop(0, 'rgba(255,200,110,.45)'); lg.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = lg; ctx.fillRect(-200, 200, 1500, 1500); ctx.restore();
  drawDesk(ctx, 560, 1050, 1000, 500);
  const typing = lt < 2.25;
  const lines = Math.floor(clamp(lt / 2.1) * 7);
  const rise = kf(lt, [[2.3, 0], [2.75, 1, backOut]]);
  drawTypewriter(ctx, 650, 1050, .85, t, { typing, paper: kf(lt, [[0, .25], [2.2, .95]]), carriage: typing ? -((lt * 140) % 70) : 0,
    paperDraw: (c, px, py, pw, ph) => {
      for (let i = 0; i < lines; i++) line(c, px + 22, py + 30 + i * 26, px + pw - 30 - (i % 3) * 30, py + 30 + i * 26, 7, '#9aa0ad');
      const d = kf(lt, [[1.6, 0], [2.1, 1]]);
      if (d > 0 && rise < .5) { c.save(); c.globalAlpha = d; drawLady(c, { x: px + pw / 2, y: py + ph + 10, s: 150, glow: 0, face: { eyes: 'normal', mouth: 'flat' } }); c.restore(); }
    } });
  // reporter, cut off by the desk top
  const look = rise > .2;
  const jit = typing ? Math.sin(t * 34) * .02 : 0, jit2 = typing ? Math.sin(t * 29 + 1) * .02 : 0;
  ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, 1555); ctx.clip();
  drawStick(ctx, C(REPORTER, { x: 330, y: 1270, s: 560, armLen: 1.5, lean: look ? -.05 : .04,
    arms: typing ? { L: { ik: [.25, -.47 + jit], bend: 1 }, R: { ik: [.44, -.47 + jit2], bend: 1 } } : (lt < 3.0 ? POSE.handsUp.arms : { L: [.3, -.1], R: [1.0, -2.2] }),
    face: look ? { eyes: lt < 3.0 ? 'wide' : 'normal', look: [.8, -.6], mouth: lt < 3.0 ? 'o' : 'grin', browUp: 1, browOne: lt > 3.0 ? 1 : 0 } : { eyes: 'half', look: [.9, .4], mouth: 'flat', browAng: .2 },
    headTilt: look ? -.08 : .05, shadow: false }));
  ctx.restore();
  if (lt > 3.0) sweat(ctx, 490, 640, 30, clamp((lt - 3.0) * 4));
  // the ghost pops out of the page
  if (rise > 0) {
    const k = kf(lt, [[2.3, 0], [2.7, 1]]);
    const bk = lt - 2.3; if (bk > 0 && bk < .45) { const sc = backOut(clamp(bk / .12)) * (1 - clamp((bk - .25) / .2)); ctx.save(); ctx.translate(650, 660); ctx.scale(sc, sc); burst(ctx, 0, 0, 220, 12, '#fff6c4', 4); ctx.restore(); }
    drawLady(ctx, { x: 650 + Math.sin(t * 1.5) * 10, y: lerp(820, 760, k) + Math.sin(t * 2) * 8, s: 360 * rise, t, face: { eyes: 'normal', look: [-.6, .2], mouth: lt > 3.1 ? 'smile' : 'flat', blink: (lt > 3.3 && lt < 3.4) ? 1 : 0 }, arms: { L: [.25, -.05], R: lt > 3.1 ? [2.5 + Math.sin(t * 9) * .3, .3] : [.25, -.05] } });
  }
} });
// B — wide night street: the sign drops in, Quezon City plate flips down
SHOTS.push({ start: 4.0, end: 6.4, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.08], [2.4, 1.18]]), r: 0 };
  nightStreet(ctx, t, cam, { top: 1170, farTree: [880, .55] });
  applyCam(ctx, cam, 1);
  drawStreetLamp(ctx, 120, 1150, 640, t, 1);
  const drop = kf(lt, [[.25, -900], [.6, 0, backOut]]);
  const swing = lt > .55 ? Math.sin((lt - .55) * 9) * Math.exp(-(lt - .55) * 3) * .12 : 0;
  const sub = kf(lt, [[1.55, 0], [1.8, 1, backOut]]);
  drawStreetSign(ctx, 560, 1160 + drop, 1.45, 'BALETE DR', t, sub, swing);
  if (lt > .55 && lt < 1.1) { const a = 1 - (lt - .55) / .55; puff(ctx, 470, 1150, 70, t, '#d8d2e8', 6, a); puff(ctx, 650, 1150, 70, t, '#d8d2e8', 7, a); }
} });
// C — taxi brakes, the woman in white flags it down
SHOTS.push({ start: 6.4, end: 10.05, tr: 'whip', draw(ctx, lt, t) {
  const stopT = 2.55;
  const tx = kf(lt, [[0, -520], [stopT, 330, easeOut]]);
  const hh = handheld(t, 3);
  const brake = lt > stopT ? Math.max(0, 1 - (lt - stopT) * 3) : 0, bk = shake(t * 3, 14 * brake, 3);
  const cam = { x: 540 + hh[0] + bk[0], y: 800 + hh[1] + bk[1], z: kf(lt, [[0, 1.08], [stopT, 1.12], [3.6, 1.24]]), r: 0 };
  nightStreet(ctx, t, cam, { top: 900, farTree: [180, .5], moon: [260, 260, 80] });
  applyCam(ctx, cam, 1);
  drawStreetLamp(ctx, 690, 890, 620, t, 1);
  // the woman in white on the far kerb
  const la = kf(lt, [[1.35, 0], [1.9, 1]]);
  const wave = lt > 2.2;
  if (la > 0) drawLady(ctx, { x: 880, y: 850, s: 430, t, alpha: la, flip: -1, face: { eyes: 'normal', look: [-.6, 0], mouth: lt > 3.0 ? 'smile' : 'flat' }, arms: { L: [.25, -.05], R: wave ? [2.7 + Math.sin(t * 9) * .25, .25] : [.25, -.05] } });
  const scared = lt > stopT + .25;
  drawTaxi(ctx, tx, 1150, .95, t, { lights: 1, wheel: tx / 60, tilt: brake * .04, bump: lt < stopT ? 2 : .5,
    driver: { face: scared ? { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: -.3, look: [1, -.3] } : { eyes: 'normal', mouth: 'smile', look: [1, 0] } } });
  if (lt > stopT - .2 && lt < stopT + .5) { const a = 1 - (lt - stopT + .2) / .7; puff(ctx, tx - 240, 1130, 60, t, '#cfc8dc', 11, a); puff(ctx, tx + 140, 1135, 50, t, '#cfc8dc', 12, a); }
  if (scared) { const k = popK(lt, stopT + .25, .2); scaled(ctx, tx + 60, 740, k, () => text(ctx, '!', tx + 60, 740, 140, '#ffe14d', INK, 16)); sweat(ctx, tx + 200, 870, 30, clamp((lt - stopT - .4) * 4)); }
} });
// D — two versions, told with flashlights
SHOTS.push({ start: 10.05, end: 14.05, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: kf(lt, [[1.9, 520], [2.4, 560]]) + hh[0], y: 820 + hh[1], z: kf(lt, [[0, 1.18], [4, 1.1]]), r: 0 };
  applyCam(ctx, cam, 1);
  const g = ctx.createRadialGradient(540, 900, 100, 540, 900, 1200); g.addColorStop(0, '#3a2f6a'); g.addColorStop(1, '#120d26'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2100, 2900);
  ctx.fillStyle = '#231b40'; ctx.fillRect(-500, 1180, 2100, 1500);
  // window with moon
  rrect(ctx, 420, 150, 240, 260, 10); fillStroke(ctx, '#1a2150', 6); circle(ctx, 580, 230, 36); ctx.fillStyle = '#fff3c8'; ctx.fill(); line(ctx, 540, 150, 540, 410, 8, INK); line(ctx, 420, 280, 660, 280, 8, INK);
  // teller 1
  const b1 = kf(lt, [[.25, 0], [.55, 1, backOut], [1.95, 1], [2.15, 0]]);
  const t2in = kf(lt, [[1.85, 1300], [2.3, 790, easeOut]]);
  const k1look = lt > 2.0 ? [1, 0] : [.5, -.3];
  drawStick(ctx, C(KID1, { x: 290, y: 1220, s: 520, armLen: 1.2, arms: { L: [.3, -.1], R: { ik: [.03, -.47], bend: -1 } }, prop: torchProp, face: { eyes: 'wide', look: k1look, mouth: lt < 2.0 ? 'grin' : 'flat', browAng: -.25 } }));
  upLight(ctx, 290, 830, 260, 1);
  // teller 2 slides in
  drawStick(ctx, C(KID2, { x: t2in, y: 1220, s: 520, flip: -1, armLen: 1.2, arms: { L: [.3, -.1], R: { ik: [.03, -.47], bend: -1 } }, prop: torchProp, face: { eyes: lt > 2.6 ? 'smug' : 'normal', look: [.6, 0], mouth: 'smirk', browOne: 1 } }));
  upLight(ctx, t2in, 830, 260, 1);
  // bubble 1: died on that road
  scaled(ctx, 700, 520, b1, () => {
    drawBubble(ctx, 700, 520, 560, 420, 380, 700, 1);
    ctx.save(); rrect(ctx, 430, 320, 540, 400, 55); ctx.clip();
    ctx.fillStyle = '#232a5e'; ctx.fillRect(400, 300, 600, 440);
    ctx.fillStyle = '#3b3a48'; ctx.fillRect(400, 560, 600, 110); for (let x = 420; x < 1000; x += 90) { rrect(ctx, x, 608, 45, 10, 4); ctx.fillStyle = '#f2d35a'; ctx.fill(); }
    ctx.fillStyle = '#6a6672'; ctx.fillRect(400, 670, 600, 60);
    drawCandle(ctx, 600, 690, .7, t); drawCandle(ctx, 660, 700, .55, t + 1);
    for (let i = 0; i < 5; i++) { circle(ctx, 720 + i * 22, 690 - (i % 2) * 14, 13); fillStroke(ctx, ['#e0392f', '#f2b52a', '#ffffff', '#e0392f', '#7a4bc4'][i], 4); }
    drawLady(ctx, { x: 860, y: 640, s: 230, t, alpha: .75, face: { eyes: 'normal', mouth: 'flat', look: [-.5, 0] } });
    ctx.restore();
    rrect(ctx, 420, 310, 560, 420, 60); fillStroke(ctx, null, 7);
  });
  // bubble 2: a murdered student (books, a question mark)
  const b2 = popK(lt, 2.3, .3);
  scaled(ctx, 390, 520, b2, () => {
    drawBubble(ctx, 390, 520, 560, 420, 700, 700, 1);
    ctx.save(); rrect(ctx, 120, 320, 540, 400, 55); ctx.clip();
    ctx.fillStyle = '#f3e2b8'; ctx.fillRect(100, 300, 600, 440);
    rrect(ctx, 150, 360, 220, 150, 8); fillStroke(ctx, '#3e6e4a', 7); text(ctx, 'A+', 260, 435, 60, '#fff', null, 0, 'Poppins', 700);
    drawBooks(ctx, 240, 690, .75);
    drawLady(ctx, { x: 500, y: 690, s: 260, t, alpha: .85, face: { eyes: 'normal', mouth: 'flat', look: [.3, 0] }, arms: { L: { ik: [-.02, -.45], bend: -1 }, R: { ik: [.02, -.42], bend: -1 } }, armLen: 1.1,
      prop: (c, k, h) => { if (k === 'L') { rrect(c, h[0] - .08, h[1] - .05, .16, .1, .01); fillStroke(c, '#e0392f', .012); } } });
    ctx.restore();
    rrect(ctx, 110, 310, 560, 420, 60); fillStroke(ctx, null, 7);
    qmark(ctx, 600, 400, 110, 1, Math.sin(t * 3) * .1);
  });
} });
// E — records room: the folder is empty
SHOTS.push({ start: 14.05, end: 16.45, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 560 + hh[0], y: 800 + hh[1], z: kf(lt, [[0, 1.12], [2.4, 1.22]]), r: 0 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#8fa89a'; ctx.fillRect(-500, -500, 2100, 2900);
  for (let i = 0; i < 3; i++) { rrect(ctx, 640, 160 + i * 170, 420, 30, 4); fillStroke(ctx, '#7a5a3c', 5); for (let k = 0; k < 7; k++) { rrect(ctx, 660 + k * 55, 160 + i * 170 - 110, 40, 110, 4); fillStroke(ctx, ['#e3b867', '#c9a14a', '#efc679'][(k + i) % 3], 4); } }
  ctx.fillStyle = '#6d7d74'; ctx.fillRect(-500, 1220, 2100, 1500);
  const open = kf(lt, [[.1, 0], [.4, 1, backOut]]);
  drawCabinet(ctx, 250, 1230, 1.0, open);
  const hold = lt > .55;
  const fopen = kf(lt, [[1.15, 0], [1.4, 1]]);
  const shrug = lt > 1.75;
  drawStick(ctx, C(CLERK, { x: 690, y: 1230, s: 560, armLen: 1.2,
    arms: shrug ? { L: [1.6, 1.4], R: [1.6, 1.4] } : hold ? { L: { ik: [-.22, -.3] }, R: { ik: [.22, -.3] } } : { L: [1.2, -.3], R: [.3, -.1] },
    face: fopen > .5 ? { eyes: 'wide', mouth: shrug ? 'frown' : 'o', browUp: 1, look: [0, .4] } : { eyes: 'normal', mouth: 'flat', look: [-.8, .3] }, headTilt: shrug ? .1 : 0 }));
  if (hold) drawFolder(ctx, 690, 1000 - fopen * 20, .55, 0, fopen);
  else drawFolder(ctx, 260 + open * 40, 760, .4 * open, -.2, 0);
  if (fopen > .3) { const m = lt - 1.25; drawMoth(ctx, 690 + Math.sin(m * 6) * 120 + m * 60, 930 - m * 380, 1.4, t); }
  if (shrug) { const k = popK(lt, 1.75, .25); qmark(ctx, 480, 520, 120 * k, 1, -.2); qmark(ctx, 900, 480, 140 * popK(lt, 1.9, .25), 1, .2); }
} });
// F — the fifties: the editor sends the rookie
SHOTS.push({ start: 16.45, end: 18.9, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0] + kf(lt, [[1.9, 0], [2.45, 120]]), y: 820 + hh[1], z: kf(lt, [[0, 1.2], [2.4, 1.08]]), r: 0 };
  applyCam(ctx, cam, 1);
  drawNewsroom(ctx, t, { day: true, winX: 860, clockX: 600, clockY: 300, clock: 10 + lt, pins: [[150, 560], [330, 600]] });
  drawDesk(ctx, 260, 1080, 560, 400);
  for (let i = 0; i < 4; i++) { rrect(ctx, 120 + i * 8, 1050 - i * 20, 200, 22, 4); fillStroke(ctx, '#f4efe1', 4); }
  const point = lt > 1.1;
  drawStick(ctx, C(EDITOR, { x: 300, y: 1270, s: 600, lean: point ? .06 : 0,
    arms: point ? { L: [.4, -.3], R: [1.75 + Math.sin(t * 12) * .05, -.05] } : { L: [.9, -2.1], R: [.9, -2.1] },
    face: point ? { eyes: 'normal', mouth: 'teeth', browAng: .35, look: [1, 0] } : { eyes: 'normal', mouth: 'flat', browAng: .2, look: [.6, 0] } }));
  // the rookie salutes, then runs
  const go = lt > 2.05;
  const rx = go ? kf(lt, [[2.05, 780], [2.45, 1500, easeIn]]) : 780;
  drawStick(ctx, C(REPORTER, { x: rx, y: 1250, s: 520, lean: go ? .25 : 0,
    arms: go ? walkArms(t, 22, .9) : (lt > 1.4 ? { L: [.3, -.1], R: { ik: [.14, -.84], bend: -1 } } : POSE.idle.arms),
    legs: go ? walkLegs(t, 22, .8) : POSE.idle.legs,
    face: { eyes: lt > 1.4 ? 'normal' : 'wide', mouth: lt > 1.4 ? 'grin' : 'o', look: [-1, 0], browUp: 1 },
    prop: (c, k, h) => { if (k === 'L') { rrect(c, h[0] - .05, h[1] - .02, .1, .13, .01); fillStroke(c, '#fffbe8', .01); } } }));
  if (go) { const a = clamp(1 - (lt - 2.05) * 3); puff(ctx, 760, 1240, 60, t, '#efe3cf', 5, a); }
  // sepia + "1950s" pennant
  tintOver(ctx, '#f0d7a0', .45);
  const pk = popK(lt, .25, .35);
  scaled(ctx, 540, 330, pk, () => { ctx.save(); ctx.translate(540, 330); ctx.rotate(-.05); rrect(ctx, -230, -80, 460, 160, 20); fillStroke(ctx, '#c0392b', 8); text(ctx, '1950s', 0, 4, 110, '#fff6e0', INK, 0, 'Poppins', 700); ctx.restore(); });
} });
// F2 — chasing her story down Balete Drive
SHOTS.push({ start: 18.9, end: 20.45, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 4);
  const cam = { x: 540 + hh[0] + lt * 60, y: 820 + hh[1], z: 1.12, r: 0 };
  nightStreet(ctx, t, cam, { top: 1160, speed: 900, farTree: [700 - lt * 80, .55] });
  applyCam(ctx, cam, 1);
  const lx = 760 + lt * 110, rx = 270 + lt * 120;
  drawLady(ctx, { x: lx, y: 1050 + Math.sin(t * 3) * 15, s: 420, t, lean: .12, face: { eyes: 'normal', look: [-1, 0], mouth: lt > 1.05 ? 'o' : 'smile' }, arms: { L: [.6, -.1], R: [.6, -.1] } });
  drawStick(ctx, C(REPORTER, { x: rx, y: 1250, s: 480, lean: .22, arms: { L: walkArms(t, 20, .9).L, R: [1.75, -.2] }, legs: walkLegs(t, 20, .8),
    face: { eyes: 'normal', mouth: 'grin', look: [1, -.2], browAng: .3 },
    prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0] + .04, h[1] - .02); rrect(c, -.05, -.04, .11, .08, .01); fillStroke(c, '#3a3a44', .01); circle(c, .01, 0, .025); fillStroke(c, '#8ab4d8', .008); rrect(c, -.03, -.13, .06, .09, .01); fillStroke(c, '#d8dde6', .008); c.restore(); } } }));
  speedLines(ctx, .6, t, 3);
  const fk = lt - 1.0; if (fk > 0 && fk < .4) { flashOver(ctx, (1 - fk / .4) * .7); ctx.save(); ctx.globalCompositeOperation = 'lighter'; burst(ctx, rx + 160, 870, 120 * (1 - fk), 10, '#fff6c4', 3); ctx.restore(); }
} });
// G — the publisher's confession, with the flashback in a bubble
SHOTS.push({ start: 20.45, end: 25.55, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 880 + hh[1], z: kf(lt, [[0, 1.04], [1.85, 1.1], [2.2, 1.04, easeOut], [5.1, 1.1]]), r: 0 };
  applyCam(ctx, cam, 1);
  drawNewsroom(ctx, t, { wall: '#c9b892', window: false, clockX: 900, clockY: 1000, clock: 11.2, pins: [[120, 1050], [880, 1180]] });
  tintOver(ctx, '#8a7fb8', .3);
  drawDesk(ctx, 300, 1300, 640, 500);
  const whisper = lt > 1.85;
  const lookAround = kf(lt, [[0, [-.9, 0]], [.6, [-.9, 0]], [.85, [.9, 0]], [1.4, [.9, 0]], [1.6, [0, 0]]]);
  ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, 1805); ctx.clip();
  drawStick(ctx, C(PUBLISHER, { x: 270, y: 1520, s: 640, lean: whisper ? .08 : 0, armLen: 1.2,
    arms: whisper ? { L: [.4, -.2], R: { ik: [.2, -.76], bend: -1 } } : { L: [.9, -2.1], R: [.9, -2.1] },
    face: whisper ? { eyes: 'half', look: [.9, 0], mouth: 'smirk', browOne: 1 } : { eyes: 'normal', look: lookAround, mouth: 'flat', browAng: -.2 } }));
  ctx.restore();
  rrect(ctx, 130, 1340, 340, 64, 6); fillStroke(ctx, '#e8c04a', 5); text(ctx, 'PUBLISHER', 300, 1373, 42, '#4a2614', null, 0, 'Poppins', 700);
  if (!whisper && lt > .3) sweat(ctx, 430, 930, 28, clamp((lt - .3) * 3));
  // "psst"
  const ps = popK(lt, 1.95, .25) * (1 - clamp((lt - 2.9) * 4));
  scaled(ctx, 560, 930, ps, () => { drawBubble(ctx, 560, 930, 200, 110, 440, 1010, 1, false); text(ctx, 'psst', 560, 930, 56, '#4a2614', null, 0, 'Poppins', 700); });
  // flashback bubble
  const fb = popK(lt, 2.35, .35);
  const bx = 640, by = 540, bw = 720, bh = 560;
  scaled(ctx, bx, by, fb, () => {
    drawBubble(ctx, bx, by, bw, bh, 330, 880, 1);
    ctx.save(); rrect(ctx, bx - bw / 2 + 10, by - bh / 2 + 10, bw - 20, bh - 20, 55); ctx.clip();
    ctx.fillStyle = '#e9dcb4'; ctx.fillRect(bx - bw, by - bh, bw * 2, bh * 2);
    drawWallClock(ctx, bx + 250, by - 170, 50, 3 + lt * .4);
    const idea = lt > 3.55, made = lt > 4.43;
    const deskY = by + 140;
    const cubs = [[bx - 220, CUB2, 1, 0], [bx + 220, CUB3, -1, 0], [bx + 130, REPORTER, -1, 1]];
    cubs.forEach(([cx, ch, fl, back], i) => {
      drawStick(ctx, C(ch, { x: cx + (back ? 30 : 0), y: back ? deskY + 40 : deskY + 120, s: back ? 200 : 240, flip: fl, shadow: false,
        arms: made ? POSE.handsUp.arms : idea ? { L: [.3, -.1], R: [2.4, .3] } : { L: [.9, -2.1], R: [.9, -2.1] },
        face: made ? { eyes: 'happy', mouth: 'grin' } : idea ? { eyes: 'wide', mouth: 'grin', browUp: 1 } : { eyes: 'half', mouth: 'flat', look: [0, .5] },
        headTilt: !idea ? Math.sin(t * 1.5 + i) * .12 : 0 }));
    });
    drawDesk(ctx, bx, deskY, 560, 300);
    const rise = kf(lt, [[4.43, 0], [4.8, 1, backOut]]);
    drawTypewriter(ctx, bx - 30, deskY, .38, t, { typing: idea && !made, paper: kf(lt, [[3.6, .1], [4.4, .7]]) });
    if (!idea) { text(ctx, 'z', bx - 170, by - 130 - (t * 40) % 60, 50, '#fff', INK, 8); text(ctx, 'z', bx + 260, by - 60 - (t * 40 + 30) % 60, 40, '#fff', INK, 7); }
    if (idea) { const k = popK(lt, 3.55, .3); scaled(ctx, bx - 220, by - 160, k, () => drawBulb(ctx, bx - 220, by - 160, 48, 1)); }
    if (rise > 0) drawLady(ctx, { x: bx - 30, y: deskY - 110 - rise * 40, s: 250 * rise, t, face: { eyes: 'normal', mouth: 'smile', look: [0, .3] } });
    ctx.restore();
    rrect(ctx, bx - bw / 2, by - bh / 2, bw, bh, 60); fillStroke(ctx, null, 7);
  });
} });
// H — why did she stick? a poster that won't come off
SHOTS.push({ start: 25.55, end: 26.95, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const snap = .85; const sk = lt > snap ? Math.max(0, 1 - (lt - snap) * 3) : 0; const sh = shake(t * 3, 18 * sk, 3);
  const cam = { x: 540 + hh[0] + sh[0], y: 820 + hh[1] + sh[1], z: kf(lt, [[0, 1.1], [1.4, 1.18]]), r: 0 };
  nightStreet(ctx, t, cam, { top: 1230 });
  applyCam(ctx, cam, 1);
  // lamp post with the poster
  rrect(ctx, 400, -200, 60, 1440, 8); fillStroke(ctx, '#3d4256', 6);
  const pull = lt < snap ? kf(lt, [[.1, 0], [snap, 1]]) : 0;
  const wob = lt > snap ? Math.sin((lt - snap) * 30) * Math.exp(-(lt - snap) * 5) * .08 : 0;
  // stretched corner
  if (pull > 0) { path(ctx, [[580, 1000], [640, 930], [620 + pull * 220, 1010 + pull * 40]]); fillStroke(ctx, '#f4efe1', 5); }
  drawNewspaper(ctx, 430, 700, .9, -.04 + wob, { head: 'WHITE LADY', head2: 'SEEN AGAIN' });
  for (const [px, py] of [[260, 470], [600, 470], [260, 930]]) { ctx.save(); ctx.translate(px, py); ctx.rotate(.6); rrect(ctx, -40, -14, 80, 28, 3); ctx.fillStyle = 'rgba(240,230,180,.85)'; ctx.fill(); ctx.restore(); }
  const fallen = lt > snap;
  const hand = [620 + pull * 220, 1010 + pull * 40];
  if (!fallen) drawStick(ctx, C(KID1, { x: 900, y: 1230, s: 520, lean: -.15 * pull, armLen: 1.3, arms: { L: { ik: [(hand[0] - 900) / 520, (hand[1] - 1230) / 520] }, R: { ik: [(hand[0] - 880) / 520, (hand[1] - 1220) / 520] } }, legs: { L: [.4, -.1], R: [-.1, -.1] }, face: { eyes: 'squint', mouth: 'teeth', browAng: .3 } }));
  else { ctx.save(); ctx.translate(760, 1240); ctx.rotate(kf(lt, [[snap, 0], [snap + .2, .5, easeOut]])); drawStick(ctx, C(KID1, { x: 0, y: 0, s: 520, shadow: false, arms: POSE.handsUp.arms, legs: { L: [.9, -.4], R: [.5, -.2] }, face: { eyes: 'spiral', mouth: 'o', t } })); ctx.restore(); }
  if (fallen) { const k = lt - snap; if (k < .4) { ctx.save(); ctx.translate(640, 960); ctx.scale(backOut(clamp(k / .1)) * (1 - clamp((k - .25) / .15)) * .5, backOut(clamp(k / .1)) * (1 - clamp((k - .25) / .15)) * .5); burst(ctx, 0, 0, 200, 11, '#ffd23a', 9); ctx.restore(); } qmark(ctx, 820, 640, 130 * popK(lt, snap + .1, .2), 1, .15); }
} });
// I1 — the street was named after a giant balete
SHOTS.push({ start: 26.95, end: 30.1, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: kf(lt, [[0, 330], [1.4, 340], [2.4, 540]]) + hh[0], y: kf(lt, [[0, 900], [1.3, 880], [2.6, 560]]) + hh[1], z: kf(lt, [[0, 1.4], [1.3, 1.32], [2.7, .8]]), r: 0 };
  nightStreet(ctx, t, cam, { top: 1150, moon: [880, 120, 80] });
  applyCam(ctx, cam, 1);
  drawStreetLamp(ctx, 920, 1150, 700, t, 1);
  const grow = kf(lt, [[1.3, .92], [1.75, 1, backOut]]);
  drawBalete(ctx, 560, 1420, 1.3 * grow, t, { tint: .2 });
  drawStreetSign(ctx, 190, 1200, 1.1, 'BALETE DR', t);
  // arrow from the sign to the tree
  const ar = kf(lt, [[.75, 0], [1.2, 1]]);
  if (ar > 0) { ctx.save(); ctx.globalAlpha = ar; ctx.setLineDash([24, 18]); ctx.beginPath(); ctx.moveTo(320, 520); ctx.quadraticCurveTo(420, 380, 460, 600); ctx.lineWidth = 12; ctx.strokeStyle = '#ffe14d'; ctx.stroke(); ctx.setLineDash([]); path(ctx, [[440, 630], [490, 590], [430, 570]]); fillStroke(ctx, '#ffe14d', 0); ctx.restore(); }
} });
// I2 — spirits live inside
SHOTS.push({ start: 30.1, end: 33.9, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 900], [3.8, 820]]) + hh[1], z: kf(lt, [[0, 1.0], [2.1, 1.04], [3.8, 1.3]]), r: 0 };
  nightStreet(ctx, t, cam, { top: 1250, moon: [930, 140, 70], tint: .55 });
  applyCam(ctx, cam, 1);
  const eyes = kf(lt, [[2.2, 0], [3.4, 2.2]], x => x);
  drawBalete(ctx, 540, 1460, 1.55, t, { tint: .3, eyes, holes: [[-70, -330, 46, 62], [95, -480, 38, 52], [-120, -600, 32, 44], [70, -230, 30, 40]] });
  // kapre in the crown: big shadow, glowing eyes, cigar ember
  const ka = kf(lt, [[2.9, 0], [3.3, 1]]);
  if (ka > 0) { ctx.save(); ctx.globalAlpha = ka; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const kg = ctx.createRadialGradient(830, 420, 5, 830, 420, 120); kg.addColorStop(0, 'rgba(255,90,50,.5)'); kg.addColorStop(1, 'rgba(255,60,30,0)'); ctx.fillStyle = kg; ctx.fillRect(700, 300, 260, 240); ctx.restore();
    for (const sd of [-1, 1]) { ellipse(ctx, 830 + sd * 34, 420, 22, 16 * (Math.sin(t * 2) > .95 ? .1 : 1)); ctx.fillStyle = '#ff5a3a'; ctx.fill(); circle(ctx, 830 + sd * 34, 420, 6); ctx.fillStyle = INK; ctx.fill(); }
    rrect(ctx, 850, 480, 70, 14, 5); fillStroke(ctx, '#8a5a34', 4); circle(ctx, 922, 487, 9 + Math.sin(t * 8) * 2); ctx.fillStyle = '#ffb347'; ctx.fill(); puff(ctx, 930 + (t * 30) % 60, 440 - (t * 50) % 100, 26, t, '#8a86a0', 2, .5 * ka); ctx.restore(); }
  // locals pay respect
  const bow = kf(lt, [[1.45, 0], [1.8, 1], [2.5, 1], [2.8, 0]]);
  const scared = lt > 2.6;
  drawStick(ctx, C(LOLA, { x: 150, y: 1250, s: 420, lean: -bow * .35, arms: { L: [.3, -.1], R: { ik: [.25, -.42], bend: -1 } }, prop: (c, k, h) => { if (k === 'R') drawCandle(c, h[0], h[1] + .02, .0016, t); },
    face: scared ? { eyes: 'wide', mouth: 'o', browUp: 1, look: [1, -.5] } : { eyes: bow > .5 ? 'happy' : 'normal', mouth: 'smile', look: [1, -.4] } }));
  drawStick(ctx, C(KID2, { x: 940, y: 1250, s: 380, flip: -1, lean: -bow * .3, face: scared ? { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [1, -.5] } : { eyes: bow > .5 ? 'happy' : 'normal', mouth: 'smile', look: [1, -.4] }, arms: scared ? POSE.handsUp.arms : POSE.idle.arms }));
  if (scared) { sweat(ctx, 1030, 880, 26, clamp((lt - 2.7) * 4)); }
} });
// J — every retelling adds a detail
SHOTS.push({ start: 33.9, end: 35.8, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: kf(lt, [[0, 500], [1.9, 590]]) + hh[0], y: 830 + hh[1], z: 1.08, r: 0 };
  applyCam(ctx, cam, 1);
  const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#7fc8f0'); g.addColorStop(1, '#ffe8b0'); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2200, 1800);
  ctx.fillStyle = '#6fbf6a'; ctx.fillRect(-500, 1190, 2200, 1500); line(ctx, -500, 1190, 1700, 1190, 6);
  const xs = [150, 410, 670, 930];
  xs.forEach((x, i) => {
    const t0 = .05 + i * .38, whisper = lt > t0 + .15 && lt < t0 + .5 && i < 3;
    drawStick(ctx, C([KID1, KID2, LOLA, CLERK][i], { x, y: 1210, s: 360, hat: 'none', armLen: 1.1,
      arms: whisper ? { L: [.3, -.1], R: { ik: [.22, -.74], bend: -1 } } : POSE.idle.arms,
      face: { eyes: lt > t0 ? 'wide' : 'normal', mouth: whisper ? 'o' : lt > t0 ? 'grin' : 'smile', look: [i < 3 && lt < t0 + .5 ? 1 : -1, 0], browUp: lt > t0 ? 1 : 0 } }));
    const k = popK(lt, t0, .25);
    scaled(ctx, x, 560, k, () => {
      drawBubble(ctx, x, 540, 260, 300, x, 840, 1);
      ctx.save(); rrect(ctx, x - 120, 400, 240, 280, 50); ctx.clip();
      ctx.fillStyle = i >= 2 ? '#2b3366' : '#e9f2fb'; ctx.fillRect(x - 130, 390, 260, 300);
      if (i >= 3) { drawTaxi(ctx, x - 40, 680, .22, t, { lights: 1 }); circle(ctx, x + 80, 440, 20); ctx.fillStyle = '#fff3c8'; ctx.fill(); }
      drawLady(ctx, Object.assign({ x: x + (i >= 3 ? 50 : 0), y: 670 - (i >= 2 ? 30 + Math.sin(t * 3) * 8 : 0), s: i >= 3 ? 180 : 210, t, glow: i >= 2 ? 1 : 0, face: { eyes: i >= 2 ? 'wide' : 'normal', mouth: 'flat', pupil: i >= 2 ? .2 : .45 } }, i === 0 ? { hair: 0 } : {}));
      ctx.restore();
      rrect(ctx, x - 130, 390, 260, 300, 50); fillStroke(ctx, null, 6);
      if (i > 0) { text(ctx, '+', x + 105, 400, 70, '#ffe14d', INK, 10); }
    });
  });
} });
// K — she may not be a ghost at all: poof, a newspaper
SHOTS.push({ start: 35.8, end: 38.45, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const poof = 2.04; const pk = lt - poof;
  const sk = pk > 0 ? Math.max(0, 1 - pk * 3) : 0, sh = shake(t * 3, 20 * sk, 3);
  const cam = { x: 540 + hh[0] + sh[0], y: 900 + hh[1] + sh[1], z: kf(lt, [[0, 1.0], [2.0, 1.12], [2.65, 1.16]]), r: 0 };
  nightStreet(ctx, t, cam, { top: 1230, farTree: [200, .6] });
  applyCam(ctx, cam, 1);
  drawStreetLamp(ctx, 820, 1230, 760, t, 1);
  if (pk < .05) {
    const worried = lt > 1.1;
    drawLady(ctx, { x: 540, y: 1150 + Math.sin(t * 2) * 12, s: 560, t, face: worried ? { eyes: 'wide', mouth: 'teeth', browUp: 1, browAng: -.3, look: [Math.sin(t * 6) > 0 ? .8 : -.8, 0] } : { eyes: 'normal', mouth: 'smile', look: [0, 0] }, arms: worried ? { L: [.6, -1.6], R: [.6, -1.6] } : { L: [.25, -.05], R: [.25, -.05] } });
    if (worried) sweat(ctx, 680, 560, 34, clamp((lt - 1.2) * 4));
  } else {
    const fl = Math.sin(t * 7);
    drawNewspaper(ctx, 540 + Math.sin(t * 2) * 20, 820 + Math.sin(t * 2.6) * 14, .95 * backOut(clamp(pk / .25)), Math.sin(t * 2.2) * .08, { flutter: fl, head: 'WHITE LADY', head2: 'SEEN AGAIN' });
  }
  if (pk > 0 && pk < .55) { const a = 1 - pk / .55; puff(ctx, 540, 820, 170 + pk * 260, t, '#f3eefc', 21, a); puff(ctx, 420, 980, 110 + pk * 200, t, '#f3eefc', 22, a); puff(ctx, 680, 640, 110 + pk * 200, t, '#f3eefc', 23, a); flashOver(ctx, Math.max(0, .6 - pk * 3)); }
} });
// L — a headline that never died
SHOTS.push({ start: 38.45, end: 40.8, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.0], [2.3, 1.08]]), r: 0 };
  nightStreet(ctx, t, cam, { top: 1280, farTree: [560, .9], moon: [800, 240, 90] });
  applyCam(ctx, cam, 1);
  drawStreetLamp(ctx, 80, 1280, 760, t, 1);
  const k = easeOut(clamp(lt / 1.6));
  const x = lerp(1250, 540, k) + Math.sin(t * 2.4) * 18, y = lerp(420, 760, k) + Math.sin(t * 3.1) * 14;
  const wink = lt > 1.75 && lt < 2.15;
  drawNewspaper(ctx, x, y, lerp(.45, 1.12, k), lerp(.5, -.05, k) + Math.sin(t * 2.2) * .05, { flutter: Math.sin(t * 7) * (1 - k * .6), head: 'WHITE LADY', head2: 'SEEN AGAIN', ladyFace: { eyes: 'normal', eyesL: wink ? 'happy' : undefined, mouth: lt > 1.6 ? 'smile' : 'flat' } });
  const sa = kf(lt, [[1.75, 0], [1.9, 1], [2.3, 0]]);
  sparkle(ctx, x - 120, y - 30, 60 * sa, sa);
} });
