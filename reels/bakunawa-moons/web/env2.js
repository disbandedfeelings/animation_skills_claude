// ---------- White Lady reel: night street, balete tree, taxi, newsroom ----------
const NIGHT = ['#151c4a', '#3b2f6e', '#6a4c8c'];
function drawNightSky(ctx, t, y0 = -400, y1 = 1100, cols = NIGHT) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, cols[0]); g.addColorStop(.6, cols[1]); g.addColorStop(1, cols[2]);
  ctx.fillStyle = g; ctx.fillRect(-2000, y0 - 2000, 5080, y1 - y0 + 4000);
  const R = rng(17);
  for (let i = 0; i < 70; i++) {
    const x = -300 + R() * 1700, y = y0 + R() * (y1 - y0) * .8, r = 1.5 + R() * 3.2, tw = .45 + .55 * Math.abs(Math.sin(t * (1 + R() * 2) + i));
    if (r > 4) sparkle(ctx, x, y, r * 3 * tw, .8); else { circle(ctx, x, y, r * tw); ctx.fillStyle = `rgba(255,248,220,${.5 + .5 * tw})`; ctx.fill(); }
  }
}
function drawMoon(ctx, x, y, r, t) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x, y, r * .5, x, y, r * 4); g.addColorStop(0, 'rgba(220,225,255,.45)'); g.addColorStop(1, 'rgba(200,210,255,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8); ctx.restore();
  circle(ctx, x, y, r); fillStroke(ctx, '#fff6d6', r * .05);
  ctx.save(); circle(ctx, x, y, r); ctx.clip();
  circle(ctx, x + r * .35, y + r * .1, r * .95); ctx.fillStyle = 'rgba(200,170,110,.18)'; ctx.fill();
  for (const [cx, cy, cr] of [[-.3, -.2, .18], [.2, .3, .13], [.35, -.35, .1], [-.1, .45, .08]]) { circle(ctx, x + cx * r, y + cy * r, cr * r); ctx.fillStyle = 'rgba(190,160,110,.35)'; ctx.fill(); }
  ctx.restore();
}
// road seen from the side of the street: far sidewalk, asphalt, near sidewalk
function drawStreet(ctx, top, t, o = {}) {
  const tint = o.tint || 0, speed = o.speed || 0;
  // far grass + wall
  ctx.fillStyle = mix('#2c5a45', '#0c0f1e', tint); ctx.fillRect(-1500, top - 60, 4080, 60);
  rrect(ctx, -1500, top - 22, 4080, 26, 0); fillStroke(ctx, mix('#b9b2a8', '#1a1a2a', tint), 5);
  ctx.fillStyle = mix('#3b3a48', '#0b0b14', tint); ctx.fillRect(-1500, top, 4080, 520);
  const g = ctx.createLinearGradient(0, top, 0, top + 520); g.addColorStop(0, 'rgba(0,0,0,.2)'); g.addColorStop(1, 'rgba(120,120,170,.08)'); ctx.fillStyle = g; ctx.fillRect(-1500, top, 4080, 520);
  // centre dashes
  const off = (t * speed) % 260;
  for (let x = -1500 - off; x < 2600; x += 260) { rrect(ctx, x, top + 250, 130, 16, 6); ctx.fillStyle = mix('#f2d35a', '#2a2a3a', tint * .5); ctx.fill(); }
  // near kerb + sidewalk
  rrect(ctx, -1500, top + 520, 4080, 30, 0); fillStroke(ctx, mix('#d8d2c8', '#22222e', tint), 5);
  ctx.fillStyle = mix('#a9a39a', '#16161f', tint); ctx.fillRect(-1500, top + 550, 4080, 2000);
  ctx.strokeStyle = mix('#8a847c', '#0e0e16', tint); ctx.lineWidth = 4;
  for (let x = -1500 - (off * 1.4) % 220; x < 2600; x += 220) { ctx.beginPath(); ctx.moveTo(x, top + 550); ctx.lineTo(x - 120, top + 1400); ctx.stroke(); }
}
function drawStreetLamp(ctx, x, base, h, t, lit = 1) {
  if (lit > 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const fl = 1 + Math.sin(t * 17) * .02;
    path(ctx, [[x + 70, base - h + 30], [x + 130, base - h + 30], [x + 330, base], [x - 130, base]]);
    const g = ctx.createLinearGradient(0, base - h, 0, base); g.addColorStop(0, `rgba(255,220,140,${.32 * lit * fl})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fill();
    const g2 = ctx.createRadialGradient(x + 100, base - h + 25, 5, x + 100, base - h + 25, 200); g2.addColorStop(0, `rgba(255,230,160,${.6 * lit})`); g2.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g2; ctx.fillRect(x - 120, base - h - 200, 440, 440);
    ctx.restore();
    ellipse(ctx, x + 100, base, 200, 30); ctx.fillStyle = `rgba(255,220,150,${.18 * lit})`; ctx.fill();
  }
  rrect(ctx, x - 9, base - h, 18, h, 6); fillStroke(ctx, '#3d4256', 5);
  ctx.beginPath(); ctx.moveTo(x, base - h + 10); ctx.quadraticCurveTo(x + 10, base - h - 40, x + 100, base - h); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#3d4256'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 60, base - h + 4); ctx.lineTo(x + 140, base - h + 4); ctx.lineTo(x + 125, base - h + 30); ctx.lineTo(x + 75, base - h + 30); ctx.closePath(); fillStroke(ctx, '#3d4256', 5);
  ellipse(ctx, x + 100, base - h + 31, 24, 7); ctx.fillStyle = lit > 0 ? '#fff4c8' : '#555'; ctx.fill();
  rrect(ctx, x - 22, base - 26, 44, 28, 6); fillStroke(ctx, '#3d4256', 5);
}
function drawStreetSign(ctx, x, base, s, label = 'BALETE DR', t = 0, sub = 0, swing = 0) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  rrect(ctx, -9, -560, 18, 560, 6); fillStroke(ctx, '#8b93a6', 5);
  if (sub > 0) { // second plate flips down on its hinge
    ctx.save(); ctx.translate(0, -420); ctx.scale(1, sub);
    rrect(ctx, -170, 0, 340, 80, 12); fillStroke(ctx, '#2f63c9', 6); text(ctx, 'QUEZON CITY', 0, 40, 40, '#f8f8f0', null, 0, 'Poppins', 700); ctx.restore();
  }
  ctx.save(); ctx.translate(0, -560); ctx.rotate(Math.sin(t * 1.3) * .015 + swing);
  rrect(ctx, -230, -120, 460, 120, 16); fillStroke(ctx, '#1f8a4c', 7);
  rrect(ctx, -212, -104, 424, 88, 10); ctx.lineWidth = 5; ctx.strokeStyle = '#f4f4ec'; ctx.stroke();
  text(ctx, label, 0, -58, 62, '#f8f8f0', null, 0, 'Poppins', 700);
  ctx.restore(); ctx.restore();
}
// the balete: strangler fig, a tangle of trunks and hanging roots under a wide crown
function drawBalete(ctx, x, base, s, t, o = {}) {
  const tint = o.tint || 0, R = rng(o.seed || 31);
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  const bark = mix('#7b5a44', '#141020', tint), barkD = mix('#5a3f30', '#0a0812', tint), leaf = mix('#2f7a45', '#0d1a1e', tint), leafL = mix('#4fa35c', '#13262a', tint), leafD = mix('#1f5634', '#070e12', tint);
  // crown back layer
  const crown = (col, dy, k, seed) => { const Q = rng(seed); ctx.beginPath(); for (let i = 0; i < 11; i++) { const a = Math.PI + i / 10 * Math.PI, rx = 520 * k, ry = 300 * k; const bx = Math.cos(a) * rx, by = -880 + dy + Math.sin(a) * ry * .7; const br = (110 + Q() * 70) * k; ctx.moveTo(bx + br, by); ctx.arc(bx, by, br, 0, TAU); } };
  crown(leafD, 40, 1.08, 3); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); crown(leafD, 40, 1.08, 3); ctx.fillStyle = leafD; ctx.fill();
  // trunk: braided strands
  const strands = 11;
  for (let i = 0; i < strands; i++) {
    const k = i / (strands - 1) - .5, bx = k * 420, tx = k * 150, sw = 46 + R() * 26;
    ctx.beginPath(); ctx.moveTo(bx - sw / 2 - k * 60, 0);
    ctx.bezierCurveTo(bx * .6 - sw / 2, -250, tx + 40 * Math.sin(i * 2.1) - sw / 2, -520, tx - sw / 3, -820);
    ctx.lineTo(tx + sw / 3, -820);
    ctx.bezierCurveTo(tx + 40 * Math.sin(i * 2.1) + sw / 2, -520, bx * .6 + sw / 2, -250, bx + sw / 2 + k * 60, 0); ctx.closePath();
    fillStroke(ctx, i % 2 ? bark : barkD, 6);
  }
  // hollows (spirit homes)
  const holes = o.holes || [[-60, -330, 46, 62], [90, -520, 36, 50], [-110, -620, 30, 42], [40, -170, 34, 46]];
  holes.forEach(([hx, hy, rx, ry], i) => {
    ellipse(ctx, hx, hy, rx, ry); fillStroke(ctx, '#0a070d', 6);
    const ea = o.eyes ? clamp(o.eyes - i * .25) : 0;
    if (ea > 0) {
      const blink = Math.sin(t * 1.7 + i * 2.3) > .96 ? .1 : 1, lk = Math.sin(t * .9 + i) * 5;
      ctx.save(); ctx.globalAlpha = ea; ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(hx, hy, 2, hx, hy, rx * 1.6); g.addColorStop(0, 'rgba(255,230,120,.35)'); g.addColorStop(1, 'rgba(255,200,80,0)'); ctx.fillStyle = g; ctx.fillRect(hx - rx * 2, hy - ry * 2, rx * 4, ry * 4); ctx.restore();
      ctx.save(); ctx.globalAlpha = ea;
      for (const sd of [-1, 1]) { ellipse(ctx, hx + sd * rx * .36 + lk, hy - ry * .1, rx * .2, rx * .2 * blink); ctx.fillStyle = '#ffe98a'; ctx.fill(); circle(ctx, hx + sd * rx * .36 + lk * 1.3, hy - ry * .1, rx * .08 * blink); ctx.fillStyle = INK; ctx.fill(); }
      ctx.restore();
    }
  });
  // crown front
  crown(leaf, 0, 1, 5); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); crown(leaf, 0, 1, 5); ctx.fillStyle = leaf; ctx.fill();
  const Q = rng(8); ctx.beginPath(); for (let i = 0; i < 9; i++) { const a = Math.PI * 1.08 + i / 8 * Math.PI * .84, bx = Math.cos(a) * 440 - 30, by = -940 + Math.sin(a) * 160, br = 60 + Q() * 40; ctx.moveTo(bx + br, by); ctx.arc(bx, by, br, 0, TAU); } ctx.fillStyle = leafL; ctx.fill();
  // aerial roots hanging from the crown
  ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const rx = -480 + i * 64 + (R() - .5) * 30, top = -760 + Math.abs(rx) * .25, len = 240 + R() * 380, sw = Math.sin(t * 1.4 + i) * 14;
    if (Math.abs(rx) < 160) continue;
    ctx.beginPath(); ctx.moveTo(rx, top); ctx.quadraticCurveTo(rx + sw, top + len * .5, rx + sw * 1.6, top + len);
    ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = bark; ctx.stroke();
  }
  // root flare on the ground
  ctx.fillStyle = 'rgba(0,0,0,.25)'; ellipse(ctx, 0, 6, 360, 34); ctx.fill();
  ctx.restore();
}
// side-view taxi facing right. o: wheel, lights, driver (face obj), drift, flip
function drawTaxi(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s); ctx.rotate(o.tilt || 0);
  const body = '#f5c518', lw = 6, bob = Math.sin(t * 14) * (o.bump == null ? 1.5 : o.bump);
  // headlight beam
  if (o.lights) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    path(ctx, [[300, -120], [300, -90], [1100, 40], [1100, -300]]);
    const g = ctx.createLinearGradient(300, 0, 1100, 0); g.addColorStop(0, `rgba(255,245,190,${.45 * o.lights})`); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  }
  ctx.translate(0, bob);
  // body
  const shape = () => { ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(-330, -140); ctx.quadraticCurveTo(-320, -170, -280, -175); ctx.lineTo(-190, -180); ctx.lineTo(-120, -280); ctx.quadraticCurveTo(-100, -300, -70, -300); ctx.lineTo(110, -300); ctx.quadraticCurveTo(140, -300, 160, -280); ctx.lineTo(230, -185); ctx.lineTo(300, -175); ctx.quadraticCurveTo(330, -170, 335, -130); ctx.lineTo(335, -40); ctx.quadraticCurveTo(335, -20, 310, -20); ctx.lineTo(-310, -20); ctx.quadraticCurveTo(-330, -20, -330, -40); ctx.closePath(); };
  // windows (interior)
  const win = (b = true) => { if (b) ctx.beginPath(); ctx.moveTo(-170, -190); ctx.lineTo(-108, -276); ctx.lineTo(10, -276); ctx.lineTo(10, -190); ctx.closePath(); ctx.moveTo(30, -190); ctx.lineTo(30, -276); ctx.lineTo(118, -276); ctx.quadraticCurveTo(138, -276, 150, -262); ctx.lineTo(205, -190); ctx.closePath(); };
  win(); ctx.fillStyle = '#1d2340'; ctx.fill();
  if (o.ghost) { ctx.save(); win(); ctx.clip(); o.ghost(ctx); ctx.restore(); }
  if (o.driver) { ctx.save(); win(); ctx.clip(); drawStick(ctx, Object.assign({ x: 110, y: 25, s: 300, shadow: false, hat: 'cap', hatCol: '#2f63c9', cols: PAL.blue, belt: false, arms: { L: [1.3, -1.2], R: [1.3, -1.2] } }, o.driver)); ctx.restore(); }
  ctx.save(); win(); ctx.clip(); ctx.fillStyle = 'rgba(180,210,255,.12)'; ctx.fillRect(-200, -300, 420, 120); ctx.restore();
  // body with window holes
  ctx.save(); shape(); win(false); ctx.fillStyle = body; ctx.fill('evenodd');
  ctx.beginPath(); ctx.rect(-400, -320, 800, 400); win(false); ctx.clip('evenodd');
  shape(); ctx.clip(); ctx.fillStyle = 'rgba(120,60,0,.18)'; ctx.fillRect(-400, -95, 800, 80);
  ctx.fillStyle = '#222'; for (let i = 0; i < 12; i++) { ctx.fillRect(-300 + i * 50, -112, 25, 14); ctx.fillRect(-275 + i * 50, -98, 25, 14); }
  ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-320, -170, 640, 8);
  ctx.restore();
  shape(); fillStroke(ctx, null, lw); win(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  line(ctx, 20, -190, 20, -60, 4);
  // roof sign
  rrect(ctx, -80, -350, 150, 50, 10); fillStroke(ctx, '#fffbe6', lw); text(ctx, 'TAXI', -5, -324, 34, '#c0392b', null, 0, 'Poppins', 700);
  // lights
  rrect(ctx, 318, -150, 22, 34, 8); fillStroke(ctx, o.lights ? '#fff7c2' : '#ddd', 4);
  rrect(ctx, -338, -150, 16, 30, 6); fillStroke(ctx, '#e0392f', 4);
  // bumpers
  rrect(ctx, 300, -50, 50, 22, 8); fillStroke(ctx, '#c9ccd4', 4); rrect(ctx, -350, -50, 50, 22, 8); fillStroke(ctx, '#c9ccd4', 4);
  ctx.restore();
  // wheels (not bobbing)
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (o.flip || 1), s);
  for (const wx of [-200, 205]) {
    circle(ctx, wx, -10, 62); fillStroke(ctx, '#23202a', lw); circle(ctx, wx, -10, 30); fillStroke(ctx, '#b9bec9', 5);
    ctx.save(); ctx.translate(wx, -10); ctx.rotate(o.wheel || 0); for (let k = 0; k < 4; k++) { ctx.rotate(TAU / 4); line(ctx, 0, 0, 0, 26, 5, '#6c7280'); } ctx.restore();
  }
  ctx.restore();
}
// the White Lady: stick rig in a gown, long hair, soft cold glow
const LADY = { cols: ['#fbfaff', '#fbfaff'], hat: 'none', belt: false, hair: 1, dress: 1, shadow: false };
function drawLady(ctx, o) {
  const float = Math.sin((o.t || 0) * 2) * .02;
  if (o.glow !== 0) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const s = o.s || 400;
    const g = ctx.createRadialGradient(o.x, o.y - s * .5, s * .05, o.x, o.y - s * .5, s * .9); g.addColorStop(0, `rgba(200,220,255,${.35 * (o.glow == null ? 1 : o.glow) * (o.alpha == null ? 1 : o.alpha)})`); g.addColorStop(1, 'rgba(160,190,255,0)');
    ctx.fillStyle = g; ctx.fillRect(o.x - s, o.y - s * 1.5, s * 2, s * 2); ctx.restore();
  }
  drawStick(ctx, Object.assign({}, LADY, { bob: float }, o));
}
// ---- newsroom ----
function drawNewsroom(ctx, t, o = {}) {
  const wall = o.wall || '#e8d9b0';
  ctx.fillStyle = wall; ctx.fillRect(-800, -600, 2700, 2600);
  ctx.fillStyle = 'rgba(120,80,40,.08)'; for (let x = -800; x < 1900; x += 90) ctx.fillRect(x, -600, 45, 2600);
  ctx.fillStyle = '#7c5a3c'; ctx.fillRect(-800, 1180, 2700, 40); // dado rail
  ctx.fillStyle = mix(wall, '#6a4a2c', .35); ctx.fillRect(-800, 1220, 2700, 1400);
  // window with night city
  if (o.window !== false) {
    const wx = o.winX || 760, wy = 250, ww = 340, wh = 420;
    rrect(ctx, wx - ww / 2 - 18, wy - 18, ww + 36, wh + 36, 8); fillStroke(ctx, '#8a5a34', 6);
    ctx.save(); rrect(ctx, wx - ww / 2, wy, ww, wh, 4); ctx.clip();
    const g = ctx.createLinearGradient(0, wy, 0, wy + wh); g.addColorStop(0, o.day ? '#7fc8f0' : '#1c2458'); g.addColorStop(1, o.day ? '#d8f0fb' : '#5a3f80'); ctx.fillStyle = g; ctx.fillRect(wx - ww, wy, ww * 2, wh);
    if (!o.day) { circle(ctx, wx + 90, wy + 90, 40); ctx.fillStyle = '#fff3c8'; ctx.fill(); }
    const R = rng(4); for (let i = 0; i < 7; i++) { const bw = 40 + R() * 50, bh = 90 + R() * 200, bx = wx - ww / 2 + i * 52; ctx.fillStyle = o.day ? '#7a8ca8' : '#141432'; ctx.fillRect(bx, wy + wh - bh, bw, bh); if (!o.day) { ctx.fillStyle = '#ffd86a'; for (let k = 0; k < 6; k++) if (R() > .5) ctx.fillRect(bx + 8 + (k % 2) * 18, wy + wh - bh + 14 + Math.floor(k / 2) * 30, 9, 12); } }
    ctx.restore();
    line(ctx, wx, wy, wx, wy + wh, 10, '#8a5a34'); line(ctx, wx - ww / 2, wy + wh / 2, wx + ww / 2, wy + wh / 2, 10, '#8a5a34');
  }
  // wall clock
  drawWallClock(ctx, o.clockX || 260, o.clockY || 330, 95, o.clock == null ? t : o.clock);
  // pinned clippings
  const R = rng(9);
  (o.pins || [[180, 640], [330, 700], [230, 820]]).forEach(([px, py], i) => {
    ctx.save(); ctx.translate(px, py); ctx.rotate((R() - .5) * .2); rrect(ctx, -70, -50, 140, 100, 4); fillStroke(ctx, '#fbf5e4', 4);
    for (let k = 0; k < 4; k++) line(ctx, -50, -24 + k * 18, 40 - (k % 2) * 30, -24 + k * 18, 5, '#b8ad96');
    circle(ctx, 0, -46, 9); fillStroke(ctx, '#e0392f', 3); ctx.restore();
  });
}
function drawWallClock(ctx, x, y, r, t) {
  circle(ctx, x, y, r + 14); fillStroke(ctx, '#7c5a3c', 6); circle(ctx, x, y, r); fillStroke(ctx, '#fffaf0', 5);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78, x + Math.sin(a) * r * .9, y - Math.cos(a) * r * .9, i % 3 ? 4 : 8); }
  const m = t * .9, h = m / 12;
  line(ctx, x, y, x + Math.sin(h * TAU) * r * .45, y - Math.cos(h * TAU) * r * .45, 10);
  line(ctx, x, y, x + Math.sin(m * TAU) * r * .7, y - Math.cos(m * TAU) * r * .7, 7);
  circle(ctx, x, y, 8); ctx.fillStyle = INK; ctx.fill();
}
function drawDesk(ctx, x, y, w, h = 300) {
  rrect(ctx, x - w / 2, y, w, 40, 8); fillStroke(ctx, '#9a6232', 6);
  ctx.fillStyle = 'rgba(255,230,190,.25)'; ctx.fillRect(x - w / 2 + 6, y + 6, w - 12, 8);
  rrect(ctx, x - w / 2 + 20, y + 40, w - 40, h, 6); fillStroke(ctx, '#83512a', 6);
  ctx.save(); rrect(ctx, x - w / 2 + 20, y + 40, w - 40, h, 6); ctx.clip(); ctx.fillStyle = 'rgba(30,10,0,.25)'; ctx.fillRect(x - w / 2, y + 40, w, 40); ctx.restore();
  for (let i = 0; i < 2; i++) { rrect(ctx, x + w * .1, y + 80 + i * 110, w * .3, 90, 6); fillStroke(ctx, '#9a6232', 5); circle(ctx, x + w * .25, y + 125 + i * 110, 10); fillStroke(ctx, '#e8c04a', 3); }
}
// typewriter; paper: 0..1 how much paper has rolled out; o.paperDraw(ctx, px, py, pw, ph) draws on the sheet
function drawTypewriter(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const pw = 230, ph = 40 + (o.paper || 0) * 300, carriage = o.carriage || 0;
  // paper
  ctx.save(); ctx.translate(carriage, 0);
  rrect(ctx, -pw / 2, -190 - ph, pw, ph + 30, 4); fillStroke(ctx, '#fffdf6', 5);
  if (o.paperDraw) { ctx.save(); rrect(ctx, -pw / 2, -190 - ph, pw, ph + 30, 4); ctx.clip(); o.paperDraw(ctx, -pw / 2, -190 - ph, pw, ph); ctx.restore(); }
  // platen
  rrect(ctx, -200, -205, 400, 46, 22); fillStroke(ctx, '#2d2a33', 6);
  circle(ctx, -215, -182, 22); fillStroke(ctx, '#c9ccd4', 5); circle(ctx, 215, -182, 22); fillStroke(ctx, '#c9ccd4', 5);
  line(ctx, -215, -182, -280, -230, 10); ctx.restore();
  // body
  ctx.beginPath(); ctx.moveTo(-230, -150); ctx.lineTo(230, -150); ctx.lineTo(270, 0); ctx.lineTo(-270, 0); ctx.closePath(); fillStroke(ctx, '#2f6e5a', 6);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-300, -150, 600, 14); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(80, -150, 300, 160); ctx.restore();
  // keys
  const press = o.typing ? Math.floor(t * 14) : -1;
  for (let r = 0; r < 3; r++) for (let k = 0; k < 9 - r; k++) {
    const kx = -180 + k * 42 + r * 20, ky = -110 + r * 36, down = (press >= 0 && (press * 7 + k * 3 + r) % 11 === 0) ? 5 : 0;
    circle(ctx, kx, ky + down, 15); fillStroke(ctx, '#f4efe2', 4);
  }
  rrect(ctx, -120, -20 - (o.typing && (press % 6 === 0) ? 3 : 0), 240, 18, 8); fillStroke(ctx, '#f4efe2', 4);
  ctx.restore();
}
function drawNewspaper(ctx, x, y, s, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const fl = o.flutter || 0, w = 420, h = 560;
  const pg = () => { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.quadraticCurveTo(0, -h / 2 - fl * 30, w / 2, -h / 2 + fl * 10); ctx.quadraticCurveTo(w / 2 + fl * 20, 0, w / 2 - fl * 10, h / 2); ctx.quadraticCurveTo(0, h / 2 + fl * 25, -w / 2, h / 2 - fl * 10); ctx.quadraticCurveTo(-w / 2 - fl * 15, 0, -w / 2, -h / 2); ctx.closePath(); };
  pg(); fillStroke(ctx, '#f4efe1', 6);
  ctx.save(); pg(); ctx.clip();
  text(ctx, o.mast || 'THE DAILY', 0, -h / 2 + 50, 40, '#2a2420', null, 0, 'Lora', 700);
  line(ctx, -w / 2 + 20, -h / 2 + 80, w / 2 - 20, -h / 2 + 80, 4, '#2a2420');
  text(ctx, o.head || 'WHITE LADY', 0, -h / 2 + 135, o.headSize || 66, '#1a1614', null, 0, 'Poppins', 700);
  if (o.head2) text(ctx, o.head2, 0, -h / 2 + 200, o.headSize || 66, '#1a1614', null, 0, 'Poppins', 700);
  // photo box with a tiny ghost
  const py = o.head2 ? 40 : 0;
  rrect(ctx, -w / 2 + 25, -h / 2 + 175 + py, 190, 170, 4); ctx.fillStyle = '#3c3848'; ctx.fill();
  drawLady(ctx, { x: -w / 2 + 120, y: -h / 2 + 335 + py, s: 160, glow: 0, face: o.ladyFace || { eyes: 'normal', mouth: 'flat' } });
  for (let k = 0; k < 7; k++) line(ctx, -w / 2 + 235, -h / 2 + 190 + py + k * 24, w / 2 - 25 - (k % 3) * 20, -h / 2 + 190 + py + k * 24, 6, '#b9b2a2');
  for (let k = 0; k < 6; k++) line(ctx, -w / 2 + 25, -h / 2 + 375 + py + k * 24, w / 2 - 25 - (k % 2) * 40, -h / 2 + 375 + py + k * 24, 6, '#b9b2a2');
  ctx.fillStyle = 'rgba(120,100,60,.1)'; ctx.fillRect(0, -h, w, h * 2);
  ctx.restore(); pg(); fillStroke(ctx, null, 6);
  ctx.restore();
}
function drawBubble(ctx, x, y, w, h, tx, ty, a = 1, thought = true) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a);
  if (thought) { for (let i = 1; i <= 3; i++) { const k = i / 4; circle(ctx, lerp(tx, x, k), lerp(ty, y + h / 2, k), 10 + i * 7); fillStroke(ctx, '#ffffff', 6); } }
  else { path(ctx, [[x - 40, y + h / 2 - 10], [x + 40, y + h / 2 - 10], [tx, ty]]); fillStroke(ctx, '#ffffff', 6); }
  rrect(ctx, x - w / 2, y - h / 2, w, h, 60); fillStroke(ctx, '#ffffff', 7);
  if (!thought) { ctx.fillStyle = '#fff'; ctx.fillRect(x - 34, y + h / 2 - 16, 68, 14); }
  ctx.restore();
}
function drawCabinet(ctx, x, y, s, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -620, 340, 620, 10); fillStroke(ctx, '#7d8a99', 6);
  ctx.save(); rrect(ctx, -170, -620, 340, 620, 10); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(60, -620, 200, 620); ctx.restore();
  for (let i = 0; i < 3; i++) {
    const dy = -590 + i * 200, out = i === 1 ? open : 0;
    if (out > 0) { // open drawer, perspective box
      path(ctx, [[-150, dy], [150, dy], [150 + out * 40, dy + 30 - out * 80], [-150 - out * 40, dy + 30 - out * 80]]); fillStroke(ctx, '#5e6976', 5);
      rrect(ctx, -150 - out * 40, dy + 30, 300 + out * 80, 160 + out * 20, 8); fillStroke(ctx, '#8d9aa9', 6);
      rrect(ctx, -40, dy + 90, 80, 26, 8); fillStroke(ctx, '#d8dde6', 4);
    } else {
      rrect(ctx, -150, dy, 300, 180, 8); fillStroke(ctx, '#8d9aa9', 5);
      rrect(ctx, -40, dy + 70, 80, 24, 8); fillStroke(ctx, '#d8dde6', 4); rrect(ctx, -50, dy + 22, 100, 34, 4); fillStroke(ctx, '#fbf5e4', 3);
    }
  }
  ctx.restore();
}
function drawFolder(ctx, x, y, s, rot, open = 0, label = 'WHITE LADY') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -260, -170, 520, 340, 12); fillStroke(ctx, '#e3b867', 6);
  rrect(ctx, -250, -200, 160, 50, 10); fillStroke(ctx, '#e3b867', 6); ctx.fillStyle = '#e3b867'; ctx.fillRect(-244, -172, 148, 14);
  if (open > 0) { ctx.save(); ctx.scale(1, 1 - open * 1.9); rrect(ctx, -260, -170, 520, 340, 12); ctx.restore(); }
  // front flap
  ctx.save(); ctx.translate(0, 170); ctx.scale(1, 1 - open * 1.85);
  rrect(ctx, -260, -330, 520, 330, 12); fillStroke(ctx, '#efc679', 6);
  if (open < .5) { rrect(ctx, -170, -230, 340, 90, 8); fillStroke(ctx, '#fffaf0', 4); text(ctx, label, 0, -185, 50, '#4a2614', null, 0, 'Poppins', 700); }
  ctx.restore();
  ctx.restore();
}
function drawBulb(ctx, x, y, r, on = 1) {
  if (on > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, r * .2, x, y, r * 3); g.addColorStop(0, `rgba(255,240,150,${.7 * on})`); g.addColorStop(1, 'rgba(255,220,100,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); ctx.restore(); }
  circle(ctx, x, y, r); fillStroke(ctx, mix('#f2f2f2', '#ffe86a', on), r * .1);
  rrect(ctx, x - r * .45, y + r * .8, r * .9, r * .5, r * .1); fillStroke(ctx, '#a8adb8', r * .08);
  ctx.beginPath(); ctx.moveTo(x - r * .25, y + r * .5); ctx.lineTo(x - r * .1, y); ctx.lineTo(x + r * .1, y + r * .3); ctx.lineTo(x + r * .25, y - r * .1); ctx.lineWidth = r * .08; ctx.strokeStyle = INK; ctx.stroke();
  if (on > .5) for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(ctx, x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35, x + Math.cos(a) * r * 1.75, y + Math.sin(a) * r * 1.75, r * .12); }
}
function drawMoth(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const f = Math.abs(Math.sin(t * 30));
  for (const sd of [-1, 1]) { ellipse(ctx, sd * 26 * (.4 + f * .6), -6, 26 * (.4 + f * .6), 20, sd * .3); fillStroke(ctx, '#c9b79a', 4); }
  ellipse(ctx, 0, 0, 8, 20); fillStroke(ctx, '#8a7458', 4);
  ctx.restore();
}
function drawCandle(ctx, x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -110, 4, 0, -110, 120); g.addColorStop(0, 'rgba(255,200,90,.6)'); g.addColorStop(1, 'rgba(255,160,60,0)'); ctx.fillStyle = g; ctx.fillRect(-130, -240, 260, 260); ctx.restore();
  rrect(ctx, -22, -90, 44, 90, 6); fillStroke(ctx, '#fbf5e4', 5);
  const fl = Math.sin(t * 19) * 3;
  ctx.beginPath(); ctx.moveTo(0, -95); ctx.quadraticCurveTo(18, -110, fl, -140); ctx.quadraticCurveTo(-18, -110, 0, -95); fillStroke(ctx, '#ffcf4a', 4);
  ctx.restore();
}
function drawBooks(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  [['#2f63c9', 0, 0, 220], ['#e0392f', 10, -44, 200], ['#3fa35b', -6, -88, 210]].forEach(([c, dx, dy, w]) => { rrect(ctx, -w / 2 + dx, dy - 44, w, 44, 8); fillStroke(ctx, c, 5); ctx.fillStyle = '#fbf5e4'; ctx.fillRect(w / 2 + dx - 26, dy - 38, 18, 32); });
  ctx.restore();
}
function qmark(ctx, x, y, size, a = 1, rot = 0) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.rotate(rot); text(ctx, '?', 0, 0, size, '#ffe14d', INK, size * .14, 'Poppins', 700); ctx.restore(); }
