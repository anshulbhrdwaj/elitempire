"use client";

// ── HeroGlobe — 3D Earth horizon for the hero section
// Exact 50m Natural Earth vector landmass + great-circle arcs between 14 tech hubs.
// Deep Oxblood / Ruby palette (#E64A6E) matching the site accent tokens.
//
// LAYOUT CONTRACT (important — this is what keeps the globe centred):
// The canvas fills the hero viewport and is NEVER CSS-transformed. All zoom and
// positioning happens in world space, where the camera sits at x = 0, so the globe
// is horizontally centred by construction.
//
// The previous version CSS-scaled the canvas container. R3F measures that container
// with getBoundingClientRect(), which includes ancestor transforms, so scaling it
// fed the measurement back into gl.setSize() — which writes canvas.style.width in
// px, which the transform then scaled *again*. The canvas grew to ~13x its box,
// overflowed right of its centred parent, and blew the drawing buffer up to 17.6 MP.
// Do not reintroduce a scale transform on any ancestor of this Canvas.

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { globeState } from "./globeState";
import { isLowEnd, prefersReducedMotion } from "@/lib/perf";
import { THEME_COLORS } from "@/lib/theme";

const ACCENT = THEME_COLORS.accent;
const RADIUS = 2.05;
const ARC_ELEVATION = 0.32;

// Screen geometry of the resting globe, measured from the original composition:
// camera z=6.8 / fov=45 => 5.6327 world units of visible height.
const ZOOM_SCALE = 3.6; // radius multiplier at full scroll-through
const REST_CENTRE_BELOW_FOLD = 11; // px the globe centre sits below the viewport bottom
const RADIUS_RATIO = 0.3639; // globe radius as a fraction of the legacy box width

// Legacy responsive box widths (px) -> resting on-screen radius.
function restRadiusPx(viewportWidthPx: number): number {
  const box =
    viewportWidthPx >= 1024
      ? 800
      : viewportWidthPx >= 768
        ? 680
        : viewportWidthPx >= 640
          ? 560
          : 360;
  return box * RADIUS_RATIO;
}

// ── 14 Global Tech Hubs (geographically verified lat/lng)
const HUBS: { name: string; coords: [number, number] }[] = [
  { name: "San Francisco", coords: [37.7749, -122.4194] },
  { name: "New York", coords: [40.7128, -74.006] },
  { name: "London", coords: [51.5074, -0.1278] },
  { name: "Paris", coords: [48.8566, 2.3522] },
  { name: "Berlin", coords: [52.52, 13.405] },
  { name: "New Delhi", coords: [28.6139, 77.209] },
  { name: "Bengaluru", coords: [12.9716, 77.5946] },
  { name: "Singapore", coords: [1.3521, 103.8198] },
  { name: "Tokyo", coords: [35.6762, 139.6503] },
  { name: "Dubai", coords: [25.2048, 55.2708] },
  { name: "Sydney", coords: [-33.8688, 151.2093] },
  { name: "São Paulo", coords: [-23.5505, -46.6333] },
  { name: "Toronto", coords: [43.6532, -79.3832] },
  { name: "Zurich", coords: [47.3769, 8.5417] },
];

const ROUTES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [5, 9],
  [9, 2],
  [7, 10],
  [0, 11],
  [1, 12],
  [2, 13],
  [0, 8],
];

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// easeInOutQuad — matches the "power2.inOut" feel of the original scroll tween.
const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

// ── Code glyph atlas ────────────────────────────────────────────────────────
// The landmass is drawn as code characters rather than square points. Every
// glyph lives in one canvas-generated atlas and each point carries a cell index,
// so the shader can pick a character per point from gl_PointCoord and the whole
// dot matrix is still a SINGLE draw call — no per-glyph mesh, no extra fetch.
const GLYPHS = "01{}<>/\\;=+-*|[]()$#&%!?_~^:.\"'@";
const ATLAS_COLS = 8;
const ATLAS_ROWS = 4;
const LAND_GLYPH_SIZE = 0.042; // world units at rest; scales with the zoom

