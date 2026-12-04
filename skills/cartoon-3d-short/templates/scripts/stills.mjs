// usage: COMP=<CompositionId> node scripts/stills.mjs <outPrefix> <frame,frame,...> [scale]   (bundles once, GPU via ANGLE, jpeg)
// env: COMP, ENTRY (default src/index.ts), REMOTION_TMP, CHROME, POST (JSON post toggles, e.g. {"ink":false})
import fs from "node:fs";
// Remotion bundles fill the temp folder (~1 GB each): point REMOTION_TMP at a big drive
const TMP = process.env.REMOTION_TMP; if (TMP) { fs.mkdirSync(TMP, { recursive: true }); process.env.TEMP = process.env.TMP = TMP; }
const { bundle } = await import("@remotion/bundler");
const { renderStill, selectComposition } = await import("@remotion/renderer");
import path from "node:path";
const [prefix, frames, scale = "0.5"] = process.argv.slice(2);
const browserExecutable = process.env.CHROME || undefined; // e.g. C:/Program Files/Google/Chrome/Application/chrome.exe
const chromiumOptions = { gl: "angle" };
const serveUrl = await bundle({ entryPoint: path.resolve(process.env.ENTRY || "src/index.ts"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: process.env.COMP || "PinatuboShort", browserExecutable, chromiumOptions });
const onBrowserLog = (l) => { if (!l.text.includes("THREE.Clock")) console.log(`[${l.type}]`, l.text.slice(0, 400)); };
for (const f of frames.split(",").map(Number)) {
  const t0 = Date.now();
  await renderStill({ composition, serveUrl, frame: f, output: `${prefix}${f}.jpg`, imageFormat: "jpeg", jpegQuality: 88, scale: Number(scale),
    browserExecutable, chromiumOptions, timeoutInMilliseconds: 180000, onBrowserLog, inputProps: { post: { dpr: Number(scale) < 1 ? 1 : undefined, ...(process.env.POST ? JSON.parse(process.env.POST) : {}) } } });
  console.log("still", f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
fs.rmSync(serveUrl, { recursive: true, force: true });
