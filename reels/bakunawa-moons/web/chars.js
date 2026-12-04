// ---------- stick figure character ----------
const HEAD = '#f6f2ea', HEAD_SH = '#dcd5ca';
const PAL = {
  red: ['#e0392f', '#f6f1e8'], blue: ['#2f63c9', '#f6f1e8'], yellow: ['#f2b52a', '#f2b52a'],
  green: ['#3fa35b', '#3fa35b'], navy: ['#2a3f8f', '#f6f1e8'], purple: ['#7a4bc4', '#7a4bc4'],
};
function limbPts(ox, oy, side, a1, a2, l1, l2) {
  const ex = ox + side * Math.sin(a1) * l1, ey = oy + Math.cos(a1) * l1;
  const b = a1 + a2; const hx = ex + side * Math.sin(b) * l2, hy = ey + Math.cos(b) * l2;
  return [[ox, oy], [ex, ey], [hx, hy], b];
}
function drawStick(ctx, o) {
  const s = o.s || 400, flip = o.flip || 1;
  const sil = o.sil; // silhouette colour or undefined
  const lw = .017, limbW = .028;
  const ink = sil || INK;
  const bounce = o.bob || 0;
  ctx.save();
  ctx.translate(o.x, o.y);
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  // contact shadow
  if (o.shadow !== false && !sil) {
    ctx.save(); ctx.scale(s, s); ellipse(ctx, 0, 0, .2 * (o.shadowScale || 1), .035 * (o.shadowScale || 1)); ctx.fillStyle = 'rgba(40,20,30,.22)'; ctx.fill(); ctx.restore();
  }
  ctx.scale(s * flip, s * (o.squash || 1)); ctx.scale(1, 1);
  ctx.rotate(o.lean || 0);
  ctx.translate(0, bounce);
  const LL = o.legLen || 1; if (LL !== 1) ctx.translate(0, -(LL - 1) * .31);
  const part = o.part; // 'upper' | 'lower' (manananggal)
  const legs = o.legs || { L: [.12, -.05], R: [.12, -.05] };
  const arms = o.arms || { L: [.35, -.15], R: [.35, -.15] };
  const hipY = -.3, shY = -.535;
  // long hair hangs behind the body
  if (o.hair && !sil && part !== 'lower') drawHairBack(ctx, o.hair, o.t || 0);
  // floating gown replaces the legs
  if (o.dress) drawGown(ctx, o.dress, o.t || 0);
  // legs
  const legP = {};
  if (!o.dress && part !== 'upper') for (const [k, side] of [['L', -1], ['R', 1]]) {
    const [a1, a2] = legs[k];
    const p = o.legPts ? o.legPts[k].map(q => [q[0] * (k === 'L' ? -1 : 1), q[1]]) : limbPts(side * .055, hipY, side, a1, a2, .155 * LL, .155 * LL); legP[k] = p;
    ctx.beginPath(); ctx.moveTo(...p[0]); ctx.lineTo(...p[1]); ctx.lineTo(...p[2]);
    ctx.lineWidth = limbW; ctx.strokeStyle = ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    ellipse(ctx, p[2][0] + side * .022, p[2][1] + .004, .042, .022, 0); ctx.fillStyle = ink; ctx.fill();
  }
  // torso (bean)
  const tw = .25, tTop = -.62, tBot = -.27;
  const torso = () => { ctx.beginPath(); ctx.roundRect(-tw / 2, tTop, tw, tBot - tTop, [.1, .1, .12, .12]); };
  const cols = o.cols || PAL.red;
  if (part) { ctx.save(); ctx.beginPath(); if (part === 'upper') ctx.rect(-1, -2, 2, 1.63); else ctx.rect(-1, -.37, 2, 1); ctx.clip(); }
  if (sil) { torso(); ctx.fillStyle = sil; ctx.fill(); }
  else {
    torso(); ctx.fillStyle = cols[0]; ctx.fill();
    if (cols[1] !== cols[0]) {
      ctx.save(); torso(); ctx.clip(); ctx.fillStyle = cols[1];
      for (let i = 0; i < 6; i++) ctx.fillRect(-tw, tTop + .035 + i * .07, tw * 2, .035);
      ctx.restore();
    }
    if (o.vest) { ctx.save(); torso(); ctx.clip(); ctx.fillStyle = o.vest; ctx.fillRect(-tw / 2 - .01, tTop, .07, 1); ctx.fillRect(tw / 2 - .06, tTop, .07, 1); ctx.restore(); }
    if (o.belt !== false) { ctx.save(); torso(); ctx.clip(); ctx.fillStyle = '#4a2c1c'; ctx.fillRect(-tw, -.34, tw * 2, .035); ctx.fillStyle = '#e8c04a'; ctx.fillRect(-.022, -.343, .044, .041); ctx.restore(); }
    shadeShape(ctx, torso, 1, .18, .38, [-tw / 2, tTop, tw, tBot - tTop]);
    torso(); fillStroke(ctx, null, lw);
  }
  if (part) { ctx.restore(); drawMist(ctx, part, o.t || 0); if (part === 'lower') { ctx.restore(); return; } }
  // arms
  const handP = {};
  for (const [k, side] of [['L', -1], ['R', 1]]) {
    const al = o.armLen || 1;
    let a1, a2;
    if (arms[k].ik) [a1, a2] = ik(side, side * .1, shY, arms[k].ik[0], arms[k].ik[1], .14 * al, .13 * al, arms[k].bend || 1);
    else [a1, a2] = arms[k];
    const p = limbPts(side * .1, shY, side, a1, a2, .14 * al, .13 * al); handP[k] = p;
    if (o.propBehind) o.propBehind(ctx, k, p[2], p[3], side);
    ctx.beginPath(); ctx.moveTo(...p[0]); ctx.lineTo(...p[1]); ctx.lineTo(...p[2]);
    ctx.lineWidth = limbW; ctx.strokeStyle = ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
    if (o.prop) o.prop(ctx, k, p[2], p[3], side);
    circle(ctx, p[2][0], p[2][1], .03); ctx.fillStyle = ink; ctx.fill();
  }
  // head
  const hr = .19, hx = 0, hy = -.765;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(o.headTilt || 0); ctx.translate(-hx, -hy);
  if (o.horse) { if (o.veil && !sil) drawVeil(ctx, hx, hy - .04, hr * 1.2, o.t || 0); drawHorseHead(ctx, hx, hy, hr, o, sil); if (o.bow && !sil) drawBowTie(ctx, 0, -.6); ctx.restore(); ctx.restore(); return; }
  if (o.veil && !sil) drawVeil(ctx, hx, hy, hr, o.t || 0);
  if (sil) { circle(ctx, hx, hy, hr); ctx.fillStyle = sil; ctx.fill(); }
  else {
    circle(ctx, hx, hy, hr); ctx.fillStyle = HEAD; ctx.fill();
    ctx.save(); circle(ctx, hx, hy, hr); ctx.clip(); circle(ctx, hx - .05, hy - .045, hr * 1.02); ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.beginPath(); ctx.arc(hx, hy, hr + .01, 0, TAU); ctx.arc(hx - .045, hy - .04, hr * 1.0, 0, TAU, true); ctx.fillStyle = HEAD_SH; ctx.fill(); ctx.restore();
    if (o.blush) { ellipse(ctx, hx - .1, hy + .06, .035, .02); ellipse(ctx, hx + .1, hy + .06, .035, .02); ctx.fillStyle = 'rgba(240,120,120,.35)'; ctx.fill(); }
  }
  // hat
  const hat = o.hat || 'bandana';
  if (!sil) {
    if (hat === 'bandana') drawBandana(ctx, hx, hy, hr, o.hatCol || '#d8312b', o.dotCol || '#fff', lw);
    else if (hat === 'sailor') drawSailorHat(ctx, hx, hy, hr, lw);
    else if (hat === 'captain') drawCaptainHat(ctx, hx, hy, hr, lw);
  }
  if (!sil) { circle(ctx, hx, hy, hr); fillStroke(ctx, null, lw); }
  if (!sil) {
    if (hat === 'fedora') drawFedora(ctx, hx, hy, hr, lw, o.hatCol || '#6b5a48', o.press !== false);
    else if (hat === 'visor') drawVisor(ctx, hx, hy, hr, lw);
    else if (hat === 'cap') drawCap(ctx, hx, hy, hr, lw, o.hatCol || '#2f63c9');
    else if (hat === 'helmet') drawHelmet(ctx, hx, hy, hr, lw, o.hatCol || '#5b6b3a');
    else if (hat === 'salakot') drawSalakot(ctx, hx, hy, hr, lw, o.hatCol || '#d9b26a');
    if (o.hair) drawBangs(ctx, hx, hy, hr, lw);
  }
  // face
  drawFace(ctx, hx, hy, hr, o.face || {}, o, sil);
  if (o.beard && !sil) drawBeard(ctx, hx, hy, hr, lw, o.t || 0);
  if (o.glasses && !sil) drawShades(ctx, hx, hy, hr);
  ctx.restore();
  ctx.restore();
}
function drawBandana(ctx, hx, hy, hr, col, dot, lw) {
  const cut = hy - hr * .18;
  const shape = () => {
    ctx.beginPath(); ctx.arc(hx, hy, hr + .006, Math.PI + .52, -.52 + 0);
    ctx.quadraticCurveTo(hx + hr * .2, cut + .05, hx, cut + .03);
    ctx.quadraticCurveTo(hx - hr * .5, cut + .02, hx - hr * .86, cut + .02); ctx.closePath();
  };
  // knot tails (left side)
  ctx.beginPath(); ctx.moveTo(hx - hr * .85, cut - .01); ctx.quadraticCurveTo(hx - hr * 1.35, cut + .02, hx - hr * 1.32, cut + .12); ctx.lineTo(hx - hr * 1.12, cut + .05); ctx.closePath(); fillStroke(ctx, col, lw);
  ctx.beginPath(); ctx.moveTo(hx - hr * .85, cut - .01); ctx.quadraticCurveTo(hx - hr * 1.45, cut - .06, hx - hr * 1.5, cut + .03); ctx.lineTo(hx - hr * 1.2, cut + .01); ctx.closePath(); fillStroke(ctx, col, lw);
  shape(); ctx.fillStyle = col; ctx.fill();
  ctx.save(); shape(); ctx.clip();
  ctx.fillStyle = dot; const r = rng(7);
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 3; j++) { circle(ctx, hx + i * .055 + (j % 2) * .027, hy - hr + .03 + j * .045, .012); ctx.fill(); }
  ctx.fillStyle = 'rgba(40,0,30,.18)'; ctx.fillRect(hx + hr * .35, hy - hr - .02, hr, hr);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ellipse(ctx, hx - hr * .35, hy - hr * .78, hr * .25, hr * .08, -.3); ctx.fill();
  ctx.restore();
  shape(); fillStroke(ctx, null, lw);
  circle(ctx, hx - hr * .9, cut + .0, .03); fillStroke(ctx, col, lw);
}
function drawSailorHat(ctx, hx, hy, hr, lw) {
  const top = hy - hr * .78;
  ctx.beginPath(); ctx.moveTo(hx - hr * .85, top + .02); ctx.quadraticCurveTo(hx - hr * .75, top - .2, hx, top - .21); ctx.quadraticCurveTo(hx + hr * .75, top - .2, hx + hr * .85, top + .02); ctx.closePath(); fillStroke(ctx, '#f8f8f6', lw);
  rrect(ctx, hx - hr * .95, top - .015, hr * 1.9, .05, .02); fillStroke(ctx, '#2a4f9e', lw);
  ctx.save(); ctx.beginPath(); ctx.moveTo(hx - hr * .85, top + .02); ctx.quadraticCurveTo(hx - hr * .7, top - .12, hx, top - .13); ctx.quadraticCurveTo(hx + hr * .7, top - .12, hx + hr * .85, top + .02); ctx.closePath(); ctx.clip(); ctx.fillStyle = 'rgba(30,40,80,.12)'; ctx.fillRect(hx + hr * .3, top - .2, hr, .3); ctx.restore();
}
function drawCaptainHat(ctx, hx, hy, hr, lw) {
  const top = hy - hr * .7;
  ctx.beginPath(); ctx.moveTo(hx - hr * 1.35, top + .02); ctx.quadraticCurveTo(hx - hr * .6, top - .2, hx, top - .07); ctx.quadraticCurveTo(hx + hr * .6, top - .2, hx + hr * 1.35, top + .02); ctx.quadraticCurveTo(hx, top + .06, hx - hr * 1.35, top + .02); fillStroke(ctx, '#2b2230', lw);
  ctx.beginPath(); ctx.moveTo(hx - hr * 1.2, top + .0); ctx.quadraticCurveTo(hx, top + .04, hx + hr * 1.2, top); ctx.lineWidth = .012; ctx.strokeStyle = '#e8c04a'; ctx.stroke();
}
// ---- White Lady parts (body units: feet at 0, head centre at -.765, head radius .19) ----
const HAIR = '#15121a';
function drawHairBack(ctx, len = 1, t = 0) {
  const sw = Math.sin(t * 2.2) * .018, top = -.765 - .2, bot = -.765 + .3 + .28 * len;
  ctx.beginPath(); ctx.moveTo(-.2, -.8);
  ctx.quadraticCurveTo(-.22, top, 0, top); ctx.quadraticCurveTo(.22, top, .2, -.8);
  ctx.quadraticCurveTo(.24 + sw, (top + bot) / 2, .2 + sw * 2, bot);
  for (let i = 4; i >= -4; i--) ctx.lineTo(i * .05 + sw * 2, bot + (i % 2 ? .03 : 0));
  ctx.quadraticCurveTo(-.24 + sw, (top + bot) / 2, -.2, -.8); ctx.closePath();
  fillStroke(ctx, HAIR, .017);
  ctx.strokeStyle = 'rgba(120,110,160,.35)'; ctx.lineWidth = .008;
  for (const x of [-.12, .1]) { ctx.beginPath(); ctx.moveTo(x, -.7); ctx.quadraticCurveTo(x + sw, (top + bot) / 2, x * 1.1 + sw * 2, bot - .06); ctx.stroke(); }
}
function drawBangs(ctx, hx, hy, hr, lw) {
  ctx.beginPath(); ctx.arc(hx, hy, hr + .006, Math.PI + .25, -.25);
  ctx.quadraticCurveTo(hx + hr * .55, hy - hr * .35, hx + hr * .08, hy - hr * .5);
  ctx.quadraticCurveTo(hx, hy - hr * .38, hx - hr * .08, hy - hr * .5);
  ctx.quadraticCurveTo(hx - hr * .55, hy - hr * .35, hx - hr * .97, hy - hr * .24); ctx.closePath();
  fillStroke(ctx, HAIR, lw);
  ellipse(ctx, hx - hr * .4, hy - hr * .78, hr * .22, hr * .06, -.35); ctx.fillStyle = 'rgba(160,150,210,.35)'; ctx.fill();
}
function drawGown(ctx, d, t) {
  const hem = -.02, w = .26, sw = Math.sin(t * 2.6) * .02;
  const shape = () => {
    ctx.beginPath(); ctx.moveTo(-.1, -.6); ctx.lineTo(.1, -.6);
    ctx.quadraticCurveTo(.16, -.3, w + sw, hem);
    for (let i = 6; i >= -6; i--) { const x = i / 6 * w + sw; ctx.quadraticCurveTo(x + w / 12, hem + (i % 2 ? .05 : -.01), x, hem + .02); }
    ctx.quadraticCurveTo(-.16, -.3, -.1, -.6); ctx.closePath();
  };
  shape(); ctx.fillStyle = '#fbfaff'; ctx.fill();
  ctx.save(); shape(); ctx.clip(); ctx.fillStyle = 'rgba(120,130,190,.22)'; ctx.fillRect(.03, -.7, .5, .8);
  ctx.strokeStyle = 'rgba(120,130,190,.35)'; ctx.lineWidth = .008;
  for (const x of [-.12, -.02, .1]) { ctx.beginPath(); ctx.moveTo(x * .3, -.45); ctx.quadraticCurveTo(x + sw, -.2, x * 1.6 + sw, hem); ctx.stroke(); }
  ctx.restore(); shape(); fillStroke(ctx, null, .017);
}
function drawFedora(ctx, hx, hy, hr, lw, col, press = true) {
  const top = hy - hr * .62;
  ellipse(ctx, hx, top, hr * 1.45, hr * .2); fillStroke(ctx, col, lw);
  ctx.beginPath(); ctx.moveTo(hx - hr * .78, top); ctx.quadraticCurveTo(hx - hr * .85, top - hr * .9, hx - hr * .2, top - hr * .85);
  ctx.quadraticCurveTo(hx, top - hr * .7, hx + hr * .2, top - hr * .85); ctx.quadraticCurveTo(hx + hr * .85, top - hr * .9, hx + hr * .78, top); ctx.closePath(); fillStroke(ctx, col, lw);
  ctx.save(); ctx.beginPath(); ctx.rect(hx - hr, top - hr * .3, hr * 2, hr * .24); ctx.clip(); ctx.beginPath(); ctx.moveTo(hx - hr * .8, top - hr * .05); ctx.lineTo(hx + hr * .8, top - hr * .05); ctx.lineWidth = hr * .22; ctx.strokeStyle = '#2b2230'; ctx.stroke(); ctx.restore();
  // press card
  if (press) { ctx.save(); ctx.translate(hx + hr * .42, top - hr * .38); ctx.rotate(.18); rrect(ctx, -hr * .22, -hr * .2, hr * .44, hr * .3, .006); fillStroke(ctx, '#fffbe8', lw * .7);
  ctx.font = `700 ${hr * .13}px Poppins`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#c0392b'; ctx.fillText('PRESS', 0, -hr * .05); ctx.restore(); }
}
function drawVisor(ctx, hx, hy, hr, lw) {
  ctx.beginPath(); ctx.arc(hx, hy, hr + .004, Math.PI + .55, -.55); ctx.lineWidth = .03; ctx.strokeStyle = '#2a2a2a'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hx - hr * .9, hy - hr * .45); ctx.quadraticCurveTo(hx, hy - hr * .7, hx + hr * .9, hy - hr * .45); ctx.lineTo(hx + hr * 1.05, hy - hr * .2); ctx.quadraticCurveTo(hx, hy - hr * .38, hx - hr * 1.05, hy - hr * .2); ctx.closePath();
  ctx.fillStyle = 'rgba(40,170,90,.85)'; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
}
function drawCap(ctx, hx, hy, hr, lw, col) {
  const cut = hy - hr * .3;
  ctx.beginPath(); ctx.arc(hx, hy, hr + .008, Math.PI + .33, -.33); ctx.closePath(); fillStroke(ctx, col, lw);
  ctx.beginPath(); ctx.moveTo(hx + hr * .2, cut + .005); ctx.quadraticCurveTo(hx + hr * 1.1, cut - .01, hx + hr * 1.35, cut + .03); ctx.quadraticCurveTo(hx + hr * .9, cut + .045, hx + hr * .2, cut + .03); ctx.closePath(); fillStroke(ctx, col, lw);
  circle(ctx, hx, hy - hr - .005, .018); fillStroke(ctx, col, lw * .8);
}
function drawFace(ctx, hx, hy, hr, f, o, sil) {
  const turn = f.turn || 0;
  const ex = .072, ey = hy - .005, er = f.eyeR || .042;
  const look = f.look || [0, 0];
  const patch = o.patch; // {pos:-1..1, lift:0..1}
  const kind = f.eyes || 'normal';
  const glow = sil && o.eyesGlow;
  if (sil && !glow) return;
  for (const side of [-1, 1]) {
    const x = hx + side * ex + turn * .06, y = ey;
    // covered by patch?
    if (patch && Math.abs(patch.pos - side) < .35 && (patch.lift || 0) < .35) continue;
    const blink = f.blink || 0;
    const k = (f.eyesL && side < 0) ? f.eyesL : (f.eyesR && side > 0) ? f.eyesR : kind;
    ctx.lineWidth = .015; ctx.strokeStyle = glow ? '#fff' : INK; ctx.lineCap = 'round';
    if (k === 'squint') {
      ctx.beginPath(); ctx.moveTo(x - side * .035, y - .03); ctx.lineTo(x + side * .03, y); ctx.lineTo(x - side * .035, y + .03); ctx.stroke(); continue;
    }
    if (k === 'happy') { ctx.beginPath(); ctx.arc(x, y + .015, .032, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); continue; }
    if (k === 'spiral') {
      ctx.beginPath(); const rot = (o.t || 0) * 9 * side;
      for (let a = 0; a < 14; a += .3) { const r = .004 + a * .0032; const px = x + Math.cos(a + rot) * r, py = y + Math.sin(a + rot) * r; a ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.lineWidth = .011; ctx.stroke(); continue;
    }
    if (k === 'x') { const xc = glow ? '#fff' : INK; line(ctx, x - .03, y - .03, x + .03, y + .03, .018, xc); line(ctx, x + .03, y - .03, x - .03, y + .03, .018, xc); continue; }
    let r = k === 'wide' ? er * 1.3 : er;
    const pr = k === 'wide' ? r * .3 : (f.pupil || .45) * r;
    ctx.save();
    ellipse(ctx, x, y, r, r * (1 - blink * .92)); ctx.fillStyle = glow ? '#fff' : '#fff'; ctx.fill();
    if (!glow) { ctx.lineWidth = .013; ctx.strokeStyle = INK; ctx.stroke(); }
    ellipse(ctx, x, y, r, r * (1 - blink * .92)); ctx.clip();
    const px = x + look[0] * r * .45, py = y + look[1] * r * .45;
    circle(ctx, px, py, pr); ctx.fillStyle = INK; ctx.fill();
    if (pr > .012) { circle(ctx, px - pr * .35, py - pr * .35, pr * .3); ctx.fillStyle = '#fff'; ctx.fill(); }
    if (k === 'smug' || k === 'half') { ctx.fillStyle = sil || HEAD; ctx.fillRect(x - r - .01, y - r - .01, r * 2 + .02, r * (k === 'half' ? .9 : 1.05)); line(ctx, x - r, y - r * (k === 'half' ? .1 : -.05), x + r, y - r * (k === 'half' ? .1 : -.05), .014); }
    ctx.restore();
  }
  if (glow) return;
  // brows
  if (f.brow !== false) {
    const by = ey - .07 - (f.browUp || 0) * .03; const ba = f.browAng || 0;
    for (const side of [-1, 1]) {
      const x = hx + side * ex + turn * .06; const up = (f.browOne && side === f.browOne) ? .03 : 0;
      ctx.save(); ctx.translate(x, by - up); ctx.rotate(side * ba);
      ctx.beginPath(); ctx.moveTo(-.03, .006); ctx.quadraticCurveTo(0, -.01, .03, .006); ctx.lineWidth = .014; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
    }
  }
  // mouth
  const mx = hx + turn * .06, my = hy + .085; const m = f.mouth || 'smile';
  ctx.lineWidth = .014; ctx.strokeStyle = INK; ctx.lineCap = 'round';
  if (m === 'smile') { ctx.beginPath(); ctx.arc(mx, my - .04, .045, .5, Math.PI - .5); ctx.stroke(); }
  else if (m === 'flat') { line(ctx, mx - .03, my, mx + .03, my, .014); }
  else if (m === 'frown') { ctx.beginPath(); ctx.arc(mx, my + .04, .04, Math.PI + .6, -.6); ctx.stroke(); }
  else if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(mx - .035, my + .005); ctx.quadraticCurveTo(mx + .01, my + .02, mx + .045, my - .02); ctx.stroke(); }
  else if (m === 'o') { ellipse(ctx, mx, my + .005, .02, .026); fillStroke(ctx, '#5a1e24', .012); }
  else if (m === 'grin' || m === 'teeth') {
    const w = m === 'teeth' ? .06 : .058, h = m === 'teeth' ? .045 : .042;
    const mp = () => { ctx.beginPath(); if (m === 'grin') { ctx.moveTo(mx - w, my - .015); ctx.quadraticCurveTo(mx, my - .005, mx + w, my - .015); ctx.quadraticCurveTo(mx + w * .8, my + h * 1.5, mx, my + h * 1.3); ctx.quadraticCurveTo(mx - w * .8, my + h * 1.5, mx - w, my - .015); ctx.closePath(); } else ctx.roundRect(mx - w / 2 * 1.4, my - h / 2, w * 1.4, h, .012); };
    mp(); ctx.fillStyle = m === 'grin' ? '#7a2630' : '#fff'; ctx.fill(); ctx.save(); mp(); ctx.clip();
    if (m === 'teeth') { line(ctx, mx - w, my, mx + w, my, .008); for (let i = -2; i <= 2; i++) line(ctx, mx + i * .017, my - h, mx + i * .017, my + h, .008); }
    else { ctx.fillStyle = '#fff'; ctx.fillRect(mx - w, my - .03, w * 2, .03); ellipse(ctx, mx, my + h * 1.25, w * .5, h * .45); ctx.fillStyle = '#e8707a'; ctx.fill(); }
    ctx.restore(); mp(); ctx.lineWidth = .013; ctx.strokeStyle = INK; ctx.stroke();
  }
  // patch
  if (patch) {
    const side = patch.pos, lift = patch.lift || 0;
    const px = hx + side * ex + turn * .06, py = ey - lift * .1 - (1 - side * side) * .1;
    // strap
    ctx.beginPath(); ctx.moveTo(hx - hr * .98, hy - hr * .28 - (lift * .02)); ctx.quadraticCurveTo(px, py - .04, hx + hr * .98, hy - hr * .35 - lift * .02);
    ctx.lineWidth = .011; ctx.strokeStyle = INK; ctx.stroke();
    ellipse(ctx, px, py, .052, .046, side * .1); fillStroke(ctx, '#1e1a20', .012);
    ellipse(ctx, px - .015, py - .017, .016, .008, -.4); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill();
  }
}
// common poses (angle pairs)
const POSE = {
  idle: { arms: { L: [.3, -.1], R: [.3, -.1] }, legs: { L: [.1, -.04], R: [.1, -.04] } },
  handsUp: { arms: { L: [2.5, .3], R: [2.5, .3] }, legs: { L: [.2, -.1], R: [.2, -.1] } },
  hips: { arms: { L: [.9, -2.2], R: [.9, -2.2] }, legs: { L: [.14, -.04], R: [.14, -.04] } },
};

