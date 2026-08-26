"use client";

// ── HeroGlobe — 3D Earth horizon for the hero section
// Exact 50m Natural Earth vector landmass + great-circle arcs between 14 tech hubs.
// Brass / Warm Gold palette (#C8A97E) matching the site accent tokens.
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

const ACCENT = "#C8A97E";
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
    viewportWidthPx >= 1024 ? 800 : viewportWidthPx >= 768 ? 680 : viewportWidthPx >= 640 ? 560 : 360;
  return box * RADIUS_RATIO;
}

// ── 14 Global Tech Hubs (geographically verified lat/lng)
const HUBS: { name: string; coords: [number, number] }[] = [
  { name: "San Francisco", coords: [37.7749, -122.4194] },
  { name: "New York",      coords: [40.7128, -74.006] },
  { name: "London",        coords: [51.5074, -0.1278] },
  { name: "Paris",         coords: [48.8566, 2.3522] },
  { name: "Berlin",        coords: [52.52, 13.405] },
  { name: "New Delhi",     coords: [28.6139, 77.209] },
  { name: "Bengaluru",     coords: [12.9716, 77.5946] },
  { name: "Singapore",     coords: [1.3521, 103.8198] },
  { name: "Tokyo",         coords: [35.6762, 139.6503] },
  { name: "Dubai",         coords: [25.2048, 55.2708] },
  { name: "Sydney",        coords: [-33.8688, 151.2093] },
  { name: "São Paulo",     coords: [-23.5505, -46.6333] },
  { name: "Toronto",       coords: [43.6532, -79.3832] },
  { name: "Zurich",        coords: [47.3769, 8.5417] },
];

const ROUTES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 2], [7, 10], [0, 11], [1, 12], [2, 13], [0, 8],
];

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// easeInOutQuad — matches the "power2.inOut" feel of the original scroll tween.
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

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
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status)))))
      .then((buf) => {
        if (cancelled) return;
        const q = new Int16Array(buf);
        const total = q.length / 2;
        const kept = Math.ceil(total / stride);
        const pos = new Float32Array(kept * 3);

        const K = Math.PI / 32767;
        let w = 0;
        for (let i = 0; i < total; i += stride) {
          const phi = q[i * 2] * K;
          const theta = q[i * 2 + 1] * K;
          const sp = Math.sin(phi);
          pos[w] = -sp * Math.cos(theta);
          pos[w + 1] = Math.cos(phi);
          pos[w + 2] = sp * Math.sin(theta);
          w += 3;
        }

        built = new THREE.BufferGeometry();
        built.setAttribute("position", new THREE.BufferAttribute(pos.subarray(0, w), 3));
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

// ── Globe ───────────────────────────────────────────────────────────────────
function Globe({ lowEnd, reduceMotion }: { lowEnd: boolean; reduceMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);
  const { size, viewport, gl } = useThree();

  const landGeo = useLandGeometry(lowEnd ? 3 : 1);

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
      }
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
      const a = latLngToVec3(HUBS[fromIdx].coords[0], HUBS[fromIdx].coords[1], RADIUS);
      const b = latLngToVec3(HUBS[toIdx].coords[0], HUBS[toIdx].coords[1], RADIUS);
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
        verts.push(pts[i].x, pts[i].y, pts[i].z, pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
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

    if (!degraded && delta > 0.022) {
      if (++slowFrames.current > 60) setDegraded(true);
    } else if (slowFrames.current > 0) {
      slowFrames.current--;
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
          <meshBasicMaterial color="#0A0A0E" />
        </mesh>

        {/* Latitude/longitude graticule */}
        <mesh>
          <sphereGeometry args={[RADIUS * 0.996, lowEnd ? 20 : 32, lowEnd ? 14 : 24]} />
          <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.045} />
        </mesh>

        {/* Continent texture overlay */}
        {showTexture && (
          <mesh>
            <sphereGeometry args={[RADIUS * 0.999, 32, 32]} />
            <meshBasicMaterial
              map={mapTexture}
              transparent
              opacity={0.7}
              color={ACCENT}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        )}

        {/* Natural Earth landmass dot matrix */}
        {landGeo && (
          <points geometry={landGeo} scale={RADIUS}>
            <pointsMaterial
              color={ACCENT}
              size={0.024}
              transparent
              opacity={0.92}
              sizeAttenuation
              depthWrite={false}
            />
          </points>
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

        {/* Hub beacons — gold halo behind, warm core in front */}
        <points geometry={hubGeo}>
          <pointsMaterial
            color={ACCENT}
            size={0.13}
            transparent
            opacity={0.4}
            sizeAttenuation
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>
        <points geometry={hubGeo}>
          <pointsMaterial
            color="#FFE8C5"
            size={0.064}
            transparent
            sizeAttenuation
            depthWrite={false}
          />
        </points>

        {/* Outer atmospheric shell (BackSide, so it reads as a rim glow) */}
        <mesh>
          <sphereGeometry args={[RADIUS * 1.012, 24, 16]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.05} side={THREE.BackSide} />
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
      { rootMargin: "10% 0px" }
    );
    io.observe(host);
    document.addEventListener("visibilitychange", sync);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <div ref={hostRef} className="absolute inset-0 select-none" aria-hidden="true">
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
        <Globe lowEnd={lowEnd} reduceMotion={reduceMotion} />
      </Canvas>
    </div>
  );
}
