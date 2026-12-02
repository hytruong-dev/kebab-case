// Single-bundle Remotion still renderer (64 stills in ~25s instead of 64 separate CLI bundles).
// Usage (from remotion/): node brain-stills.mjs <slug> [1,2,3]
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const RM = join(ROOT, "remotion");
const slug = process.argv[2];
if (!slug) throw new Error("usage: node brain-stills.mjs <slug> [comma-indices]");
const only = process.argv[3] ? process.argv[3].split(",").map(Number) : null;

execFileSync("node", [join(ROOT, "scripts/brain/render.mjs"), slug, "props"], { stdio: "inherit" });
const props = JSON.parse(readFileSync(join(RM, "brain_props.json"), "utf8"));
const FPS = Number(/export const FPS = (\d+)/.exec(readFileSync(join(RM, "src/brain/kit.tsx"), "utf8"))[1]);
const serve = await bundle({ entryPoint: join(RM, "src/index.ts"), rootDir: RM });
const comp = await selectComposition({ serveUrl: serve, id: "BrainEpisode", inputProps: props });

mkdirSync(join(ROOT, "out/review"), { recursive: true });
for (let i = 0; i < props.items.length; i++) {
  if (only && !only.includes(i + 1)) continue;
  const it = props.items[i];
  const f = Math.min(comp.durationInFrames - 1, Math.round((it.start + it.dur * 0.85) * FPS));
  await renderStill({
    composition: comp,
    serveUrl: serve,
    output: join(ROOT, `out/review/s${String(i + 1).padStart(2, "0")}.jpg`),
    frame: f,
    inputProps: props,
    scale: 0.25,
    chromiumOptions: { gl: "angle" },
  });
}
execFileSync("python", ["-c", `
import cv2, glob, numpy as np
fs = sorted(glob.glob("out/review/s[0-9]*.jpg")); t = []
for f in fs:
    im = cv2.resize(cv2.imread(f), (480, 270)); cv2.putText(im, f[-6:-4], (8, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 255), 2); t.append(im)
while len(t) % 3: t.append(np.zeros((270, 480, 3), np.uint8))
rows = [np.hstack(t[i:i+3]) for i in range(0, len(t), 3)]
for k in range(0, len(rows), 3): cv2.imwrite(f"out/review/sheet{k//3+1:02d}.jpg", np.vstack(rows[k:k+3]))
print(f"wrote {len(fs)} stills -> out/review/sheet01..{len(rows)//3 + (1 if len(rows)%3 else 0):02d}.jpg")
`], { cwd: ROOT, stdio: "inherit" });

