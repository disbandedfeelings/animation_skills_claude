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
// ---------- the tikbalang's wedding ----------
const KID = { cols: PAL.red, hat: 'none', belt: false };
const TITA1 = { cols: PAL.purple, hat: 'none', belt: false, hair: .3 }, TITA2 = { cols: PAL.green, hat: 'none', belt: false };
const TRAVELER = { cols: ['#2f63c9', '#f6f1e8'], hat: 'salakot', belt: false };
const GROOM = C(TIK, { bow: true, cols: ['#2b2f3a', '#2b2f3a'], vest: '#f4f1ea' });
const BRIDE = C(TIK, { veil: true, horseCol: '#a06a44', cols: ['#fbfaff', '#fbfaff'], dress: 1, legLen: 1 });
const SQUAT = { L: [[.055, -.3], [.34, -1.02], [.2, -.25]], R: [[.055, -.3], [.34, -1.02], [.2, -.25]] };
function sunshowerSky(ctx, t, cam, rain = 1) {
  daySky(ctx, t, cam, { sun: [820, 300, 90], sunPow: 1.1 });
  applyCam(ctx, cam, .2); drawCloud(ctx, 380, 380, 150, 7); drawCloud(ctx, 560, 330, 120, 8);
}
function animalHead(ctx, kind, x, y, r, t, o = {}) {
  ctx.save(); ctx.translate(x, y);
  if (kind === 'fox') {
    for (const sd of [-1, 1]) { path(ctx, [[sd * r * .35, -r * .7], [sd * r * .85, -r * 1.5], [sd * r * .95, -r * .45]]); fillStroke(ctx, '#f08a2a', r * .08); path(ctx, [[sd * r * .5, -r * .75], [sd * r * .82, -r * 1.25], [sd * r * .85, -r * .6]]); ctx.fillStyle = '#3a2a2a'; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(-r, -r * .4); ctx.quadraticCurveTo(0, -r * 1.2, r, -r * .4); ctx.quadraticCurveTo(r * .9, r * .5, 0, r * 1.05); ctx.quadraticCurveTo(-r * .9, r * .5, -r, -r * .4); ctx.closePath(); fillStroke(ctx, '#f08a2a', r * .08);
    ctx.beginPath(); ctx.moveTo(-r * .7, r * .1); ctx.quadraticCurveTo(0, r * .2, r * .7, r * .1); ctx.quadraticCurveTo(r * .5, r * .7, 0, r * 1.05); ctx.quadraticCurveTo(-r * .5, r * .7, -r * .7, r * .1); ctx.closePath(); fillStroke(ctx, '#fffaf0', r * .06);
    ellipse(ctx, 0, r * .9, r * .14, r * .1); ctx.fillStyle = INK; ctx.fill();
    if (o.hood) { ctx.beginPath(); ctx.arc(0, -r * .2, r * 1.25, Math.PI * 1.02, -.02 * Math.PI); ctx.quadraticCurveTo(r * 1.4, r * .5, r * 1.1, r * .9); ctx.lineTo(r * .8, r * .2); ctx.quadraticCurveTo(0, -r * 1.1, -r * .8, r * .2); ctx.lineTo(-r * 1.1, r * .9); ctx.quadraticCurveTo(-r * 1.4, r * .5, -r * 1.25, -r * .2); fillStroke(ctx, '#ffffff', r * .07); }
  } else { // tiger
    for (const sd of [-1, 1]) { circle(ctx, sd * r * .72, -r * .72, r * .32); fillStroke(ctx, '#f29a2a', r * .08); circle(ctx, sd * r * .72, -r * .72, r * .15); ctx.fillStyle = '#ffd9b0'; ctx.fill(); }
    circle(ctx, 0, 0, r); fillStroke(ctx, '#f29a2a', r * .08);
    ctx.save(); circle(ctx, 0, 0, r); ctx.clip(); ctx.fillStyle = INK; for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) path(ctx, [[sd * r, -r * .4 + i * r * .35], [sd * r * .55, -r * .3 + i * r * .35], [sd * r, -r * .2 + i * r * .35]]), ctx.fill(); path(ctx, [[-r * .15, -r], [0, -r * .55], [r * .15, -r]]); ctx.fill(); ctx.restore();
    ellipse(ctx, 0, r * .45, r * .55, r * .42); fillStroke(ctx, '#fffaf0', r * .06); ellipse(ctx, 0, r * .25, r * .14, r * .1); ctx.fillStyle = INK; ctx.fill();
    if (o.gat) { ellipse(ctx, 0, -r * .95, r * 1.3, r * .18); ctx.fillStyle = 'rgba(20,20,30,.85)'; ctx.fill(); rrect(ctx, -r * .45, -r * 1.6, r * .9, r * .65, r * .15); fillStroke(ctx, '#1d1d24', r * .05); }
  }
  const f = o.face || {};
  for (const sd of [-1, 1]) { const ex = sd * r * .38, ey = kind === 'fox' ? -r * .05 : -r * .2;
    if (f.happy || (f.wink && sd < 0)) { ctx.beginPath(); ctx.arc(ex, ey + r * .06, r * .14, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = r * .07; ctx.strokeStyle = INK; ctx.stroke(); }
    else { circle(ctx, ex, ey, r * .17); fillStroke(ctx, '#fff', r * .05); circle(ctx, ex + (f.look || 0) * r * .06, ey, r * .08); ctx.fillStyle = INK; ctx.fill(); } }
  ctx.restore();
}
function hearts(ctx, x, y, t, a = 1, n = 6, seed = 3) {
  if (a <= 0) return; const R = rng(seed); ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) { const k = (t * .6 + R()) % 1, hx = x + (R() - .5) * 400 + Math.sin(t * 3 + i) * 20, hy = y - k * 380, s = (18 + R() * 16) * (1 - k * .4);
    ctx.save(); ctx.globalAlpha = a * (1 - k); ctx.translate(hx, hy); ctx.beginPath(); ctx.moveTo(0, s * .9); ctx.bezierCurveTo(-s * 1.6, -s * .2, -s * .5, -s * 1.3, 0, -s * .4); ctx.bezierCurveTo(s * .5, -s * 1.3, s * 1.6, -s * .2, 0, s * .9); fillStroke(ctx, '#ff6b8a', s * .15); ctx.restore(); }
  ctx.restore();
}
function insideOutMarks(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.setLineDash([.015, .012]); ctx.lineWidth = .008; ctx.strokeStyle = '#5a4a3a';
  line(ctx, -.1, -.6, -.1, -.3, .008, '#5a4a3a'); line(ctx, .1, -.6, .1, -.3, .008, '#5a4a3a'); ctx.setLineDash([]);
  rrect(ctx, -.03, -.62, .06, .05, .005); fillStroke(ctx, '#ffffff', .006);
  ctx.restore();
}
function signpost(ctx, x, base, s, label) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  rrect(ctx, -10, -380, 20, 380, 5); fillStroke(ctx, '#8a5a30', 6);
  ctx.beginPath(); ctx.moveTo(-150, -360); ctx.lineTo(120, -360); ctx.lineTo(160, -320); ctx.lineTo(120, -280); ctx.lineTo(-150, -280); ctx.closePath(); fillStroke(ctx, '#d9a65a', 6);
  text(ctx, label, -10, -320, 42, '#4a2614', null, 0, 'Poppins', 700);
  ctx.restore();
}
function swirl(ctx, x, y, r, t, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(t * 4); ctx.beginPath(); for (let i = 0; i < 80; i++) { const ang = i * .25, rr = r * i / 80; i ? ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr * .5) : ctx.moveTo(0, 0); } ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(170,120,255,.8)'; ctx.stroke(); ctx.restore(); }

