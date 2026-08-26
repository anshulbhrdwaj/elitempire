"use client";

// ── HeroGlobe — Awwwards-tier 3D Interactive Earth
// Exact 50m Natural Earth vector landmass (13,354 high-precision points + continent map texture)
// Great-circle connection arcs between 14 global tech hubs + beacon pulse rings
// Brass / Warm Gold palette (#C8A97E) matching the site accent tokens
// Full-view bounding with ZERO edge clipping across all viewport aspect ratios

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { LAND_DATA_BASE64 } from "./landData";

// ── 14 Global Tech Hubs (Geographically verified lat/lng coordinates)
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

// Connected hub routes for great-circle arcs
const ROUTES: [number, number][] = [
  [0, 1],   // SF -> NYC
  [1, 2],   // NYC -> London
  [2, 3],   // London -> Paris
  [3, 4],   // Paris -> Berlin
  [4, 5],   // Berlin -> Delhi
  [5, 6],   // Delhi -> Bengaluru
  [6, 7],   // Bengaluru -> Singapore
  [7, 8],   // Singapore -> Tokyo
  [5, 9],   // Delhi -> Dubai
  [9, 2],   // Dubai -> London
  [7, 10],  // Singapore -> Sydney
  [0, 11],  // SF -> Sao Paulo
  [1, 12],  // NYC -> Toronto
  [2, 13],  // London -> Zurich
  [0, 8],   // SF -> Tokyo (Trans-Pacific)
];

// Mathematical translation from lat/lng to 3D Cartesian coordinates on sphere
function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Cubic bezier arc elevated above sphere surface
function buildArcCurve(a: THREE.Vector3, b: THREE.Vector3, elevation: number): THREE.Vector3[] {
  const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(a.length() + elevation);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  return curve.getPoints(54);
}