function ik(side, sx, sy, tx, ty, l1, l2, bend = 1) {
  let vx = tx - sx, vy = ty - sy; let d = Math.hypot(vx, vy);
  const md = (l1 + l2) * .999; if (d > md) d = md; d = Math.max(d, Math.abs(l1 - l2) + 1e-4);
  const at = Math.atan2(side * vx, vy);
  const al = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  const be = Math.acos(clamp((l1 * l1 + l2 * l2 - d * d) / (2 * l1 * l2), -1, 1));
  return [at + bend * al, -bend * (Math.PI - be)];
}
function sparkle(ctx, x, y, r, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.beginPath();
  ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = r * .08; ctx.strokeStyle = 'rgba(255,230,120,.9)'; ctx.stroke(); ctx.restore();
}
function drawChest(ctx, x, y, s, open = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // gold pile
  if (open > 0) { ctx.beginPath(); ctx.ellipse(0, -150, 120, 50 * open, 0, Math.PI, 0); fillStroke(ctx, '#f2c230', 5); for (let i = 0; i < 9; i++) { circle(ctx, -90 + i * 22, -152 - (i % 3) * 12 * open, 13); fillStroke(ctx, '#ffd84a', 3); } }
  rrect(ctx, -140, -150, 280, 150, 10); fillStroke(ctx, '#9a5a2a', 6);
  ctx.save(); rrect(ctx, -140, -150, 280, 150, 10); ctx.clip(); ctx.fillStyle = 'rgba(40,10,0,.25)'; ctx.fillRect(40, -160, 200, 200); ctx.restore();
  for (const bx of [-110, 90]) { rrect(ctx, bx, -150, 22, 150, 4); fillStroke(ctx, '#d9a84a', 4); }
  rrect(ctx, -22, -110, 44, 46, 6); fillStroke(ctx, '#e8c04a', 4);
  // lid (open, tilted back)
  ctx.save(); ctx.translate(0, -150); ctx.scale(1, -1 + (1 - open) * 2 * 0 + 1 * 0 + 1);
  ctx.beginPath(); ctx.moveTo(-145, 0); ctx.lineTo(145, 0); ctx.lineTo(150, -70 * open - 8); ctx.quadraticCurveTo(0, -120 * open - 10, -150, -70 * open - 8); ctx.closePath(); fillStroke(ctx, '#8a4f24', 6);
  ctx.restore();
  ctx.restore();
}

