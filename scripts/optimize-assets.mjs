// One-off asset optimization pass. Run with `node scripts/optimize-assets.mjs`.
//
// Everything is re-encoded in place under the same filename (except us2.png ->
// us2.webp, whose single reference is updated in TeamSection.tsx) so external
// links, cached URLs, the web manifest, and the schema.org `logo` field keep
// resolving. Deletions are limited to files with zero references in src/, public
// metadata, or the manifest.

import { readFileSync, writeFileSync, rmSync, existsSync, statSync, mkdirSync } from "node:fs";
import sharp from "sharp";

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;
let saved = 0;

function sizeOf(p) {
  return existsSync(p) ? statSync(p).size : 0;
}

async function reencode(label, src, out, pipeline) {
  const before = sizeOf(src);
  if (!before) {
    console.log(`  skip   ${label} (missing)`);
    return;
  }
  const buf = await pipeline(sharp(src)).toBuffer();
  // Never regress: keep the original if the re-encode came out larger.
  if (src === out && buf.length >= before) {
    console.log(`  keep   ${label} — re-encode was larger (${kb(buf.length)} >= ${kb(before)})`);
    return;
  }
  writeFileSync(out, buf);
  if (out !== src) rmSync(src);
  saved += before - buf.length;
  console.log(`  ok     ${label}: ${kb(before)} -> ${kb(buf.length)}${out !== src ? ` (${out})` : ""}`);
}

function del(label, p) {
  const before = sizeOf(p);
  if (!before) {
    console.log(`  skip   ${label} (already gone)`);
    return;
  }
  rmSync(p);
  saved += before;
  console.log(`  del    ${label}: ${kb(before)}`);
}

console.log("\nDeleting unreferenced assets");
del("images/us1.png", "public/images/us1.png");
del("images/logo.png", "public/images/logo.png");
del("landPoints.json", "src/components/3d/landPoints.json");
del("landData.ts", "src/components/3d/landData.ts");
del("CloudPreloader.tsx", "src/components/ui/CloudPreloader.tsx");
del("HeroSphere.tsx", "src/components/3d/HeroSphere.tsx");

console.log("\nRe-encoding photography");
// Rendered in a portrait card; 1800px tall covers 2x on the largest layout.
await reencode("images/us2", "public/images/us2.png", "public/images/us2.webp", (s) =>
  s.resize({ height: 1800, withoutEnlargement: true }).webp({ quality: 80, effort: 5 })
);

console.log("\nRe-encoding work thumbnails");
for (const name of ["renterra", "anyflix", "homely", "paa-solar", "psychiartist", "kaash-book"]) {
  const p = `public/works/${name}.jpg`;
  await reencode(`works/${name}`, p, p, (s) =>
    s.resize({ width: 1376, withoutEnlargement: true }).jpeg({ quality: 76, mozjpeg: true, progressive: true })
  );
}

console.log("\nRe-encoding icons and logos");
// Favicon: declared as a 'shortcut icon', never rendered above ~64px.
await reencode("favicon-transparent.png", "public/favicon-transparent.png", "public/favicon-transparent.png", (s) =>
  s.resize(256, 256, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9, palette: true })
);
// Serves apple-touch-icon, manifest 192/512, schema logo, and og:image.
await reencode("logo-transparent.png", "public/logo-transparent.png", "public/logo-transparent.png", (s) =>
  s.resize(1024, 1024, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png({ compressionLevel: 9, palette: true })
);
// Rendered 32-48px tall in the nav, footer, and preloader.
await reencode("logo-clean.png", "public/logo-clean.png", "public/logo-clean.png", (s) =>
  s.resize({ width: 800, withoutEnlargement: true }).png({ compressionLevel: 9, palette: true })
);

console.log("\nGenerating film-grain tile");
// Replaces NoiseOverlay's per-pixel canvas loop. 128x128 of greyscale noise,
// tiled and drifted by the existing `grain` keyframes — zero per-frame CPU.
// Deterministic (fixed LCG seed) so the tile is reproducible across runs.
{
  const N = 128;
  const px = Buffer.allocUnsafe(N * N);
  let seed = 0x9e3779b9;
  for (let i = 0; i < px.length; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    px[i] = seed >>> 24;
  }
  mkdirSync("public/textures", { recursive: true });
  const buf = await sharp(px, { raw: { width: N, height: N, channels: 1 } })
    .png({ compressionLevel: 9 })
    .toBuffer();
  writeFileSync("public/textures/noise.png", buf);
  console.log(`  ok     textures/noise.png: ${kb(buf.length)} (${N}x${N})`);
}

console.log(`\nNet reduction: ${(saved / 1024 / 1024).toFixed(2)} MB\n`);

console.log("Flagged but NOT touched (unreferenced, possibly intentional):");
for (const p of [
  "public/og-image.jpg",
  "public/banner.png",
  "public/banner.pdf",
  "public/mother.jpeg",
  "public/father.jpeg",
  "public/favicon.png",
  "public/logo.png",
  "public/logo-dark.png",
  "public/window.svg",
  "public/vercel.svg",
]) {
  if (sizeOf(p)) console.log(`  ${kb(sizeOf(p)).padStart(8)}  ${p}`);
}
console.log("");
