// One-off generator: converts the base64 Float32 [x,y,z] unit-sphere land points
// in src/components/3d/landData.ts into a compact Int16 [phi, theta] binary blob.
// Run once with `node scripts/gen-land-bin.mjs`, then landData.ts can be deleted.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const src = readFileSync("src/components/3d/landData.ts", "utf8");
const m = src.match(/LAND_DATA_BASE64\s*=\s*"([^"]+)"/);
if (!m) throw new Error("could not find LAND_DATA_BASE64");

const bytes = Buffer.from(m[1], "base64");
const floats = new Float32Array(
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)
);
const count = floats.length / 3;
if (!Number.isInteger(count)) throw new Error(`bad float count ${floats.length}`);

// Spherical encoding matching HeroGlobe's lat/lng -> vec3 convention:
//   x = -sin(phi)cos(theta),  y = cos(phi),  z = sin(phi)sin(theta)
const out = new Int16Array(count * 2);
let maxErr = 0;

for (let i = 0; i < count; i++) {
  const x = floats[i * 3];
  const y = floats[i * 3 + 1];
  const z = floats[i * 3 + 2];

  const r = Math.hypot(x, y, z) || 1;
  const phi = Math.acos(Math.min(1, Math.max(-1, y / r))); // [0, PI]
  const theta = Math.atan2(z, -x); // [-PI, PI]

  const phiQ = Math.round((phi / Math.PI) * 32767);
  const thetaQ = Math.round((theta / Math.PI) * 32767);
  out[i * 2] = phiQ;
  out[i * 2 + 1] = thetaQ;

  // measure round-trip error
  const p = (phiQ / 32767) * Math.PI;
  const t = (thetaQ / 32767) * Math.PI;
  const sp = Math.sin(p);
  const err = Math.hypot(-sp * Math.cos(t) - x / r, Math.cos(p) - y / r, sp * Math.sin(t) - z / r);
  if (err > maxErr) maxErr = err;
}

mkdirSync("public/data", { recursive: true });
writeFileSync("public/data/land-i16.bin", Buffer.from(out.buffer));

console.log(`points:        ${count}`);
console.log(`before:        ${bytes.byteLength} bytes (float32 xyz)`);
console.log(`after:         ${out.byteLength} bytes (int16 phi/theta)`);
console.log(`max round-trip error: ${(maxErr * 6371).toFixed(3)} km on Earth's surface`);
