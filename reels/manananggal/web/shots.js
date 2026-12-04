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
// ---------- the manananggal's weakness ----------
const MANA = { cols: ['#8a3a6a', '#8a3a6a'], hat: 'none', belt: false, hair: .6 };
const HERO = { cols: PAL.red, hat: 'none', belt: false };
const HERO2 = { cols: PAL.green, hat: 'salakot' };
// the flying top half with wings, x/y = where the feet would be
function manaTop(ctx, x, y, s, t, o = {}) {
  const flap = Math.sin(t * (o.flapSpeed || 9));
  if ((o.wings == null ? 1 : o.wings) > 0) { const w = o.wings == null ? 1 : o.wings; drawBatWings(ctx, x, y - .52 * s, s * .75 * w, flap * w, '#3a2a4a'); }
  drawStick(ctx, C(MANA, Object.assign({ x, y, s, t, part: 'upper', shadow: false, arms: { L: [1.2, -.6], R: [1.2, -.6] }, face: { eyes: 'normal', mouth: 'grin', pupil: .3 } }, o)));
  if (o.redEyes !== false) glow(ctx, x, y - .76 * s, s * .35, '255,80,90', .18);
}
function manaLegs(ctx, x, y, s, t, o = {}) { drawStick(ctx, C(MANA, Object.assign({ x, y, s, t, part: 'lower' }, o))); }
function kitchen(ctx, t, night = true) {
  ctx.fillStyle = night ? '#4a5a7a' : '#e8d8b0'; ctx.fillRect(-500, -500, 2100, 2900);
  ctx.fillStyle = night ? 'rgba(255,255,255,.06)' : 'rgba(255,255,255,.3)'; for (let x = -500; x < 1600; x += 80) for (let y = 900; y < 1250; y += 80) ctx.fillRect(x + ((y / 80) % 2) * 40, y, 76, 76);
  // window with moon
  rrect(ctx, 600, 180, 380, 420, 10); fillStroke(ctx, '#7a5a3c', 7);
  ctx.save(); rrect(ctx, 615, 195, 350, 390, 6); ctx.clip(); ctx.fillStyle = '#1c2458'; ctx.fillRect(600, 180, 400, 440); circle(ctx, 880, 290, 50); ctx.fillStyle = '#fff3c8'; ctx.fill(); ctx.restore();
  // shelf with jars
  rrect(ctx, 60, 520, 440, 24, 4); fillStroke(ctx, '#8a5a34', 5);
  [['#e0392f', 'CHILI'], ['#f2d14a', 'RICE'], ['#ffffff', 'SALT']].forEach(([c, l], i) => { rrect(ctx, 90 + i * 140, 380, 110, 140, 14); fillStroke(ctx, c, 6); text(ctx, l, 145 + i * 140, 455, 26, '#2a2026', null, 0, 'Poppins', 700); });
  // counter
  rrect(ctx, -100, 1230, 1300, 60, 6); fillStroke(ctx, '#c9a070', 7); ctx.fillStyle = '#8a5a34'; ctx.fillRect(-100, 1290, 1300, 900);
}
function crossOut(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); line(ctx, -r, -r, r, r, r * .22, '#d42a2a'); line(ctx, r, -r, -r, r, r * .22, '#d42a2a'); ctx.restore(); }
function bullet(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -25, -40, 50, 100, 8); fillStroke(ctx, '#c9ccd4', 5); ctx.beginPath(); ctx.moveTo(-25, -40); ctx.quadraticCurveTo(0, -110, 25, -40); ctx.closePath(); fillStroke(ctx, '#e8ebf2', 5); ctx.restore(); }
function stake(ctx, x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); path(ctx, [[-22, -150], [22, -150], [24, 80], [0, 150], [-24, 80]]); fillStroke(ctx, '#b07a44', 6); for (let k = 0; k < 4; k++) line(ctx, -10 + k * 6, -130, -12 + k * 6, 60, 3, '#8a5a30'); ctx.restore(); }
function ashPile(ctx, x, y, s, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ellipse(ctx, 0, 0, 90, 26); fillStroke(ctx, '#8a8690', 5); ellipse(ctx, -10, -8, 50, 14); ctx.fillStyle = '#a8a4ae'; ctx.fill(); ctx.restore(); }