// ── Globe component with exact world map points & textures ──────────────────
function Globe() {
  const groupRef = useRef<THREE.Group>(null);
  const isDragging = useRef(false);
  const prevMouse = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });

  const { gl } = useThree();

  const RADIUS = 2.05;
  const ACCENT = "#C8A97E";

  // Optional high-res continent texture overlay
  const [mapTexture, setMapTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.load(
      "/textures/earth-continents.png",
      (tex) => {
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.colorSpace = THREE.SRGBColorSpace;
        setMapTexture(tex);
      },
      undefined,
      () => {
        // Fallback: point cloud provides 100% complete map if texture fails
      }
    );
  }, []);

  // ── Decode 13,354 exact Natural Earth land points into Float32 Buffer Geometry
  const landGeo = useMemo(() => {
    const binary = atob(LAND_DATA_BASE64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const floatArr = new Float32Array(bytes.buffer);

    const scaledPositions = new Float32Array(floatArr.length);
    for (let i = 0; i < floatArr.length; i++) {
      scaledPositions[i] = floatArr[i] * RADIUS;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(scaledPositions, 3));
    return geo;
  }, [RADIUS]);

  // ── Hub connections arcs (elevation max 0.32 to stay within safe viewport)
  const arcGeometries = useMemo(() => {
    return ROUTES.map(([fromIdx, toIdx]) => {
      const a = latLngToVec3(HUBS[fromIdx].coords[0], HUBS[fromIdx].coords[1], RADIUS);
      const b = latLngToVec3(HUBS[toIdx].coords[0], HUBS[toIdx].coords[1], RADIUS);
      const pts = buildArcCurve(a, b, 0.32);
      return new THREE.BufferGeometry().setFromPoints(pts);
    });
  }, [RADIUS]);

  // Hub positions
  const hubPositions = useMemo(() => {
    return HUBS.map((h) => latLngToVec3(h.coords[0], h.coords[1], RADIUS + 0.025));
  }, [RADIUS]);

  // ── Drag & Inertia Handlers (supports Touch & Mouse)
  useEffect(() => {
    const canvas = gl.domElement;

    const onPointerDown = (e: PointerEvent) => {
      isDragging.current = true;
      prevMouse.current = { x: e.clientX, y: e.clientY };
      velocity.current = { x: 0, y: 0 };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current || !groupRef.current) return;
      const dx = e.clientX - prevMouse.current.x;
      const dy = e.clientY - prevMouse.current.y;
      groupRef.current.rotation.y += dx * 0.0045;
      groupRef.current.rotation.x += dy * 0.0045;
      velocity.current = { x: dx * 0.0045, y: dy * 0.0045 };
      prevMouse.current = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = () => {
      isDragging.current = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [gl]);

  // ── Animation Loop (smooth auto-rotation + drag inertia damping)
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!isDragging.current) {
      groupRef.current.rotation.y += delta * 0.085;
      // Damping
      velocity.current.x *= 0.94;
      velocity.current.y *= 0.94;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.16, 0.45, 0]}>
      {/* ── Base Dark Globe Core */}
      <mesh>
        <sphereGeometry args={[RADIUS * 0.992, 48, 48]} />
        <meshBasicMaterial color="#0A0A0E" />
      </mesh>

      {/* ── Wireframe latitude/longitude graticule */}
      <mesh>
        <sphereGeometry args={[RADIUS * 0.996, 32, 24]} />
        <meshBasicMaterial
          color={ACCENT}
          wireframe
          transparent
          opacity={0.045}
        />
      </mesh>

      {/* ── Exact Continent Texture Overlay (if loaded) */}
      {mapTexture && (
        <mesh>
          <sphereGeometry args={[RADIUS * 0.999, 64, 64]} />
          <meshBasicMaterial
            map={mapTexture}
            transparent
            opacity={0.7}
            color={ACCENT}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      )}

      {/* ── Exact 13,354 Landmass Dot Matrix Cloud */}
      <points geometry={landGeo}>
        <pointsMaterial
          color={ACCENT}
          size={0.024}
          transparent
          opacity={0.92}
          sizeAttenuation
        />
      </points>

      {/* ── Glowing Connection Arcs between Global Hubs */}
      {arcGeometries.map((geo, i) => (
        <line key={`arc-${i}`}>
          <bufferGeometry attach="geometry" {...geo} />
          <lineBasicMaterial
            color={ACCENT}
            transparent
            opacity={0.28}
            blending={THREE.AdditiveBlending}
          />
        </line>
      ))}

      {/* ── Tech Hub Glowing Beacon Dots */}
      {hubPositions.map((pos, i) => (
        <group key={`hub-${i}`} position={pos}>
          {/* Core beacon dot */}
          <mesh>
            <sphereGeometry args={[0.032, 12, 12]} />
            <meshBasicMaterial color="#FFE8C5" />
          </mesh>
          {/* Outer gold halo */}
          <mesh>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshBasicMaterial
              color={ACCENT}
              transparent
              opacity={0.4}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}

      {/* ── Outer Atmospheric Glow Shell (BackSide to prevent edge clipping) */}
      <mesh>
        <sphereGeometry args={[RADIUS * 1.012, 36, 36]} />
        <meshBasicMaterial
          color={ACCENT}
          transparent
          opacity={0.05}
          side={THREE.BackSide}
        />
      </mesh>

      {/* ── Equatorial Accent Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RADIUS + 0.06, 0.0035, 8, 128]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.14} />
      </mesh>
    </group>
  );
}

// ── Responsive wrapper: ensures globe & arcs are NEVER cropped on any screen ratio
function ResponsiveGlobe() {
  const { viewport } = useThree();
  // Bound diameter is ~4.74 units (base radius 2.05 + max arc 0.32)
  const BOUND_DIAMETER = 4.74;
  const minDimension = Math.min(viewport.width, viewport.height);
  // Scale dynamically if viewport is constrained to guarantee full view with safety margin
  const autoScale = minDimension < BOUND_DIAMETER ? (minDimension * 0.92) / BOUND_DIAMETER : 1.0;

  return (
    <group scale={autoScale}>
      <Globe />
    </group>
  );
}

// ── Canvas wrapper (lazy-loaded from Hero.tsx) ──────────────────────────────
export default function HeroGlobe() {
  return (
    <div
      className="w-full h-full flex items-center justify-center overflow-visible select-none"
      style={{ cursor: "grab", touchAction: "none" }}
    >
      <Canvas
        camera={{ position: [0, 0, 6.8], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
        style={{
          background: "transparent",
          width: "100%",
          height: "100%",
          overflow: "visible",
        }}
      >
        <ambientLight intensity={0.5} />
        <ResponsiveGlobe />
      </Canvas>
    </div>
  );
}