// A — hook: a sunshower wedding
SHOTS.push({ start: 0, end: 3.45, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.18], [3.4, 1.3]]), r: 0 };
  sunshowerSky(ctx, t, cam);
  applyCam(ctx, cam, .45); drawHills(ctx, 900, t, ['#7cc36a', '#5aa85a']);
  applyCam(ctx, cam, 1); drawGround(ctx, 1150, '#86cc6c');
  // flower arch
  ctx.beginPath(); ctx.arc(540, 1150, 360, Math.PI, 0); ctx.lineWidth = 34; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 24; ctx.strokeStyle = '#5aa85a'; ctx.stroke();
  for (let i = 0; i < 13; i++) { const a = Math.PI + i / 12 * Math.PI; circle(ctx, 540 + Math.cos(a) * 360, 1150 + Math.sin(a) * 360, 20); fillStroke(ctx, ['#ff8fb1', '#ffffff', '#ffd23a'][i % 3], 5); }
  const iDo = lt > 2.9;
  drawStick(ctx, C(GROOM, { x: 420, y: 1240, s: 470, t, arms: iDo ? { L: [.3, -.1], R: [2.4, .3] } : { L: [.3, -.1], R: { ik: [.25, -.42] } }, face: { eyes: iDo ? 'happy' : 'normal', mouth: 'grin', look: [1, 0] } }));
  drawStick(ctx, C(BRIDE, { x: 660, y: 1240, s: 450, flip: -1, t, arms: { L: [.3, -.1], R: { ik: [.25, -.42] } }, face: { eyes: iDo ? 'happy' : 'normal', mouth: 'grin', look: [1, 0] } }));
  hearts(ctx, 540, 700, t, iDo ? 1 : .4, 8);
  if (iDo) { const k = popK(lt, 2.95, .3); scaled(ctx, 540, 520, k, () => { for (const sd of [-1, 1]) { ctx.save(); ctx.translate(540 + sd * 70, 520); ctx.rotate(sd * (.3 + Math.sin(t * 12) * .2)); ctx.beginPath(); ctx.moveTo(-40, 40); ctx.quadraticCurveTo(-45, -50, 0, -55); ctx.quadraticCurveTo(45, -50, 40, 40); ctx.closePath(); fillStroke(ctx, '#ffd23a', 6); circle(ctx, 0, 48, 12); fillStroke(ctx, '#ffd23a', 5); ctx.restore(); } }); }
  drawRain(ctx, t, .9);
} });
// B — rain from a clear blue sky
SHOTS.push({ start: 3.45, end: 6.4, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.12], [2.9, 1.2]]), r: 0 };
  daySky(ctx, t, cam, { sun: [780, 330, 110], sunPow: 1.3 });
  applyCam(ctx, cam, 1); drawGround(ctx, 1320, '#86cc6c');
  const hand = lt > .6;
  drawStick(ctx, C(KID, { x: 380, y: 1640, s: 760, armLen: 1.2, arms: hand ? { L: [.3, -.1], R: { ik: [.4, -.62], bend: -1 } } : POSE.idle.arms, face: lt > 1.9 ? { eyes: 'squint', mouth: 'o', browAng: .3 } : { eyes: 'normal', mouth: 'smile', look: [1, -.8] } }));
  if (hand) { for (let i = 0; i < 3; i++) { const k = (t * 1.3 + i / 3) % 1; ellipse(ctx, 690 + (i - 1) * 25, 1100 - (1 - k) * 60, 8, 12); ctx.fillStyle = '#8fd8ff'; ctx.fill(); } }
  qmark(ctx, 700, 760, 150 * popK(lt, 2.0, .25), 1, .15);
  drawRain(ctx, t, .7);
} });
// C — the titas explain: a tikbalang is getting married
SHOTS.push({ start: 6.4, end: 9.0, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.1], [2.6, 1.02]]), r: 0 };
  daySky(ctx, t, cam, { sun: [880, 240, 70] });
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#86cc6c');
  // sari-sari store front
  rrect(ctx, -100, 650, 1300, 620, 0); fillStroke(ctx, '#e8c98a', 7); rrect(ctx, -120, 600, 1340, 70, 6); fillStroke(ctx, '#d4442f', 7);
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-120 + i * 230, 670); ctx.quadraticCurveTo(-5 + i * 230, 740, 110 + i * 230, 670); fillStroke(ctx, i % 2 ? '#ffffff' : '#d4442f', 5); }
  text(ctx, 'SARI-SARI', 540, 636, 46, '#fff6e0', null, 0, 'Poppins', 700);
  drawStick(ctx, C(TITA1, { x: 280, y: 1360, s: 560, arms: { L: [.3, -.1], R: [2.6, .2] }, face: { eyes: 'normal', mouth: lt > .4 ? 'grin' : 'smile', look: [1, -.4], browOne: 1 } }));
  drawStick(ctx, C(TITA2, { x: 800, y: 1360, s: 540, flip: -1, arms: POSE.hips.arms, face: { eyes: lt > 1.9 ? 'wide' : 'normal', mouth: lt > 1.9 ? 'o' : 'smile', look: [1, 0], browUp: lt > 1.9 ? 1 : 0 } }));
  const bk = popK(lt, 1.15, .3);
  scaled(ctx, 540, 420, bk, () => { drawBubble(ctx, 540, 400, 420, 300, 330, 620, 1, false);
    ctx.save(); rrect(ctx, 340, 260, 400, 280, 50); ctx.clip(); drawStick(ctx, C(GROOM, { x: 470, y: 540, s: 200, t, face: { eyes: 'happy', mouth: 'grin' } })); ctx.restore();
    const rk = popK(lt, 2.15, .3); scaled(ctx, 650, 380, rk, () => { circle(ctx, 650, 400, 40); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#ffd23a'; ctx.stroke(); path(ctx, [[630, 355], [650, 330], [670, 355], [650, 368]]); fillStroke(ctx, '#bfe9ff', 5); }); });
  hearts(ctx, 650, 380, t, lt > 2.1 ? .8 : 0, 4);
  drawRain(ctx, t, .5);
} });
// D — tall, bony, the head of a horse (tilt up from the hooves)
SHOTS.push({ start: 9.0, end: 13.1, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: kf(lt, [[0, 1500], [.8, 1460], [2.9, 560]]) + hh[1], z: kf(lt, [[0, 1.4], [2.9, 1.0], [4.1, 1.04]]), r: 0 };
  applyCam(ctx, cam, .1); drawSky(ctx, '#2c6a8a', '#bfe6e0');
  applyCam(ctx, cam, .4); drawHills(ctx, 1100, t, ['#3f8a4c', '#2f7040'], 0, 5);
  applyCam(ctx, cam, 1); drawGround(ctx, 1500, '#5aa85a');
  drawPalm(ctx, 120, 1520, 900, t, .1, .08); drawPalm(ctx, 1000, 1520, 980, t, .1, -.08);
  const wx = kf(lt, [[0, 900], [1.2, 560, easeOut]]);
  const walking = lt < 1.2;
  drawStick(ctx, C(TIK, { x: wx, y: 1560, s: 900, t, legs: walking ? walkLegs(t, 6, .35) : { L: [.1, -.05], R: [.1, -.05] }, arms: { L: [.25, -.1], R: lt > 3.1 ? [2.6, .3] : [.25, -.1] },
    face: { eyes: lt > 3.1 ? 'normal' : 'normal', mouth: 'grin', look: lt > 3.0 ? [0, .3] : [-1, 0] } }));
  if (lt > 3.05) { const k = popK(lt, 3.05, .3); scaled(ctx, 820, 300, k, () => text(ctx, 'NEIGH', 820, 300, 70, '#ffe14d', INK, 12)); }
} });
// E — knees above its head
SHOTS.push({ start: 13.1, end: 16.95, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 560 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.05], [3.8, 1.12]]), r: 0 };
  daySky(ctx, t, cam, { sun: [900, 250, 60] });
  applyCam(ctx, cam, 1); drawGround(ctx, 1300, '#86cc6c');
  const sq = kf(lt, [[1.3, 0], [1.7, 1, backOut]]);
  const s = 560, gy = 1300;
  if (sq < .5) drawStick(ctx, C(TIK, { x: 600, y: gy, s, t, face: { eyes: 'normal', mouth: 'grin', look: [-1, 0] } }));
  else { ellipse(ctx, 600, gy, 170, 26); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); } if (sq >= .5) drawStick(ctx, C(TIK, { x: 600, y: gy + .25 * s - (1 - sq) * 60, s, legLen: 1, t, shadow: false, legPts: SQUAT, arms: { L: [.5, -1.6], R: [.5, -1.6] }, armLen: 1.6, face: { eyes: 'normal', mouth: 'grin', look: [-1, .2] } }));
  // a person squats next to it, for comparison
  drawStick(ctx, C(KID, { x: 220, y: gy, s: 420, arms: lt > 2.2 ? { L: [1.4, -1.6], R: [1.4, -1.6] } : POSE.idle.arms, face: { eyes: lt > 2.2 ? 'wide' : 'normal', mouth: lt > 2.2 ? 'o' : 'smile', look: [1, -.5], browUp: lt > 2.2 ? 1 : 0 } }));
  // measuring line at knee height
  if (lt > 1.9) { const a = clamp((lt - 1.9) * 3); ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([22, 16]); line(ctx, 140, gy + .25 * s - 1.02 * s, 1000, gy + .25 * s - 1.02 * s, 8, '#ffe14d'); ctx.setLineDash([]);
    const kx = 600 + .34 * s, ky = gy + .25 * s - 1.02 * s; circle(ctx, kx, ky, 46); ctx.lineWidth = 8; ctx.strokeStyle = '#e0392f'; ctx.stroke(); circle(ctx, 600 - .34 * s, ky, 46); ctx.stroke(); ctx.restore(); }
  if (lt > 2.4) { text(ctx, 'KNEES', 860, 420, 64, '#ffe14d', INK, 12); line(ctx, 860, 460, 820, gy + .25 * s - 1.02 * s - 50, 8, '#ffe14d'); }
} });
// F1 — leading travelers in circles (map view)
SHOTS.push({ start: 16.95, end: 20.3, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.15], [3.3, 1.05]]), r: -.03 };
  applyCam(ctx, cam, 1);
  ctx.fillStyle = '#7a4527'; ctx.fillRect(-500, -500, 2100, 2900);
  ctx.save(); ctx.translate(540, 860); ctx.rotate(.03); rrect(ctx, -420, -520, 840, 1040, 16); fillStroke(ctx, '#f2e3bf', 8);
  const R = rng(5); for (let i = 0; i < 14; i++) { const x = -360 + R() * 720, y = -460 + R() * 920; if (Math.hypot(x, y - 40) < 330) continue; drawPalm(ctx, x, y + 50, 110, t, 0, .1); }
  // the loop path
  const k = clamp(lt / 3.2), cx = 0, cy = 40, rr = 260;
  ctx.setLineDash([22, 16]); ctx.beginPath(); ctx.arc(cx, cy, rr, -Math.PI / 2, -Math.PI / 2 + k * TAU * 1.2); ctx.lineWidth = 10; ctx.strokeStyle = '#d42a2a'; ctx.stroke(); ctx.setLineDash([]);
  const a = -Math.PI / 2 + k * TAU * 1.2; const px = cx + Math.cos(a) * rr, py = cy + Math.sin(a) * rr;
  drawStick(ctx, C(TRAVELER, { x: px, y: py + 50, s: 120, shadow: false, legs: walkLegs(t, 14, .5), face: { eyes: k > .85 ? 'spiral' : 'normal', mouth: 'flat', t } }));
  text(ctx, 'X', cx, cy - rr - 10, 70, '#d42a2a', INK, 10);
  ctx.restore();
  // giggling tikbalang in the corner
  const gk = popK(lt, .5, .35);
  scaled(ctx, 900, 1500, gk, () => { ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, 1960); ctx.clip(); drawStick(ctx, C(TIK, { x: 900, y: 1900 + Math.sin(t * 20) * 6, s: 600, legLen: 1, t, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.5, -1.6], R: [.5, -1.6] } })); ctx.restore(); });
} });
// F2 — back where they started
SHOTS.push({ start: 20.3, end: 23.65, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.05], [3.3, 1.14]]), r: 0 };
  daySky(ctx, t, cam, { sun: [880, 260, 70] });
  applyCam(ctx, cam, .45); drawHills(ctx, 950, t, ['#6dbb63', '#4b9a50'], 0, 9);
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#7cc36a');
  drawPalm(ctx, 930, 1270, 640, t, 0, -.1);
  // tikbalang hides behind the palm, giggling
  ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, 1700); ctx.clip(); drawStick(ctx, C(TIK, { x: 1040, y: 1290, s: 640, t, face: { eyes: 'happy', mouth: 'grin' }, arms: { L: [.5, -1.6], R: [.5, -1.6] } })); ctx.restore();
  signpost(ctx, 300, 1290, 1.2, 'START');
  // traveler exits left, reappears from the right
  let x, flip = -1, phase = lt < 1.5 ? 0 : 1;
  if (phase === 0) x = kf(lt, [[0, 420], [1.5, -200]]); else { x = kf(lt, [[1.5, 1300], [2.5, 640, easeOut]]); }
  const arrived = lt > 2.5;
  drawStick(ctx, C(TRAVELER, { x, y: 1330, s: 470, flip, legs: arrived ? POSE.idle.legs : walkLegs(t, 10, .5), arms: arrived ? { L: [1.4, -1.6], R: [1.4, -1.6] } : walkArms(t, 10, .4), face: arrived ? { eyes: 'spiral', mouth: 'o', t } : { eyes: 'normal', mouth: 'smile', look: [1, 0] } }));
  if (arrived) sweat(ctx, x + 120, 880, 28, clamp((lt - 2.6) * 4));
} });
// G — but there's a fix
SHOTS.push({ start: 23.65, end: 24.8, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.25], [1.1, 1.3]]), r: 0 };
  daySky(ctx, t, cam, { sun: [880, 260, 70] });
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#7cc36a');
  drawStick(ctx, C(TRAVELER, { x: 540, y: 1360, s: 560, arms: { L: [.3, -.1], R: [2.6, .2] }, face: { eyes: 'wide', mouth: 'grin', browUp: 1 } }));
  const k = popK(lt, .3, .3); scaled(ctx, 540, 400, k, () => drawBulb(ctx, 540, 400, 70, 1));
} });
// H — turn your shirt inside out, the spell breaks
SHOTS.push({ start: 24.8, end: 27.95, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const brk = 2.75;
  const sh = shakeAmt(lt, brk, 14, 3), sk = shake(t * 3, sh, 3);
  const cam = { x: 540 + hh[0] + sk[0], y: 840 + hh[1] + sk[1], z: kf(lt, [[0, 1.1], [3.1, 1.18]]), r: 0 };
  daySky(ctx, t, cam, { sun: [880, 260, 70] });
  applyCam(ctx, cam, .45); drawHills(ctx, 950, t, ['#6dbb63', '#4b9a50'], 0, 9);
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#7cc36a');
  const flipK = kf(lt, [[.45, 0], [1.15, 1]]);
  const inside = flipK > .5;
  const spin = flipK > 0 && flipK < 1 ? Math.sin(flipK * Math.PI) : 0;
  const cols = inside ? ['#b9cbe8', '#b9cbe8'] : TRAVELER.cols;
  drawStick(ctx, C(TRAVELER, { x: 540, y: 1360, s: 600, cols, squash: 1 - spin * .1, arms: spin > .05 ? POSE.handsUp.arms : (inside ? POSE.hips.arms : POSE.idle.arms), face: lt > brk ? { eyes: 'happy', mouth: 'grin' } : { eyes: 'normal', mouth: spin > .05 ? 'teeth' : 'smile', browAng: .2 } }));
  if (inside) insideOutMarks(ctx, 540, 1360, 600);
  if (spin > .05) puff(ctx, 540, 1100, 140 * spin, t, '#f3eefc', 5, spin);
  swirl(ctx, 540, 820, 330, t, lt < brk ? .8 : Math.max(0, 1 - (lt - brk) * 4));
  if (lt > brk && lt < brk + .5) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, d = (lt - brk) * 900; sparkle(ctx, 540 + Math.cos(a) * d, 820 + Math.sin(a) * d * .5, 40, 1 - (lt - brk) * 2); } flashOver(ctx, Math.max(0, .5 - (lt - brk) * 2)); }
  // tikbalang facepalm in the corner
  if (lt > brk + .1) { ctx.save(); ctx.beginPath(); ctx.rect(-500, -500, 2200, 1750); ctx.clip(); drawStick(ctx, C(TIK, { x: 960, y: 1420, s: 560, flip: -1, t, arms: { L: [.3, -.1], R: { ik: [.1, -.92], bend: -1 } }, armLen: 1.2, face: { eyes: 'normal', mouth: 'o', look: [1, 0], browAng: -.3 } })); ctx.restore(); }
} });
// I — not the only groom
SHOTS.push({ start: 27.95, end: 30.45, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 900 + hh[1], z: kf(lt, [[0, 1.4], [1.8, 1.45], [2.2, 1.12, easeOut], [2.5, 1.12]]), r: 0 };
  sunshowerSky(ctx, t, cam);
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#86cc6c');
  drawStick(ctx, C(GROOM, { x: 540, y: 1340, s: 440, t, arms: POSE.hips.arms, face: { eyes: lt > 1.9 ? 'wide' : 'normal', mouth: lt > 1.9 ? 'o' : 'grin', look: lt > 1.9 ? [-1, 0] : [0, 0], browUp: lt > 1.9 ? 1 : 0 } }));
  for (const [x, kind, d] of [[220, 'fox', 1.95], [860, 'tiger', 2.1]]) {
    const k = popK(lt, d, .3); if (k <= 0) continue;
    scaled(ctx, x, 1340, k, () => { drawStick(ctx, { x, y: 1340, s: 400, hat: 'none', belt: false, cols: ['#2b2f3a', '#2b2f3a'], vest: '#f4f1ea', face: { eyes: 'normal' }, arms: POSE.idle.arms }); animalHead(ctx, kind, x, 1340 - .765 * 400, 88, t, { face: { happy: true } }); ctx.save(); ctx.translate(x, 1340); ctx.scale(400, 400); drawBowTie(ctx, 0, -.6); ctx.restore(); });
  }
  drawRain(ctx, t, .5);
} });
// J — Japan: the fox's wedding
SHOTS.push({ start: 30.45, end: 33.2, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0] + lt * 12, y: 840 + hh[1], z: kf(lt, [[0, 1.05], [2.7, 1.14]]), r: 0 };
  sunshowerSky(ctx, t, cam);
  applyCam(ctx, cam, .45); drawHills(ctx, 950, t, ['#7cc36a', '#5aa85a'], 0, 13);
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#86cc6c');
  // torii gate
  rrect(ctx, 250, 520, 40, 740, 6); fillStroke(ctx, '#e0392f', 7); rrect(ctx, 790, 520, 40, 740, 6); fillStroke(ctx, '#e0392f', 7);
  ctx.beginPath(); ctx.moveTo(150, 470); ctx.quadraticCurveTo(540, 520, 930, 470); ctx.lineTo(930, 520); ctx.quadraticCurveTo(540, 570, 150, 520); ctx.closePath(); fillStroke(ctx, '#e0392f', 7); rrect(ctx, 210, 600, 660, 34, 6); fillStroke(ctx, '#e0392f', 7);
  rrect(ctx, 130, 440, 820, 40, 8); fillStroke(ctx, '#2a2226', 7);
  // fox bride and groom walk in a procession
  const px = kf(lt, [[0, 160], [2.7, 520]]);
  for (const [dx, hood] of [[0, true], [230, false]]) { const x = px + dx; drawStick(ctx, { x, y: 1330, s: 420, hat: 'none', belt: false, cols: hood ? ['#ffffff', '#ffffff'] : ['#2b2f3a', '#2b2f3a'], dress: hood ? 1 : 0, t, legs: walkLegs(t, 6, .25), arms: POSE.idle.arms }); animalHead(ctx, 'fox', x, 1330 - .765 * 420, 92, t, { hood, face: { happy: lt > 1.9 } }); }
  // red umbrella
  ctx.save(); ctx.translate(px + 40, 820); ctx.beginPath(); ctx.arc(0, 0, 200, Math.PI, 0); ctx.quadraticCurveTo(100, 30, 0, 0); ctx.quadraticCurveTo(-100, 30, -200, 0); fillStroke(ctx, '#d42a2a', 7); line(ctx, 0, -200, 0, 220, 8); ctx.restore();
  pennant(ctx, 540, 300, popK(lt, .2, .3), 'JAPAN', '#d42a2a', 90);
  drawRain(ctx, t, .7);
} });
// K — Korea: the tiger's
SHOTS.push({ start: 33.2, end: 35.05, tr: 'whip', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 840 + hh[1], z: kf(lt, [[0, 1.2], [1.8, 1.08]]), r: 0 };
  sunshowerSky(ctx, t, cam);
  applyCam(ctx, cam, .45); drawHills(ctx, 950, t, ['#6dbb63', '#4b9a50'], 0, 15);
  applyCam(ctx, cam, 1); drawGround(ctx, 1250, '#86cc6c');
  const k = popK(lt, .3, .3);
  scaled(ctx, 540, 1330, k, () => { drawStick(ctx, { x: 540, y: 1330, s: 560, hat: 'none', belt: false, cols: ['#3a6ac8', '#3a6ac8'], vest: '#e0392f', t, arms: { L: [.3, -.1], R: [2.5, .3] }, face: { eyes: 'normal' } }); animalHead(ctx, 'tiger', 540, 1330 - .765 * 560, 120, t, { gat: true, face: { wink: lt > 1.1 } }); });
  hearts(ctx, 540, 700, t, .8, 5, 9);
  pennant(ctx, 540, 300, popK(lt, .15, .3), 'KOREA', '#2f63c9', 90);
  drawRain(ctx, t, .7);
} });
// L — when sun and rain meet, half the world sees a trickster saying I do
SHOTS.push({ start: 35.05, end: 39.7, tr: 'cut', draw(ctx, lt, t) {
  const hh = handheld(t, 3);
  const cam = { x: 540 + hh[0], y: 860 + hh[1], z: kf(lt, [[0, 1.15], [1.8, .98], [4.6, 1.04]]), r: 0 };
  applyCam(ctx, cam, .1); drawSky(ctx, '#2c4a8a', '#7fc8f0');
  const R = rng(3); for (let i = 0; i < 40; i++) { circle(ctx, R() * 1080, R() * 1900, 2 + R() * 3); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); }
  applyCam(ctx, cam, 1);
  drawRainbow(ctx, 540, 1150, 620, kf(lt, [[1.0, 0], [1.5, 1]]));
  drawSun(ctx, 230, 420, 80, t, 1); drawCloud(ctx, 850, 420, 110, 4);
  // the globe
  ctx.save(); ctx.translate(540, 1150); ctx.rotate(t * .15);
  circle(ctx, 0, 0, 330); fillStroke(ctx, '#3a8fe0', 9);
  ctx.fillStyle = '#6dbb63'; for (const [x, y, rx, ry, rot] of [[-120, -100, 110, 70, .4], [120, 60, 130, 90, -.3], [-60, 180, 70, 40, 0], [180, -180, 60, 45, .6]]) { ellipse(ctx, x, y, rx, ry, rot); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.arc(540, 1150, 330, 0, TAU); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(560, 800, 400, 700); ctx.restore();
  // grooms around the globe
  const g = [[300, 'tik'], [540, 'fox'], [780, 'tiger']];
  g.forEach(([x, kind], i) => {
    const y = 840 - Math.abs(x - 540) * -.35 + 30; const k = popK(lt, 1.6 + i * .2, .3);
    scaled(ctx, x, y, k, () => {
      if (kind === 'tik') drawStick(ctx, C(GROOM, { x, y, s: 300, legLen: 1.4, t, arms: lt > 3.5 ? { L: [.3, -.1], R: [2.5, .3] } : POSE.idle.arms, face: { eyes: lt > 3.5 ? 'happy' : 'normal', mouth: 'grin' } }));
      else { drawStick(ctx, { x, y, s: 280, hat: 'none', belt: false, cols: ['#2b2f3a', '#2b2f3a'], vest: '#f4f1ea', face: { eyes: 'normal' }, arms: lt > 3.5 ? { L: [.3, -.1], R: [2.5, .3] } : POSE.idle.arms }); animalHead(ctx, kind, x, y - .765 * 280, 62, t, { gat: kind === 'tiger', face: { happy: lt > 3.5 } }); }
    });
  });
  if (lt > 3.5) { hearts(ctx, 540, 700, t, 1, 10, 4); const k = popK(lt, 3.55, .3); scaled(ctx, 540, 360, k, () => text(ctx, 'I DO', 540, 360, 120, '#ff6b8a', INK, 16)); }
  drawRain(ctx, t, .45);
} });