// A — hook: something from your kitchen beats the monster
SHOTS.push({ start: 0, end: 4.65, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const shakeT = 2.85, yelp = 3.9;
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.08], [4.6, 1.2]]), r: 0 };
  applyCam(ctx, cam, 1); kitchen(ctx, t);
  // she swoops in through the window
  const mx = kf(lt, [[0, 1150], [1.6, 760, easeOut], [yelp, 760], [yelp + .5, 900]]), my = kf(lt, [[0, 1000], [1.6, 1180, easeOut], [yelp, 1180], [yelp + .5, 1000]]) + Math.sin(t * 3) * 15;
  manaTop(ctx, mx, my, 560, t, { face: lt > yelp ? { eyes: 'x', mouth: 'o' } : { eyes: 'normal', mouth: 'grin', pupil: .3, look: [-1, .2] }, arms: lt > yelp ? POSE.handsUp.arms : { L: [1.4, -.8], R: [1.4, -.8] } });
  // the hero raises a salt shaker
  const raise = kf(lt, [[2.4, 0], [2.75, 1, backOut]]);
  drawStick(ctx, C(HERO, { x: 280, y: 1560, s: 640, armLen: 1.3, arms: { L: [.3, -.1], R: raise > 0 ? [lerp(.4, 2.3, raise), .2] : [.4, -.2] }, face: raise > .5 ? { eyes: 'smug', mouth: 'smirk', browOne: 1, look: [1, -.3] } : { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [1, -.3] },
    prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0], h[1]); c.rotate(Math.sin(t * 25) * .3 * (lt > shakeT ? 1 : 0)); drawSaltShaker(c, 0, .05, .0011, Math.PI * .85, 'SALT'); c.restore(); } } }));
  if (lt > shakeT) sprinkle(ctx, 560, 820, t, clamp((lt - shakeT) * 3), '#ffffff', 22, 260, 5);
  if (lt > yelp) { impact(ctx, lt, yelp, 760, 760, 140, '#ffffff', 8); const k = popK(lt, yelp, .2); scaled(ctx, 900, 500, k, () => text(ctx, '!!', 900, 500, 120, '#ffe14d', INK, 14)); }
} });
// B — by day, an ordinary woman
SHOTS.push({ start: 4.65, end: 8.05, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.05], [3.4, 1.16]]), r: 0 };
  daySky(ctx, t, cam, { sun: [860, 260, 70] });
  applyCam(ctx, cam, 1); drawGround(ctx, 1240, '#d9c08a');
  drawNipaHut(ctx, 820, 1250, .95, 0, 0); drawPalm(ctx, 100, 1260, 600, t, 0, .1);
  // fruit stall
  rrect(ctx, 80, 1060, 380, 190, 8); fillStroke(ctx, '#b07a44', 7); for (let i = 0; i < 7; i++) { circle(ctx, 120 + i * 50, 1050 - (i % 2) * 18, 26); fillStroke(ctx, ['#f2d14a', '#e0392f', '#7cc36a'][i % 3], 5); }
  drawStick(ctx, C(MANA, { x: 560, y: 1420, s: 640, t, arms: lt > .6 ? { L: [.3, -.1], R: [2.5 + Math.sin(t * 9) * .2, .3] } : POSE.idle.arms, face: { eyes: lt > 2.9 && lt < 3.2 ? 'smug' : 'normal', mouth: 'smile', look: lt > 2.9 ? [1, 0] : [0, 0], blush: true }, blush: true }));
  if (lt > 2.95 && lt < 3.25) { glow(ctx, 600, 920, 120, '255,60,80', .5); sparkle(ctx, 640, 900, 30, 1); }
} });
// C — at night she splits in half at the waist
SHOTS.push({ start: 8.05, end: 10.3, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3); const split = .95;
  const sk = shake(t * 3, shakeAmt(lt, split, 10, 4), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 840 + hh[1] + sk[1], z: kf(lt, [[0, 1.1], [2.2, 1.2]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [800, 300, 90] });
  applyCam(ctx, cam, 1); drawGround(ctx, 1240, '#3f5a4a', .3);
  const up = kf(lt, [[split, 0], [2.0, 1, easeOut]]);
  if (lt < split) drawStick(ctx, C(MANA, { x: 540, y: 1420, s: 640, t, arms: POSE.idle.arms, face: { eyes: 'normal', mouth: lt > .4 ? 'grin' : 'smile', pupil: .3 } }));
  else { manaLegs(ctx, 540, 1420, 640, t); manaTop(ctx, 540, 1420 - up * 380, 640, t, { wings: 0, arms: POSE.handsUp.arms }); }
  impact(ctx, lt, split, 540, 1180, 160, '#c8a8ff', 6);
} });
// D — she sprouts huge bat wings
SHOTS.push({ start: 10.3, end: 12.2, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.3], [1.9, 1.15]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [540, 640, 260] });
  applyCam(ctx, cam, 1);
  const w = kf(lt, [[.2, 0], [1.1, 1, backOut]]);
  manaTop(ctx, 540, 1460, 820, t, { wings: w, flapSpeed: 6, arms: { L: [2.2, .4], R: [2.2, .4] }, face: { eyes: 'normal', mouth: 'grin', pupil: .3 } });
} });
// E — she flies off and leaves her legs standing behind
SHOTS.push({ start: 12.2, end: 15.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 840], [1.1, 840], [3.0, 1000]]) + hh[1], z: kf(lt, [[0, 1.05], [1.1, 1.05], [3.0, 1.25]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [700, 340, 110] });
  applyCam(ctx, cam, .4); drawHills(ctx, 1050, t, ['#2e4a50', '#223a40'], .4, 4);
  applyCam(ctx, cam, 1); drawGround(ctx, 1240, '#3f5a4a', .3);
  // flying silhouette across the moon
  const fk = clamp(lt / 1.4); if (fk < 1) manaTop(ctx, lerp(500, 1250, fk), lerp(1000, 250, fk), lerp(500, 180, fk), t, { flapSpeed: 14 });
  // lonely legs
  const tap = lt > 1.6 ? Math.max(0, Math.sin(t * 12)) * .3 : 0;
  manaLegs(ctx, 540, 1430, 700, t, { legs: { L: [.1, -.05], R: [.1 + tap, -tap * 1.5] } });
  if (lt > 2.2) { const k = popK(lt, 2.2, .25); scaled(ctx, 700, 960, k, () => text(ctx, '...', 700, 960, 110, '#ffffff', INK, 12)); }
} });
// F — tanggal means to remove
SHOTS.push({ start: 15.2, end: 18.4, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.12], [3.1, 1.04]]), r: -.02 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#7a4527'; ctx.fillRect(-500, -500, 2100, 2900);
  ctx.save(); ctx.translate(540, 860); ctx.rotate(.02);
  rrect(ctx, -420, -460, 840, 900, 14); fillStroke(ctx, '#f6ecd0', 8);
  text(ctx, 'DICTIONARY', 0, -380, 50, '#8a5a34', null, 0, 'Lora', 700); line(ctx, -300, -340, 300, -340, 4, '#8a5a34');
  // the word with its root highlighted
  const hl = kf(lt, [[1.5, 0], [1.9, 1]]);
  ctx.font = '700 96px Poppins'; const wAll = ctx.measureText('MANANANGGAL').width, w1 = ctx.measureText('MANA').width, w2 = ctx.measureText('NANGGAL').width; const x0 = -wAll / 2;
  if (hl > 0) { rrect(ctx, x0 + w1 - 8, -255, (w2 + 16) * hl, 120, 16); ctx.fillStyle = '#ffe14d'; ctx.fill(); }
  text(ctx, 'MANANANGGAL', 0, -190, 96, '#2a2026', null, 0, 'Poppins', 700);
  const dk = popK(lt, 1.7, .3);
  scaled(ctx, 0, 0, dk, () => { text(ctx, 'tanggal', -120, 0, 80, '#c0392b', null, 0, 'Lora', 700); text(ctx, '(v.)', 140, 6, 50, '#8a5a34', null, 0, 'Lora', 400); });
  const rk = popK(lt, 2.6, .3);
  scaled(ctx, 0, 140, rk, () => { text(ctx, 'to remove,', 0, 130, 70, '#2a2026', null, 0, 'Lora', 400); text(ctx, 'to detach', 0, 230, 70, '#2a2026', null, 0, 'Lora', 400); });
  ctx.restore();
  // tiny split mascot in the corner
  if (lt > 2.6) { manaLegs(ctx, 820, 1250, 260, t); manaTop(ctx, 820, 1250 - 80 - Math.sin(t * 3) * 10, 260, t, { wings: .8 }); }
} });
// G — that's her weak spot
SHOTS.push({ start: 18.4, end: 19.6, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 900], [1.2, 1100]]) + hh[1], z: kf(lt, [[0, 1.1], [1.2, 1.45]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [800, 300, 90] });
  applyCam(ctx, cam, 1); drawGround(ctx, 1240, '#3f5a4a', .3);
  manaLegs(ctx, 540, 1430, 700, t);
  const k = popK(lt, .3, .35); const cy = 1430 - .32 * 700;
  scaled(ctx, 540, cy, k, () => { for (let i = 0; i < 3; i++) { circle(ctx, 540, cy, 80 + i * 70); ctx.lineWidth = 12; ctx.strokeStyle = i % 2 ? '#ffffff' : '#d42a2a'; ctx.stroke(); } line(ctx, 540, cy - 300, 540, cy - 100, 10, '#d42a2a'); line(ctx, 540, cy + 100, 540, cy + 300, 10, '#d42a2a'); line(ctx, 240, cy, 440, cy, 10, '#d42a2a'); line(ctx, 640, cy, 840, cy, 10, '#d42a2a'); });
} });
// H — find the lower half: salt, garlic, ash
SHOTS.push({ start: 19.6, end: 24.3, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const tSalt = 3.0, tGarlic = 3.5, tAsh = 4.2;
  const cam = { x: 540 + hh[0], y: 960 + hh[1], z: kf(lt, [[0, 1.12], [4.6, 1.2]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [880, 260, 80] });
  applyCam(ctx, cam, 1); drawGround(ctx, 1240, '#3f5a4a', .3);
  drawBush(ctx, 930, 1260, 1.6, .3, 4);
  const lx = 660, ly = 1330;
  manaLegs(ctx, lx, ly, 560, t, { legs: lt > tSalt ? { L: [.1 + Math.sin(t * 30) * .06, -.05], R: [.1 - Math.sin(t * 30) * .06, -.05] } : POSE.idle.legs });
  // flashlight finds them
  const found = lt > 1.05;
  if (found) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; path(ctx, [[300, 900], [330, 880], [lx + 220, ly - 380], [lx + 80, ly + 40]]); ctx.fillStyle = 'rgba(255,240,180,.18)'; ctx.fill(); ctx.restore(); }
  const act = lt > tSalt - .3;
  drawStick(ctx, C(HERO2, { x: 230, y: 1450, s: 580, armLen: 1.3, arms: { L: found && !act ? [1.6, -.2] : [.3, -.1], R: act ? [lerp(1.6, 2.2, Math.sin(t * 18) * .5 + .5), .2] : [.4, -.2] }, face: found ? { eyes: lt > tAsh ? 'smug' : 'wide', mouth: lt > tAsh ? 'smirk' : 'o', look: [1, .4], browUp: 1 } : { eyes: 'normal', mouth: 'flat', look: [1, 0] },
    prop: (c, k, h) => { if (k === 'L' && found && !act) torchProp(c, 'R', h); if (k === 'R' && act) { c.save(); c.translate(h[0], h[1]); c.rotate(2.6); drawSaltShaker(c, 0, 0, .0009, 0, null); c.restore(); } } }));
  if (lt > tSalt) sprinkle(ctx, lx - 40, 1030, t, clamp((lt - tSalt) * 3), '#ffffff', 26, 200, 7);
  if (lt > tGarlic) { const k = clamp((lt - tGarlic) / .3); for (let i = 0; i < 3; i++) drawGarlic(ctx, lerp(300, lx - 80 + i * 70, k), lerp(900, ly - 40 - Math.sin(k * Math.PI) * 200 - (i % 2) * 30, k), .55); }
  if (lt > tAsh) { const k = clamp((lt - tAsh) / .3); ashPile(ctx, lx, ly - 220 + (1 - k) * -60, 1.1, t, k); puff(ctx, lx, ly - 260, 90, t, '#9a96a0', 3, Math.max(0, 1 - (lt - tAsh) * 2)); }
  for (const [tt, x] of [[tSalt, 420], [tGarlic, 560], [tAsh, 700]]) { const k = popK(lt, tt, .25); if (k > 0 && lt < tt + .9) scaled(ctx, x, 560, k * (1 - clamp((lt - tt - .6) * 3)), () => { circle(ctx, x, 560, 70); fillStroke(ctx, '#ffffff', 7); if (tt === tSalt) drawSaltShaker(ctx, x, 610, .45, 0, null); else if (tt === tGarlic) drawGarlic(ctx, x, 590, .55); else ashPile(ctx, x, 580, .7, t, 1); }); }
} });
// I — the top half can't reattach
SHOTS.push({ start: 24.3, end: 26.4, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const zap = [.85, 1.45];
  const sk = shake(t * 3, shakeAmt(lt, zap[0], 12, 4) + shakeAmt(lt, zap[1], 12, 4), 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 900 + hh[1] + sk[1], z: kf(lt, [[0, 1.2], [2.1, 1.28]]), r: 0 };
  nightSky(ctx, t, cam, { moon: [880, 260, 80] });
  applyCam(ctx, cam, 1); drawGround(ctx, 1240, '#3f5a4a', .3);
  manaLegs(ctx, 540, 1430, 640, t);
  sprinkle(ctx, 540, 1150, 0, 1, '#ffffff', 16, 200, 9); ashPile(ctx, 540, 1215, 1.0, t, 1);
  const dip = (k0) => Math.max(0, 1 - Math.abs(lt - k0) * 5);
  const hover = 1430 - 260 + dip(zap[0]) * 200 + dip(zap[1]) * 200 - (lt > 1.7 ? 60 : 0);
  manaTop(ctx, 540, hover, 640, t, { face: lt > zap[0] ? { eyes: 'x', mouth: 'teeth', browAng: -.3 } : { eyes: 'normal', mouth: 'grin', pupil: .3, look: [0, 1] }, arms: lt > zap[0] ? POSE.handsUp.arms : { L: [.6, -.3], R: [.6, -.3] } });
  for (const z of zap) { impact(ctx, lt, z, 540, 1180, 130, '#ffffff', 11); if (lt > z && lt < z + .25) for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; line(ctx, 540 + Math.cos(a) * 60, 1180 + Math.sin(a) * 30, 540 + Math.cos(a) * 200, 1180 + Math.sin(a) * 100, 8, '#bfe9ff'); } }
} });
// J — before sunrise, or she dies
SHOTS.push({ start: 26.4, end: 30.85, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const dawn = kf(lt, [[.6, 0], [2.0, 1]]);
  const gone = 3.75;
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.05], [4.4, 1.15]]), r: 0 };
  applyCam(ctx, cam, .08); const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, mix('#151c4a', '#5aa8e8', dawn)); g.addColorStop(1, mix('#6a4c8c', '#ffc27a', dawn)); ctx.fillStyle = g; ctx.fillRect(-2000, -2400, 5080, 5000);
  applyCam(ctx, cam, .15); drawSunRise(ctx, 540, lerp(1350, 980, dawn), 110, t, dawn);
  applyCam(ctx, cam, .4); drawHills(ctx, 1080, t, ['#5a8a5a', '#3f704a'], .3 * (1 - dawn), 4);
  applyCam(ctx, cam, 1); drawGround(ctx, 1240, '#7cbf6a', .55 * (1 - dawn));
  // clock
  const ck = popK(lt, .2, .3); scaled(ctx, 870, 330, ck, () => { drawWallClock(ctx, 870, 330, 90, 5.5 + lt * .2); });
  manaLegs(ctx, 330, 1430, 520, t);
  if (lt < gone) { const fr = Math.sin(t * 16); manaTop(ctx, 700 + fr * 30, 1100 + Math.sin(t * 9) * 30, 520, t, { flapSpeed: 18, face: { eyes: 'wide', mouth: 'teeth', browUp: 1, look: [-1, 0] }, arms: { L: [1.6, -.2], R: [1.6, -.2] } }); sweat(ctx, 820, 640, 30, clamp(lt * 3)); }
  if (lt > gone && lt < gone + .8) { const a = 1 - (lt - gone) / .8; puff(ctx, 700, 800, 160 + (lt - gone) * 200, t, '#c8b8ff', 12, a); for (let i = 0; i < 8; i++) sparkle(ctx, 700 + Math.cos(i) * (lt - gone) * 400, 800 + Math.sin(i * 1.7) * (lt - gone) * 300, 30, a); }
} });
// K — no silver bullets, no wooden stakes, just a salt shaker
SHOTS.push({ start: 30.85, end: 34.55, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: kf(lt, [[0, 330], [1.0, 330], [1.3, 540], [2.2, 540], [2.5, 760], [3.6, 760]]) + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.3], [2.3, 1.3], [2.6, 1.15]]), r: 0 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#3a2a3a'; ctx.fillRect(-500, -500, 2100, 2900);
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(-500, 1060, 2100, 1500); line(ctx, -500, 1060, 1600, 1060, 7);
  glow(ctx, 330, 800, 300, '220,220,255', .25); glow(ctx, 540, 800, 300, '255,220,180', .25);
  for (let i = 0; i < 3; i++) bullet(ctx, 250 + i * 80, 1040, 1.3);
  stake(ctx, 540, 900, 1.0, .3);
  crossOut(ctx, 330, 920, 150, popK(lt, .35, .25)); crossOut(ctx, 540, 920, 150, popK(lt, 1.45, .25));
  const hero = kf(lt, [[2.4, 0], [2.7, 1, backOut]]);
  glow(ctx, 760, 800, 420 * hero, '255,240,180', .6);
  if (hero > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; path(ctx, [[700, -200], [820, -200], [980, 1060], [540, 1060]]); ctx.fillStyle = `rgba(255,240,190,${.25 * hero})`; ctx.fill(); ctx.restore(); }
  scaled(ctx, 760, 1060, .6 + hero * .5, () => drawSaltShaker(ctx, 760, 1060, 2.2, 0, 'SALT'));
  if (hero > .5) for (let i = 0; i < 4; i++) sparkle(ctx, 760 + Math.cos(t * 2 + i * 1.6) * 260, 720 + Math.sin(t * 2 + i * 1.6) * 160, 40, .9);
} });
// L — defeated by seasoning
SHOTS.push({ start: 34.55, end: 38.7, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.15], [4.1, 1.05]]), r: 0 };
  applyCam(ctx, cam, 1); kitchen(ctx, t, false);
  // chef hero
  const sprink = lt > 2.2;
  drawStick(ctx, C(HERO, { x: 420, y: 1500, s: 640, armLen: 1.3, arms: { L: [.9, -2.1], R: sprink ? [2.1, -.9] : [2.4, .2] }, face: { eyes: sprink ? 'smug' : 'happy', mouth: 'smirk', browOne: 1 },
    prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0], h[1]); c.rotate(2.8 + (sprink ? Math.sin(t * 20) * .15 : 0)); drawSaltShaker(c, 0, 0, .0011, 0, 'SALT'); c.restore(); } } }));
  // chef hat
  ctx.save(); ctx.translate(420, 1500 - .765 * 640 - .17 * 640); ctx.beginPath(); ctx.moveTo(-70, 20); ctx.lineTo(-70, -50); for (let i = 0; i < 3; i++) ctx.arc(-46 + i * 46, -70, 36, Math.PI, 0); ctx.lineTo(70, 20); ctx.closePath(); fillStroke(ctx, '#ffffff', 6); ctx.restore();
  if (sprink) sprinkle(ctx, 640, 1000, t, 1, '#ffffff', 24, 200, 3);
  // the defeated monster as a tiny ghost waving a white flag
  const gk = popK(lt, .8, .3);
  scaled(ctx, 820, 760, gk, () => { manaTop(ctx, 820, 1080 + Math.sin(t * 3) * 12, 380, t, { wings: .6, flapSpeed: 4, alpha: .85, face: { eyes: 'spiral', mouth: 'o', t }, arms: { L: [.3, -.1], R: [2.6, .2] }, prop: (c, k, h) => { if (k === 'R') { c.save(); c.translate(h[0], h[1]); line(c, 0, 0, 0, -.35, .012); c.beginPath(); c.moveTo(0, -.35); c.quadraticCurveTo(.12, -.33 + Math.sin(t * 8) * .02, .2, -.3); c.lineTo(.2, -.2); c.quadraticCurveTo(.1, -.24, 0, -.22); fillStroke(c, '#ffffff', .008); c.restore(); } } }); });
  for (let i = 0; i < 3; i++) { const a = t * 4 + i * TAU / 3; star5(ctx, 820 + Math.cos(a) * 110, 560 + Math.sin(a) * 30, 22 * gk, t * 3); }
} });