// ---- mythology extras ----
function drawMist(ctx, part, t) {
  const y = -.37, R = rng(part === 'upper' ? 5 : 6);
  ctx.save(); ctx.globalAlpha = .9;
  for (let i = 0; i < 6; i++) {
    const x = -.11 + i * .044, wob = Math.sin(t * 4 + i * 1.7) * .012, r = .028 + R() * .02;
    const yy = part === 'upper' ? y + .01 + R() * .03 + wob : y - .01 - R() * .03 + wob;
    circle(ctx, x, yy, r); fillStroke(ctx, '#b9a6e6', .008);
  }
  if (part === 'upper') for (let i = 0; i < 3; i++) { const k = (t * 1.5 + i / 3) % 1; circle(ctx, (i - 1) * .06 + Math.sin(t * 3 + i) * .02, y + .05 + k * .2, .03 * (1 - k)); ctx.fillStyle = `rgba(185,166,230,${.7 * (1 - k)})`; ctx.fill(); }
  ctx.restore();
}
function drawHorseHead(ctx, hx, hy, hr, o, sil) {
  const f = o.face || {}, col = sil || o.horseCol || '#7a4a2e', dark = sil || '#4a2a18', t = o.t || 0;
  ctx.save(); ctx.translate(hx, hy - .02);
  // mane of spines
  if (!sil) { for (let i = 0; i < 7; i++) { const a = -2.3 + i * .32, r0 = hr * .85; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0 - .03, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * (r0 + .13 + (i % 2) * .05) - .06, Math.sin(a) * (r0 + .13) - .02); ctx.lineTo(Math.cos(a) * r0 + .02, Math.sin(a) * r0 + .02); ctx.closePath(); fillStroke(ctx, i === 2 || i === 3 || i === 4 ? (o.goldSpines ? '#ffd23a' : '#2a1a14') : '#2a1a14', .012); } }
  // ears
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * .06, -hr * .8); ctx.lineTo(sd * .13, -hr * 1.45); ctx.lineTo(sd * .15, -hr * .7); ctx.closePath(); fillStroke(ctx, col, .014); }
  // long face
  const face = () => { ctx.beginPath(); ctx.moveTo(-hr * .78, -hr * .55); ctx.quadraticCurveTo(0, -hr * 1.25, hr * .78, -hr * .55); ctx.quadraticCurveTo(hr * .85, hr * .5, hr * .55, hr * 1.35); ctx.quadraticCurveTo(0, hr * 1.75, -hr * .55, hr * 1.35); ctx.quadraticCurveTo(-hr * .85, hr * .5, -hr * .78, -hr * .55); ctx.closePath(); };
  face(); ctx.fillStyle = col; ctx.fill();
  if (!sil) { ctx.save(); face(); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(hr * .2, -hr * 2, hr, hr * 4); ellipse(ctx, 0, hr * 1.25, hr * .62, hr * .45); ctx.fillStyle = '#c99a72'; ctx.fill(); ctx.restore(); }
  face(); fillStroke(ctx, null, .017, sil || INK);
  if (!sil) {
    for (const sd of [-1, 1]) { ellipse(ctx, sd * hr * .22, hr * 1.25, .022, .03, sd * .3); ctx.fillStyle = dark; ctx.fill(); }
    const m = f.mouth || 'grin';
    if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-hr * .4, hr * 1.5); ctx.quadraticCurveTo(0, hr * 1.7, hr * .4, hr * 1.5); ctx.lineWidth = .014; ctx.strokeStyle = INK; ctx.stroke(); for (let i = -1; i <= 1; i++) { rrect(ctx, i * .045 - .02, hr * 1.5, .04, .04, .008); fillStroke(ctx, '#fffbe8', .008); } }
    else if (m === 'o') { ellipse(ctx, 0, hr * 1.55, .035, .03); fillStroke(ctx, '#5a1e24', .012); }
  }
  // eyes
  const look = f.look || [0, 0], eyes = f.eyes || 'normal';
  for (const sd of [-1, 1]) {
    const ex = sd * hr * .42, ey = -hr * .1;
    if (sil) { if (o.eyesGlow) { circle(ctx, ex, ey, .03); ctx.fillStyle = '#ffd23a'; ctx.fill(); } continue; }
    if (eyes === 'happy') { ctx.beginPath(); ctx.arc(ex, ey + .015, .03, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = .014; ctx.strokeStyle = INK; ctx.stroke(); continue; }
    const r = eyes === 'wide' ? .05 : .04;
    circle(ctx, ex, ey, r); fillStroke(ctx, '#fff', .012); circle(ctx, ex + look[0] * r * .45, ey + look[1] * r * .45, r * (eyes === 'wide' ? .35 : .5)); ctx.fillStyle = INK; ctx.fill();
    if (f.browAng) { ctx.save(); ctx.translate(ex, ey - .065); ctx.rotate(sd * f.browAng); line(ctx, -.03, 0, .03, 0, .014); ctx.restore(); }
  }
  ctx.restore();
}
function drawVeil(ctx, hx, hy, hr, t) {
  const sw = Math.sin(t * 2) * .02;
  ctx.save(); ctx.globalAlpha = .85; ctx.beginPath(); ctx.moveTo(-hr * .8, hy - hr * .6); ctx.quadraticCurveTo(-hr * 1.6 + sw, hy + .2, -hr * 1.2 + sw, hy + .5); ctx.lineTo(hr * 1.2 + sw, hy + .5); ctx.quadraticCurveTo(hr * 1.6 + sw, hy + .2, hr * .8, hy - hr * .6); ctx.closePath(); fillStroke(ctx, '#fbfaff', .012); ctx.restore();
  for (let i = -2; i <= 2; i++) { circle(ctx, i * .055, hy - hr * .95 + Math.abs(i) * .02, .026); fillStroke(ctx, ['#ff8fb1', '#ffd23a', '#ffffff'][(i + 3) % 3], .008); }
}
function drawHelmet(ctx, hx, hy, hr, lw, col) {
  ctx.beginPath(); ctx.arc(hx, hy - hr * .1, hr * 1.08, Math.PI + .05, -.05); ctx.closePath(); fillStroke(ctx, col, lw);
  ellipse(ctx, hx, hy - hr * .12, hr * 1.25, hr * .14); fillStroke(ctx, col, lw);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ellipse(ctx, hx - hr * .4, hy - hr * .7, hr * .3, hr * .1, -.3); ctx.fill();
}
function drawSalakot(ctx, hx, hy, hr, lw, col) {
  ctx.beginPath(); ctx.moveTo(hx - hr * 1.7, hy - hr * .3); ctx.lineTo(hx, hy - hr * 1.55); ctx.lineTo(hx + hr * 1.7, hy - hr * .3); ctx.quadraticCurveTo(hx, hy - hr * .05, hx - hr * 1.7, hy - hr * .3); ctx.closePath(); fillStroke(ctx, col, lw);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(120,80,30,.4)'; ctx.lineWidth = .01; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(hx - hr * 1.7 * i / 5, hy - hr * (1.55 - 1.25 * i / 5)); ctx.lineTo(hx + hr * 1.7 * i / 5, hy - hr * (1.55 - 1.25 * i / 5)); ctx.stroke(); } ctx.restore();
  circle(ctx, hx, hy - hr * 1.55, .018); fillStroke(ctx, '#8a5a2a', lw * .7);
}
function drawBeard(ctx, hx, hy, hr, lw, t) {
  const sw = Math.sin(t * 2) * .01;
  ctx.beginPath(); ctx.moveTo(hx - hr * .75, hy + hr * .2); ctx.quadraticCurveTo(hx - hr * .5, hy + hr * .75, hx - hr * .25, hy + hr * .55);
  ctx.quadraticCurveTo(hx - hr * .1, hy + hr * .75, hx, hy + hr * .55); ctx.quadraticCurveTo(hx + hr * .1, hy + hr * .75, hx + hr * .25, hy + hr * .55); ctx.quadraticCurveTo(hx + hr * .5, hy + hr * .75, hx + hr * .75, hy + hr * .2);
  ctx.quadraticCurveTo(hx + hr * .7, hy + hr * 1.8, hx + sw, hy + hr * 2.4); ctx.quadraticCurveTo(hx - hr * .7, hy + hr * 1.8, hx - hr * .75, hy + hr * .2); ctx.closePath();
  fillStroke(ctx, '#f4f1ea', lw); ctx.strokeStyle = 'rgba(150,140,130,.5)'; ctx.lineWidth = .007; for (const x of [-.4, 0, .4]) { ctx.beginPath(); ctx.moveTo(hx + x * hr, hy + hr * .8); ctx.quadraticCurveTo(hx + x * hr * .6, hy + hr * 1.6, hx + sw, hy + hr * 2.2); ctx.stroke(); }
  // moustache
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(hx, hy + hr * .38); ctx.quadraticCurveTo(hx + sd * hr * .3, hy + hr * .25, hx + sd * hr * .55, hy + hr * .5); ctx.quadraticCurveTo(hx + sd * hr * .3, hy + hr * .5, hx, hy + hr * .5); ctx.closePath(); fillStroke(ctx, '#f4f1ea', lw * .8); }
}
function drawShades(ctx, hx, hy, hr) {
  for (const sd of [-1, 1]) { rrect(ctx, hx + sd * .072 - .045, hy - .035, .09, .06, .02); fillStroke(ctx, '#1d1d24', .01); }
  line(ctx, hx - .027, hy - .015, hx + .027, hy - .015, .01);
}

function drawBowTie(ctx, x, y) { for (const sd of [-1, 1]) { path(ctx, [[x, y], [x + sd * .07, y - .04], [x + sd * .07, y + .04]]); fillStroke(ctx, '#1d1d24', .01); } circle(ctx, x, y, .018); fillStroke(ctx, '#1d1d24', .008); }