function makeGlyphAtlas(cell: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = ATLAS_COLS * cell;
  canvas.height = ATLAS_ROWS * cell;

  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  // 0.62 of the cell leaves a wide transparent gutter, so mip reduction never
  // bleeds a neighbouring glyph in once the points shrink below one cell.
  ctx.font = `700 ${Math.round(cell * 0.62)}px "JetBrains Mono", ui-monospace, monospace`;

  for (let i = 0; i < ATLAS_COLS * ATLAS_ROWS; i++) {
    ctx.fillText(
      GLYPHS[i % GLYPHS.length],
      (i % ATLAS_COLS) * cell + cell / 2,
      Math.floor(i / ATLAS_COLS) * cell + cell / 2,
    );
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  return tex;
}

// Soft radial sprite for the hub beacons, so nothing on the globe reads as a
// hard square once the land points became glyphs.
function makeDotTexture(): THREE.CanvasTexture {
  const S = 64;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;

  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.6)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, S, S);

  const tex = new THREE.CanvasTexture(canvas);
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

// Points shader that maps each vertex's `aGlyph` index to an atlas cell.
// gl_PointSize replicates THREE.PointsMaterial's sizeAttenuation formula
// (size * pixelRatio * (cssHeight / 2) / -z); uSize/uScale are refreshed in
// useFrame so the glyphs grow with the scroll zoom instead of thinning out.
function makeGlyphMaterial(atlas: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uAtlas: { value: atlas },
      uGrid: { value: new THREE.Vector2(ATLAS_COLS, ATLAS_ROWS) },
      uColor: { value: new THREE.Color(ACCENT) },
      uOpacity: { value: 1 },
      uSize: { value: LAND_GLYPH_SIZE },
      uScale: { value: 300 },
    },
    vertexShader: /* glsl */ `
      attribute float aGlyph;
      uniform float uSize;
      uniform float uScale;
      varying float vGlyph;
      void main() {
        vGlyph = aGlyph;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = uSize * (uScale / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uAtlas;
      uniform vec2 uGrid;
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vGlyph;
      void main() {
        vec2 cell = vec2(mod(vGlyph, uGrid.x), floor(vGlyph / uGrid.x));
        vec2 uv = (cell + vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)) / uGrid;
        float ink = texture2D(uAtlas, uv).a;
        if (ink < 0.06) discard;
        gl_FragColor = vec4(uColor, ink * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
  });
}

// ── Land point cloud ────────────────────────────────────────────────────────
// Fetched as Int16 [phi, theta] pairs (53 KB) rather than shipped as 213 KB of
// base64 in the JS bundle. Positions are built on the unit sphere; the group
// scale carries the radius, so there is no per-point multiply pass.
function useLandGeometry(stride: number) {
  const [geo, setGeo] = useState<THREE.BufferGeometry | null>(null);

  useEffect(() => {
    let cancelled = false;
    let built: THREE.BufferGeometry | null = null;

    fetch("/data/land-i16.bin")
      .then((r) =>
        r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status))),
      )
      .then((buf) => {
        if (cancelled) return;
        const q = new Int16Array(buf);
        const total = q.length / 2;
        const kept = Math.ceil(total / stride);
        const pos = new Float32Array(kept * 3);
        const glyph = new Float32Array(kept);
        const CELLS = ATLAS_COLS * ATLAS_ROWS;

        const K = Math.PI / 32767;
        let w = 0;
        let g = 0;
        for (let i = 0; i < total; i += stride) {
          const phi = q[i * 2] * K;
          const theta = q[i * 2 + 1] * K;
          const sp = Math.sin(phi);
          pos[w] = -sp * Math.cos(theta);
          pos[w + 1] = Math.cos(phi);
          pos[w + 2] = sp * Math.sin(theta);
          w += 3;
          // Knuth multiplicative hash of the index: a stable, well-mixed glyph
          // spread that survives reloads (Math.random would reshuffle the map).
          glyph[g++] = ((i * 2654435761) >>> 0) % CELLS;
        }

        built = new THREE.BufferGeometry();
        built.setAttribute(
          "position",
          new THREE.BufferAttribute(pos.subarray(0, w), 3),
        );
        built.setAttribute(
          "aGlyph",
          new THREE.BufferAttribute(glyph.subarray(0, g), 1),
        );
        setGeo(built);
      })
      .catch(() => {
        // Graticule + texture still render a legible globe without the dot matrix.
      });

    return () => {
      cancelled = true;
      built?.dispose();
    };
  }, [stride]);

  return geo;
}

// ── Starfield ───────────────────────────────────────────────────────────────
// Depth-layered stars behind the globe: slow drift plus a parallax offset that
// follows the pointer (mouse or touch). Rendered inside the globe's existing
// Canvas as one extra draw call, so it costs no second WebGL context, no second
// rAF loop, and it parks along with the globe when the hero scrolls away.
const STAR_DEPTH_NEAR = -3;
const STAR_DEPTH_FAR = -30;

function makeStarGeometry(count: number): THREE.BufferGeometry {
  const pos = new Float32Array(count * 3);
  const seed = new Float32Array(count);

  // Deterministic LCG — a fixed sky, rather than one that reshuffles on every
  // mount (and therefore on every HMR reload and every route re-entry).
  let s = 0x2f6e2b1;
  const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;

  for (let i = 0; i < count; i++) {
    // Spread wider than the frustum so the parallax shift never exposes an edge.
    const z = STAR_DEPTH_NEAR + rnd() * (STAR_DEPTH_FAR - STAR_DEPTH_NEAR);
    // Half-extent of the frustum at this depth, plus margin.
    const halfH = Math.abs(z) * Math.tan((45 * Math.PI) / 360) * 1.6;
    pos[i * 3] = (rnd() * 2 - 1) * halfH * 2.2;
    pos[i * 3 + 1] = (rnd() * 2 - 1) * halfH;
    pos[i * 3 + 2] = z;
    seed[i] = rnd();
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  return geo;
}

function makeStarMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uScale: { value: 300 },
      uColor: { value: new THREE.Color(ACCENT) },
      uOpacity: { value: 1 },
    },
    vertexShader: /* glsl */ `
      attribute float aSeed;
      uniform float uTime;
      uniform float uScale;
      varying float vTwinkle;
      varying float vSeed;
      void main() {
        vSeed = aSeed;
        // Each star breathes on its own period and phase, so the field never
        // pulses in unison.
        vTwinkle = 0.45 + 0.55 * sin(uTime * (0.5 + aSeed * 1.9) + aSeed * 62.8);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = (0.05 + aSeed * aSeed * 0.11) * (uScale / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying float vTwinkle;
      varying float vSeed;
      void main() {
        float r = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.06, r);
        if (a <= 0.002) discard;
        // Warm white core drifting toward the brand ruby on the dimmer stars.
        vec3 tint = mix(vec3(1.0, 0.96, 0.97), uColor, vSeed * 0.85);
        gl_FragColor = vec4(tint, a * vTwinkle * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function Starfield({
  lowEnd,
  reduceMotion,
}: {
  lowEnd: boolean;
  reduceMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { size, gl } = useThree();

  const geo = useMemo(() => makeStarGeometry(lowEnd ? 450 : 1400), [lowEnd]);
  const mat = useMemo(makeStarMaterial, []);

  useEffect(() => {
    return () => {
      geo.dispose();
      mat.dispose();
    };
  }, [geo, mat]);

  // Smoothed pointer offset, so a fast flick eases in rather than snapping.
  const ox = useRef(0);
  const oy = useRef(0);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    mat.uniforms.uScale.value = size.height * 0.5 * gl.getPixelRatio();

    if (reduceMotion) {
      // Static sky: no drift, no twinkle, no parallax.
      group.position.set(0, 0, 0);
      return;
    }

    // Clamped so a parked frameloop resuming with a huge delta can't jolt the sky.
    const dt = Math.min(delta, 1 / 20);
    elapsed.current += dt;
    mat.uniforms.uTime.value = elapsed.current;

    ox.current += (globeState.ptrX * 1.1 - ox.current) * Math.min(1, dt * 3.2);
    oy.current +=
      (globeState.ptrY * -0.75 - oy.current) * Math.min(1, dt * 3.2);
    group.position.x = ox.current;
    group.position.y = oy.current;
    group.rotation.z += dt * 0.004;
  });

  return (
    <group ref={groupRef}>
      <points geometry={geo} material={mat} />
    </group>
  );
}

// ── Globe ───────────────────────────────────────────────────────────────────
function Globe({
  lowEnd,
  reduceMotion,
}: {
  lowEnd: boolean;
  reduceMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const { size, viewport, gl } = useThree();

  const landGeo = useLandGeometry(lowEnd ? 3 : 1);

  // Glyph atlas. Built immediately from the monospace fallback so the globe is
  // never blank, then rebuilt once JetBrains Mono has actually loaded.
  const [fontRev, setFontRev] = useState(0);
  useEffect(() => {
    const fonts = document.fonts;
    if (!fonts?.load) return;
    let cancelled = false;
    fonts
      .load('700 32px "JetBrains Mono"')
      .then(() => {
        if (!cancelled) setFontRev(1);
      })
      .catch(() => {
        // Fallback atlas is already on screen.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const glyphAtlas = useMemo(
    () => makeGlyphAtlas(lowEnd ? 32 : 64),
    [lowEnd, fontRev],
  );
  const glyphMat = useMemo(() => makeGlyphMaterial(glyphAtlas), [glyphAtlas]);
  const dotTex = useMemo(makeDotTexture, []);

  useEffect(() => {
    return () => {
      glyphAtlas.dispose();
      glyphMat.dispose();
    };
  }, [glyphAtlas, glyphMat]);

  useEffect(() => () => dotTex.dispose(), [dotTex]);

  // Continent texture is a nice-to-have: skipped on low-end (saves a 64 KB fetch
  // and an additively-blended sphere), and dropped at runtime if frames get slow.
  const [mapTexture, setMapTexture] = useState<THREE.Texture | null>(null);
  const [degraded, setDegraded] = useState(false);

  useEffect(() => {
    if (lowEnd) return;
    let tex: THREE.Texture | null = null;
    new THREE.TextureLoader().load(
      "/textures/earth-continents.png",
      (t) => {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.ClampToEdgeWrapping;
        t.colorSpace = THREE.SRGBColorSpace;
        t.generateMipmaps = true;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        tex = t;
        setMapTexture(t);
      },
      undefined,
      () => {
        // Point cloud is the source of truth; texture is decorative.
      },
    );
    return () => {
      tex?.dispose();
    };
  }, [lowEnd]);

  // ── All 15 arcs merged into ONE LineSegments geometry (was 15 draw calls).
  const arcGeo = useMemo(() => {
    const SEG = 54;
    const verts: number[] = [];
    for (const [fromIdx, toIdx] of ROUTES) {
      const a = latLngToVec3(
        HUBS[fromIdx].coords[0],
        HUBS[fromIdx].coords[1],
        RADIUS,
      );
      const b = latLngToVec3(
        HUBS[toIdx].coords[0],
        HUBS[toIdx].coords[1],
        RADIUS,
      );
      const mid = a
        .clone()
        .add(b)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(RADIUS + ARC_ELEVATION);
      const pts = new THREE.QuadraticBezierCurve3(a, mid, b).getPoints(SEG);
      // Expand the polyline into discrete segments so one geometry holds every arc
      // without stray connecting lines between them.
      for (let i = 0; i < pts.length - 1; i++) {
        verts.push(
          pts[i].x,
          pts[i].y,
          pts[i].z,
          pts[i + 1].x,
          pts[i + 1].y,
          pts[i + 1].z,
        );
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return g;
  }, []);

  // ── 14 hub beacons as a single 14-vertex point cloud (was 28 sphere meshes).
  const hubGeo = useMemo(() => {
    const pos = new Float32Array(HUBS.length * 3);
    HUBS.forEach((h, i) => {
      const v = latLngToVec3(h.coords[0], h.coords[1], RADIUS + 0.025);
      pos[i * 3] = v.x;
      pos[i * 3 + 1] = v.y;
      pos[i * 3 + 2] = v.z;
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useEffect(() => {
    return () => {
      arcGeo.dispose();
      hubGeo.dispose();
    };
  }, [arcGeo, hubGeo]);

  // ── Adaptive guard: if the device can't hold ~45fps, shed the texture and
  // halve the pixel ratio rather than letting the whole page stutter.
  const slowFrames = useRef(0);
  const warmupFrames = useRef(0);
  useEffect(() => {
    if (!degraded) return;
    gl.setPixelRatio(1);
    setMapTexture(null);
  }, [degraded, gl]);

  // ── Per-frame: screen-space sizing, scroll zoom, rotation.
  useFrame((_, delta) => {
    const group = groupRef.current;
    const spin = spinRef.current;
    if (!group || !spin) return;

    if (!degraded) {
      // Ignore startup churn (hydration, first shader compiles, texture upload)
      // and one-off spikes from a resumed frameloop or a throttled tab — neither
      // says anything about the device's sustained capability. Without these two
      // filters the guard trips on almost every cold load and permanently drops
      // the pixel ratio and the continent texture.
      warmupFrames.current++;
      if (warmupFrames.current > 90 && delta < 0.25) {
        if (delta > 0.022) {
          if (++slowFrames.current > 90) setDegraded(true);
        } else if (slowFrames.current > 0) {
          slowFrames.current--;
        }
      }
    }

    // px <-> world unit conversion for the current canvas size.
    const pxPerUnit = size.height / viewport.height;
    const vh = size.height;

    const t = easeInOut(Math.min(1, Math.max(0, globeState.zoom)));
    const r0 = restRadiusPx(size.width);
    const radiusPx = lerp(r0, r0 * ZOOM_SCALE, t);
    // Rest: centre sits just below the fold. Full zoom: centre reaches mid-viewport.
    const centreYPx = lerp(vh + REST_CENTRE_BELOW_FOLD, vh / 2, t);

    group.scale.setScalar(radiusPx / pxPerUnit / RADIUS);
    group.position.x = 0; // never anything else — this is the centring guarantee
    group.position.y = -viewport.height / 2 - (centreYPx - vh) / pxPerUnit;

    // Glyphs track the zoom. THREE.PointsMaterial ignores object scale, so
    // without this the characters would stay ~6px while the globe grew 3.6x —
    // the map would thin out into specks instead of becoming readable code.
    glyphMat.uniforms.uSize.value = LAND_GLYPH_SIZE * (radiusPx / r0);
    glyphMat.uniforms.uScale.value = vh * 0.5 * gl.getPixelRatio();

    // Drag + inertia
    if (globeState.dragDX || globeState.dragDY) {
      spin.rotation.y += globeState.dragDX * 0.0045;
      spin.rotation.x += globeState.dragDY * 0.0045;
      globeState.velX = globeState.dragDX * 0.0045;
      globeState.velY = globeState.dragDY * 0.0045;
      globeState.dragDX = 0;
      globeState.dragDY = 0;
    } else if (!globeState.dragging) {
      if (globeState.velX || globeState.velY) {
        spin.rotation.y += globeState.velX;
        spin.rotation.x += globeState.velY;
        globeState.velX *= 0.94;
        globeState.velY *= 0.94;
        if (Math.abs(globeState.velX) < 1e-5) globeState.velX = 0;
        if (Math.abs(globeState.velY) < 1e-5) globeState.velY = 0;
      }
      if (!reduceMotion) {
        spin.rotation.y += delta * (lowEnd ? 0.055 : 0.085);
      }
    }
  });

  const showTexture = mapTexture && !degraded;
  const coreSeg: [number, number] = lowEnd ? [24, 18] : [32, 24];

  return (
    <group ref={groupRef}>
      <group ref={spinRef} rotation={[0.16, 0.45, 0]}>
        {/* Base dark globe core — occludes the far side of the point cloud */}
        <mesh>
          <sphereGeometry args={[RADIUS * 0.992, coreSeg[0], coreSeg[1]]} />
          <meshBasicMaterial color="#050102" />
        </mesh>

        {/* Latitude/longitude graticule */}
        <mesh>
          <sphereGeometry
            args={[RADIUS * 0.996, lowEnd ? 20 : 32, lowEnd ? 14 : 24]}
          />
          <meshBasicMaterial
            color={ACCENT}
            wireframe
            transparent
            opacity={0.045}
          />
        </mesh>

        {/* Continent texture overlay — a faint tint that gives the landmass a
            silhouette at rest. Kept low: at 0.7 it filled the continents with a
            solid additive slab and buried the code glyphs once zoomed in. */}
        {showTexture && (
          <mesh>
            <sphereGeometry args={[RADIUS * 0.999, 32, 32]} />
            <meshBasicMaterial
              map={mapTexture}
              transparent
              opacity={0.18}
              color={ACCENT}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )}

        {/* Natural Earth landmass, drawn as code glyphs — one draw call */}
        {landGeo && (
          <points geometry={landGeo} material={glyphMat} scale={RADIUS} />
        )}

        {/* Great-circle hub connections — one draw call for all 15 routes */}
        <lineSegments geometry={arcGeo}>
          <lineBasicMaterial
            color={ACCENT}
            transparent
            opacity={0.28}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>

        {/* Hub beacons — ruby halo behind, warm core in front */}
        <points geometry={hubGeo}>
          <pointsMaterial
            map={dotTex}
            color={ACCENT}
            size={0.16}
            transparent
            opacity={0.45}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
        <points geometry={hubGeo}>
          <pointsMaterial
            map={dotTex}
            color="#F5D6DE"
            size={0.08}
            transparent
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {/* Outer atmospheric shell (BackSide, so it reads as a rim glow) */}
        <mesh>
          <sphereGeometry args={[RADIUS * 1.012, 24, 16]} />
          <meshBasicMaterial
            color={ACCENT}
            transparent
            opacity={0.05}
            side={THREE.BackSide}
          />
        </mesh>

        {/* Equatorial accent ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[RADIUS + 0.06, 0.0035, 6, 64]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.14} />
        </mesh>
      </group>
    </group>
  );
}

// ── Canvas wrapper (lazy-loaded from Hero.tsx) ──────────────────────────────
export default function HeroGlobe() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  const lowEnd = useMemo(() => isLowEnd(), []);
  const reduceMotion = useMemo(() => prefersReducedMotion(), []);

  // Stop rendering entirely once the hero leaves the viewport or the tab is
  // hidden. Previously the globe kept spinning at 60fps for the whole page.
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let onScreen = true;
    const sync = () => setActive(onScreen && !document.hidden);

    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { rootMargin: "10% 0px" },
    );
    io.observe(host);
    document.addEventListener("visibilitychange", sync);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // Pointer tracking for the starfield parallax. Bound only while the hero is
  // on screen, and passive + write-only (two number assignments, no layout
  // reads), so it never contends with scrolling.
  useEffect(() => {
    if (!active || reduceMotion) return;

    const write = (clientX: number, clientY: number) => {
      globeState.ptrX = (clientX / window.innerWidth) * 2 - 1;
      globeState.ptrY = (clientY / window.innerHeight) * 2 - 1;
    };
    const onPointer = (e: PointerEvent) => write(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) write(t.clientX, t.clientY);
    };
    const onLeave = () => {
      globeState.ptrX = 0;
      globeState.ptrY = 0;
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onLeave, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onLeave);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [active, reduceMotion]);

  return (
    <div
      ref={hostRef}
      className="absolute inset-0 select-none"
      aria-hidden="true"
    >
      <Canvas
        // Never wrap this Canvas in a scaled ancestor — see the layout contract above.
        camera={{ position: [0, 0, 6.8], fov: 45 }}
        frameloop={active ? "always" : "never"}
        gl={{
          antialias: !lowEnd,
          alpha: true,
          powerPreference: lowEnd ? "default" : "high-performance",
          stencil: false,
          depth: true,
        }}
        dpr={lowEnd ? 1 : [1, 1.5]}
        style={{ background: "transparent", width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.5} />
        <Starfield lowEnd={lowEnd} reduceMotion={reduceMotion} />
        <Globe lowEnd={lowEnd} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
