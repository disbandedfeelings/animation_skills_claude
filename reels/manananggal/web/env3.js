// ---------- Filipino mythology series: shared scenery and props ----------
function drawDaySky(ctx, top = '#4aaeea', bot = '#d8f1fb', y0 = -400, y1 = 1200) { drawSky(ctx, top, bot, y0, y1); }
function drawHills(ctx, base, t, cols = ['#5fae5a', '#3f8f4c'], tint = 0, seed = 3) {
  const R = rng(seed);
  cols.forEach((c, k) => {
    const y = base - 140 + k * 90; ctx.beginPath(); ctx.moveTo(-1600, y + 900);
    for (let x = -1600; x <= 2700; x += 120) ctx.lineTo(x, y - Math.sin(x * .004 + k * 2 + seed) * 90 - R() * 25);
    ctx.lineTo(2700, y + 900); ctx.closePath(); fillStroke(ctx, mix(c, '#0d1020', tint), 6);
  });
}
function drawPalm(ctx, x, base, h, t, tint = 0, lean = .1) {
  const tx = x + h * lean, ty = base - h, sw = Math.sin(t * 1.3 + x) * 10;
  ctx.beginPath(); ctx.moveTo(x - 18, base); ctx.quadraticCurveTo(x + h * lean * .2 - 12, base - h * .5, tx - 8, ty); ctx.lineTo(tx + 8, ty); ctx.quadraticCurveTo(x + h * lean * .2 + 12, base - h * .5, x + 18, base); ctx.closePath();
  fillStroke(ctx, mix('#a87b4f', '#0d0f1c', tint), 5);
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .55, L = 170 + (i % 2) * 40, ex = tx + Math.cos(a) * L + sw, ey = ty + Math.sin(a) * L * .55 + 60 + Math.abs(i - 3) * 22;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo((tx + ex) / 2, Math.min(ty, ey) - 50, ex, ey); ctx.quadraticCurveTo((tx + ex) / 2, Math.min(ty, ey) - 10, tx, ty + 6); ctx.closePath(); fillStroke(ctx, mix(i % 2 ? '#3f9a4a' : '#56b25c', '#0b1418', tint), 5); }
  for (let i = 0; i < 3; i++) { circle(ctx, tx - 14 + i * 14, ty + 14 + (i % 2) * 8, 13); fillStroke(ctx, mix('#7a5a2a', '#0b0b12', tint), 4); }
}
function drawBush(ctx, x, base, s, tint = 0, seed = 1) {
  const R = rng(seed); ctx.beginPath(); for (let i = 0; i < 5; i++) { const bx = x + (i - 2) * 40 * s, br = (45 + R() * 25) * s; ctx.moveTo(bx + br, base - br * .6); ctx.arc(bx, base - br * .6, br, 0, TAU); }
  ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = mix('#4aa356', '#0b1418', tint); ctx.fill();
}
function drawJungle(ctx, base, t, tint = 0) {
  drawHills(ctx, base, t, ['#6dbb63', '#4b9a50'], tint);
  [[-60, 520], [180, 430], [820, 560], [1040, 470]].forEach(([x, h], i) => drawPalm(ctx, x, base + 40, h, t, tint, i % 2 ? -.12 : .12));
}
// bahay kubo on stilts
function drawNipaHut(ctx, x, base, s, tint = 0, lit = 0) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  for (const sx of [-150, -50, 50, 150]) { rrect(ctx, sx - 10, -130, 20, 130, 4); fillStroke(ctx, mix('#8a5a30', '#0d0d16', tint), 5); }
  rrect(ctx, -190, -330, 380, 210, 6); fillStroke(ctx, mix('#d8b46a', '#121220', tint), 6);
  ctx.save(); rrect(ctx, -190, -330, 380, 210, 6); ctx.clip(); ctx.strokeStyle = mix('#b08a46', '#0b0b14', tint); ctx.lineWidth = 3; for (let i = -180; i < 190; i += 22) { ctx.beginPath(); ctx.moveTo(i, -330); ctx.lineTo(i + 30, -120); ctx.stroke(); } ctx.restore();
  rrect(ctx, -60, -290, 120, 100, 6); fillStroke(ctx, lit ? mix('#3a2a20', '#ffcf6a', lit) : mix('#3a2a20', '#08080e', tint), 6);
  line(ctx, 0, -290, 0, -190, 5); line(ctx, -60, -240, 60, -240, 5);
  path(ctx, [[-250, -310], [0, -520], [250, -310]]); fillStroke(ctx, mix('#b98d4e', '#0f0f1a', tint), 6);
  ctx.save(); path(ctx, [[-250, -310], [0, -520], [250, -310]]); ctx.clip(); ctx.strokeStyle = mix('#8a6430', '#08080e', tint); ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(-250 + i * 60, -310); ctx.lineTo(-220 + i * 56, -400); ctx.stroke(); } ctx.restore();
  rrect(ctx, -60, -130, 120, 16, 3); fillStroke(ctx, mix('#8a5a30', '#0d0d16', tint), 4);
  for (let k = 0; k < 4; k++) line(ctx, 140 + k * 8, -10 - k * 30, 170 + k * 8, -10 - k * 30, 5); line(ctx, 140, 0, 170, -120, 5); line(ctx, 170, 0, 200, -120, 5);
  ctx.restore();
}
function drawSeaNight(ctx, horizon, t, tint = 0) {
  drawSea(ctx, horizon, t, 2600, [mix('#3d4f9a', '#0b0f2a', tint), mix('#22336f', '#070a1c', tint), mix('#141f4a', '#04060f', tint)]);
}
// rain streaks, a = density 0..1
function drawRain(ctx, t, a = 1, col = 'rgba(200,225,255,.7)') {
  if (a <= 0) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round';
  const R = rng(9); const n = Math.floor(90 * a);
  for (let i = 0; i < n; i++) { const x = R() * 1300 - 100, sp = 1500 + R() * 600, y = ((R() * 2200 + t * sp) % 2200) - 150; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 46); ctx.stroke(); }
  ctx.restore();
}
function drawRainbow(ctx, x, y, r, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  ['#e0392f', '#f28a2a', '#f2d14a', '#4fbf5c', '#3a8fe0', '#7a4bc4'].forEach((c, i) => { ctx.beginPath(); ctx.arc(x, y, r - i * 26, Math.PI, 0); ctx.lineWidth = 26; ctx.strokeStyle = c; ctx.stroke(); });
  ctx.restore();
}
function drawGround(ctx, top, col = '#7cc36a', tint = 0) { ctx.fillStyle = mix(col, '#0b1218', tint); ctx.fillRect(-1600, top, 4300, 3000); line(ctx, -1600, top, 2700, top, 6); }
function drawPath(ctx, top, x0, x1, tint = 0) { path(ctx, [[x0 - 40, top], [x0 + 40, top], [x1 + 260, top + 900], [x1 - 260, top + 900]]); fillStroke(ctx, mix('#d9b98a', '#14121c', tint), 5); }
// ---- creatures ----
const TIK = { horse: true, horseCol: '#7a4a2e', cols: ['#5a3a28', '#5a3a28'], legLen: 1.7, armLen: 1.6, belt: false, hat: 'none' };
// the Bakunawa: thick serpent along a polyline of points [[x,y],...], head at the last point
function drawSerpent(ctx, pts, t, o = {}) {
  const w = o.w || 90, col = o.col || '#2f8f7a', belly = o.belly || '#f2d98a', open = o.open || 0;
  const sm = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  sm(); ctx.lineWidth = w + 14; ctx.strokeStyle = INK; ctx.stroke();
  sm(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  sm(); ctx.lineWidth = w * .35; ctx.strokeStyle = belly; ctx.setLineDash([w * .3, w * .12]); ctx.stroke(); ctx.setLineDash([]);
  sm(); ctx.lineWidth = w * .12; ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.stroke();
  // fins along the back
  for (let i = 1; i < pts.length - 1; i += 2) { const [x, y] = pts[i]; path(ctx, [[x - 30, y - w * .4], [x, y - w * .95], [x + 30, y - w * .4]]); fillStroke(ctx, o.fin || '#e0503a', 5); }
  // head
  const [hx, hy] = pts[pts.length - 1], [px, py] = pts[pts.length - 2];
  const ang = Math.atan2(hy - py, hx - px);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); const s = w / 90;
  ctx.scale(s, Math.cos(ang) < 0 ? -s : s);
  // lower jaw
  ctx.save(); ctx.rotate(open * .55);
  ctx.beginPath(); ctx.moveTo(-40, 10); ctx.lineTo(150, 18); ctx.quadraticCurveTo(160, 40, 140, 50); ctx.lineTo(-30, 55); ctx.closePath(); fillStroke(ctx, col, 7);
  for (let i = 0; i < 5; i++) { path(ctx, [[10 + i * 28, 18], [22 + i * 28, 2], [34 + i * 28, 18]]); fillStroke(ctx, '#fffbe8', 4); }
  ctx.restore();
  if (open > .05) { ctx.save(); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(160, -10); ctx.lineTo(Math.cos(open * .55) * 150, Math.sin(open * .55) * 150 + 18); ctx.closePath(); ctx.fillStyle = '#5a1420'; ctx.fill(); ctx.restore(); }
  // upper head
  ctx.save(); ctx.rotate(-open * .35);
  ctx.beginPath(); ctx.moveTo(-70, -60); ctx.quadraticCurveTo(40, -95, 170, -20); ctx.quadraticCurveTo(185, 0, 165, 12); ctx.lineTo(-40, 15); ctx.quadraticCurveTo(-90, -10, -70, -60); ctx.closePath(); fillStroke(ctx, col, 7);
  for (let i = 0; i < 5; i++) { path(ctx, [[20 + i * 28, 10], [32 + i * 28, 28], [44 + i * 28, 10]]); fillStroke(ctx, '#fffbe8', 4); }
  // horn + whiskers
  path(ctx, [[110, -45], [150, -120], [140, -38]]); fillStroke(ctx, '#f2d98a', 6);
  ctx.beginPath(); ctx.moveTo(160, -5); ctx.quadraticCurveTo(220, -40 + Math.sin(t * 3) * 15, 260, 10); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  // eye
  const er = o.eyeWide ? 30 : 24; circle(ctx, 20, -45, er); fillStroke(ctx, '#ffe14d', 6); ellipse(ctx, 24 + (o.look || 0) * 8, -45, 7, er * .75); ctx.fillStyle = INK; ctx.fill();
  if (o.brow) { line(ctx, -10, -75 + (o.brow > 0 ? 0 : 10), 50, -80 - (o.brow > 0 ? 10 : 0), 9); }
  ctx.restore(); ctx.restore();
}
function drawMoonCute(ctx, x, y, r, t, face = 'smile', glow = 1) {
  if (glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, r * .5, x, y, r * 2.6); g.addColorStop(0, `rgba(255,245,200,${.4 * glow})`); g.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); ctx.restore(); }
  circle(ctx, x, y, r); fillStroke(ctx, '#fff3c4', Math.max(3, r * .07));
  ctx.save(); circle(ctx, x, y, r); ctx.clip(); circle(ctx, x + r * .3, y + r * .25, r * .9); ctx.fillStyle = 'rgba(220,180,100,.18)'; ctx.fill(); ctx.restore();
  if (!face) return;
  const s = r / 100; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (face === 'scared') { for (const sd of [-1, 1]) { circle(ctx, sd * 32, -12, 15); fillStroke(ctx, '#fff', 4); circle(ctx, sd * 32, -12, 5); ctx.fillStyle = INK; ctx.fill(); } ellipse(ctx, 0, 35, 14, 18); fillStroke(ctx, '#5a1e24', 4); }
  else if (face === 'sleepy') { for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 32, -10, 14, .2, Math.PI - .2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } ctx.beginPath(); ctx.arc(0, 25, 16, .4, Math.PI - .4); ctx.stroke(); }
  else { for (const sd of [-1, 1]) { circle(ctx, sd * 32, -12, 9); ctx.fillStyle = INK; ctx.fill(); } ctx.beginPath(); ctx.arc(0, 15, 28, .4, Math.PI - .4); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ellipse(ctx, -50, 22, 12, 7); ellipse(ctx, 50, 22, 12, 7); ctx.fillStyle = 'rgba(240,120,120,.4)'; ctx.fill(); }
  ctx.restore();
}
function drawGong(ctx, x, y, r, t, hit = 0) {
  const sh = hit > 0 ? Math.sin(t * 60) * hit * 6 : 0;
  line(ctx, x - r * .7, y - r * 1.3, x - r * .4, y - r * .9, 5); line(ctx, x + r * .7, y - r * 1.3, x + r * .4, y - r * .9, 5);
  circle(ctx, x + sh, y, r); fillStroke(ctx, '#d9a63a', r * .08); circle(ctx, x + sh, y, r * .6); fillStroke(ctx, '#e8bf55', r * .05); circle(ctx, x + sh, y, r * .25); fillStroke(ctx, '#c08a28', r * .05);
  if (hit > .2) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x, y, r * (1.2 + i * .25 + (1 - hit) * .4), -.6, .6); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(255,230,120,${hit})`; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, r * (1.2 + i * .25 + (1 - hit) * .4), Math.PI - .6, Math.PI + .6); ctx.stroke(); }
}
function noteMarks(ctx, x, y, s, t, a = 1, seed = 1) { if (a <= 0) return; const R = rng(seed); ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const k = (t * 1.4 + i / 3) % 1, nx = x + (R() - .5) * 120 * s + Math.sin(t * 4 + i) * 20, ny = y - k * 160 * s; ctx.save(); ctx.globalAlpha = a * (1 - k); text(ctx, i % 2 ? '♪' : '♫', nx, ny, 60 * s, '#ffe14d', INK, 6 * s, 'Lora', 700); ctx.restore(); } ctx.restore(); }
function drawBatWings(ctx, x, y, span, flap, col = '#3a2a4a') {
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(x, y); ctx.scale(sd, 1); ctx.rotate(-flap * .5);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(span * .45, -span * .35); ctx.lineTo(span, -span * .15);
    ctx.quadraticCurveTo(span * .85, span * .05, span * .78, span * .2); ctx.quadraticCurveTo(span * .62, span * .08, span * .52, span * .22); ctx.quadraticCurveTo(span * .38, span * .1, span * .26, span * .24); ctx.quadraticCurveTo(span * .15, span * .1, 0, span * .12); ctx.closePath();
    fillStroke(ctx, col, Math.max(4, span * .02));
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = span * .012; for (const k of [.52, .78, 1]) { ctx.beginPath(); ctx.moveTo(span * .45, -span * .35); ctx.lineTo(span * k * (k === 1 ? 1 : .98), k === 1 ? -span * .15 : span * .2); ctx.stroke(); }
    ctx.restore();
  }
}
function drawMound(ctx, x, base, s, t, o = {}) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  const sq = o.squash || 1;
  ctx.beginPath(); ctx.moveTo(-200, 0); ctx.quadraticCurveTo(-150, -40 * sq, -90, -150 * sq); ctx.quadraticCurveTo(-40, -240 * sq, 0, -245 * sq); ctx.quadraticCurveTo(40, -240 * sq, 90, -150 * sq); ctx.quadraticCurveTo(150, -40 * sq, 200, 0); ctx.closePath();
  fillStroke(ctx, o.col || '#b9773e', 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(60,20,0,.2)'; ctx.fillRect(30, -300, 200, 300); const R = rng(4); for (let i = 0; i < 26; i++) { circle(ctx, -170 + R() * 340, -R() * 220 * sq, 4 + R() * 6); ctx.fillStyle = 'rgba(80,40,10,.35)'; ctx.fill(); } ctx.restore();
  // little door
  if (o.door != null) { ctx.save(); ctx.translate(0, -2); rrect(ctx, -32, -86, 64, 86, [32, 32, 0, 0]); fillStroke(ctx, '#2a1a10', 6); if (o.door > 0) { ctx.save(); ctx.translate(-32, 0); ctx.scale(1 - o.door * .9, 1); rrect(ctx, 0, -86, 64, 86, [32, 32, 0, 0]); fillStroke(ctx, '#7a4a24', 5); circle(ctx, 50, -40, 5); ctx.fillStyle = '#e8c04a'; ctx.fill(); ctx.restore(); } else { rrect(ctx, -32, -86, 64, 86, [32, 32, 0, 0]); fillStroke(ctx, '#7a4a24', 5); circle(ctx, 18, -40, 5); ctx.fillStyle = '#e8c04a'; ctx.fill(); } ctx.restore(); }
  // ants
  if (o.ants) for (let i = 0; i < 6; i++) { const k = ((t * .25 + i / 6) % 1), ax = -170 + k * 340, ay = -Math.sin(k * Math.PI) * 220 * sq * .9; ctx.save(); ctx.translate(ax, ay); for (let j = 0; j < 3; j++) { circle(ctx, j * 9 - 9, 0, 5); ctx.fillStyle = INK; ctx.fill(); } ctx.restore(); }
  ctx.restore();
}
function drawSaltShaker(ctx, x, y, s, rot = 0, label = 'SALT') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -55, -150, 110, 150, 22); fillStroke(ctx, '#e9f4fb', 6);
  ctx.save(); rrect(ctx, -55, -150, 110, 150, 22); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(-55, -90, 110, 90); ctx.fillStyle = 'rgba(80,120,160,.15)'; ctx.fillRect(15, -150, 60, 150); ctx.restore();
  rrect(ctx, -55, -150, 110, 150, 22); fillStroke(ctx, null, 6);
  ctx.beginPath(); ctx.moveTo(-50, -150); ctx.quadraticCurveTo(0, -215, 50, -150); ctx.closePath(); fillStroke(ctx, '#c9ccd4', 6);
  for (let i = -1; i <= 1; i++) { circle(ctx, i * 16, -170, 4); ctx.fillStyle = INK; ctx.fill(); }
  if (label) { rrect(ctx, -42, -70, 84, 36, 6); fillStroke(ctx, '#e0392f', 4); text(ctx, label, 0, -51, 22, '#fff', null, 0, 'Poppins', 700); }
  ctx.restore();
}
function drawGarlic(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -110); ctx.quadraticCurveTo(-20, -60, -70, -40); ctx.quadraticCurveTo(-95, 10, -50, 35); ctx.quadraticCurveTo(0, 50, 50, 35); ctx.quadraticCurveTo(95, 10, 70, -40); ctx.quadraticCurveTo(20, -60, 0, -110); ctx.closePath(); fillStroke(ctx, '#f7f1e3', 6);
  ctx.strokeStyle = 'rgba(170,140,170,.6)'; ctx.lineWidth = 4; for (const k of [-35, 0, 35]) { ctx.beginPath(); ctx.moveTo(k * .3, -70); ctx.quadraticCurveTo(k, -10, k * .8, 35); ctx.stroke(); }
  for (let i = -2; i <= 2; i++) line(ctx, i * 8, 38, i * 10, 52, 3, '#c9b98a');
  ctx.restore();
}
function sprinkle(ctx, x, y, t, a = 1, col = '#ffffff', n = 18, spread = 120, seed = 2) {
  if (a <= 0) return; const R = rng(seed); ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) { const k = (t * 1.6 + R()) % 1, px = x + (R() - .5) * spread * k, py = y + k * 260; rrect(ctx, px - 5, py - 5, 10, 10, 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(30,20,30,.5)'; ctx.stroke(); }
  ctx.restore();
}
function drawSunRise(ctx, x, y, r, t, k = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, r * .3, x, y, r * 6); g.addColorStop(0, `rgba(255,200,120,${.8 * k})`); g.addColorStop(1, 'rgba(255,140,80,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 6, y - r * 6, r * 12, r * 12); ctx.restore();
  drawSun(ctx, x, y, r, t, k);
}
function drawBasin(ctx, x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 200, 60); fillStroke(ctx, '#9ab8d0', 7);
  ellipse(ctx, 0, 4, 170, 44); ctx.fillStyle = '#5f9fd0'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 3; for (let i = 1; i < 3; i++) { ellipse(ctx, 0, 4, 60 * i + Math.sin(t * 3) * 5, 15 * i); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-200, 0); ctx.quadraticCurveTo(-190, 110, 0, 120); ctx.quadraticCurveTo(190, 110, 200, 0); fillStroke(ctx, '#b8cfe0', 7);
  if (o.wax > 0) { const w = o.wax; ctx.save(); ctx.globalAlpha = clamp(w * 2); ctx.translate(-10, 4); ctx.scale(w, w);
    // wax blob shaped like a tiny bearded man
    ctx.beginPath(); ctx.arc(0, -10, 22, 0, TAU); ctx.moveTo(-20, 5); ctx.quadraticCurveTo(0, 45, 20, 5); ctx.moveTo(-30, 30); ctx.quadraticCurveTo(-45, 5, -20, 18); ctx.moveTo(30, 30); ctx.quadraticCurveTo(45, 5, 20, 18);
    fillStroke(ctx, '#fff4c8', 4); ctx.restore(); }
  ctx.restore();
}
function drawFoodPlate(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ellipse(ctx, 0, 0, 120, 34); fillStroke(ctx, '#ffffff', 6);
  ctx.beginPath(); ctx.ellipse(0, -10, 80, 50, 0, Math.PI, 0); fillStroke(ctx, '#fffaf0', 6); for (let i = 0; i < 9; i++) { circle(ctx, -60 + i * 15, -20 - (i % 3) * 12, 6); ctx.fillStyle = '#efe6d0'; ctx.fill(); }
  // a little egg and a banana leaf
  ellipse(ctx, 70, -22, 28, 18, -.3); fillStroke(ctx, '#f6e2c0', 5);
  ctx.restore();
}
