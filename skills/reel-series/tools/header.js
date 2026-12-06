// ---------- shared shot helpers for a reel series (reel-series skill, by disbandedfeelings) ----------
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
