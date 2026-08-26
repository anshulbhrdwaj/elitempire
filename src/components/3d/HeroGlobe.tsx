"use client";

// ── HeroGlobe — Awwwards-tier 3D interactive Earth
// Procedural particle landmass + animated arc connections + pointer-drag rotation
// Brass/gold palette (#C8A97E) matching the site accent token
// R3F + Three.js — SSR-incompatible, always lazy-loaded from Hero.tsx

import { useRef, useMemo, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ── Geographic data: major landmass lat/lng samples (normalized subset)
// Sufficient density for a convincing globe at this render size
const LAND_POINTS: [number, number][] = [
  // North America
  [40, -100], [45, -93], [35, -90], [38, -80], [42, -72], [30, -95], [50, -100],
  [55, -110], [60, -120], [48, -84], [43, -79], [37, -77], [34, -84], [44, -68],
  [46, -66], [53, -105], [58, -95], [62, -110], [65, -120], [70, -130], [57, -130],
  [47, -122], [45, -118], [37, -122], [34, -118], [36, -115], [40, -112], [41, -105],
  [38, -100], [36, -86], [39, -94], [38, -90], [42, -83], [44, -76], [25, -80],
  [19, -99], [20, -87], [15, -90], [10, -84], [9, -79], [23, -102], [28, -105],
  // South America
  [-15, -47], [-23, -43], [-34, -58], [-22, -43], [-3, -60], [5, -52], [-10, -50],
  [-20, -44], [-30, -51], [-40, -63], [-50, -68], [-35, -57], [-25, -52], [-5, -35],
  [2, -53], [-8, -74], [-12, -76], [-16, -68], [-17, -64], [10, -67], [6, -63],
  // Europe
  [51, 0], [48, 2], [52, 13], [45, 9], [59, 18], [56, 10], [64, 26], [60, 25],
  [55, 23], [52, 20], [50, 14], [47, 18], [45, 15], [44, 20], [40, 22], [41, 28],
  [39, 22], [37, 14], [40, -3], [39, -8], [43, -7], [46, 6], [47, 8], [54, 18],
  [57, 24], [59, 27], [63, 28], [65, 25], [68, 20], [69, 18], [52, 5], [50, 4],
  // Africa
  [30, 31], [24, 32], [15, 32], [5, 38], [-1, 37], [-6, 39], [-20, 47], [-30, 30],
  [-33, 26], [-26, 28], [-19, 29], [-12, 34], [0, 25], [6, 12], [12, 15], [14, 0],
  [4, -9], [6, 3], [9, 7], [15, -15], [12, -2], [5, -5], [7, 38], [10, 42],
  [2, 45], [-3, 40], [6, 1], [14, 36], [17, 38], [22, 37], [27, 30], [32, 13],
  [28, 15], [22, 17], [17, 8], [12, 5], [9, -13], [12, -9], [10, -2], [36, 3],
  // Asia
  [55, 37], [48, 44], [43, 51], [40, 53], [37, 67], [33, 44], [31, 35], [32, 35],
  [24, 54], [25, 55], [23, 57], [17, 54], [13, 45], [15, 44], [24, 90], [22, 88],
  [20, 85], [28, 77], [19, 73], [13, 80], [9, 77], [6, 80], [4, 101], [1, 104],
  [3, 116], [22, 114], [23, 113], [31, 121], [35, 106], [39, 116], [55, 83], [60, 62],
  [52, 104], [47, 107], [43, 131], [35, 136], [35, 139], [33, 131], [37, 127],
  [38, 126], [14, 101], [14, 100], [18, 104], [21, 105], [16, 108], [10, 106],
  [20, 92], [27, 89], [28, 83], [33, 73], [36, 69], [55, 61], [50, 57], [62, 55],
  [65, 57], [68, 33], [70, 31], [65, 40], [63, 68], [58, 60], [53, 88], [48, 133],
  // Oceania
  [-33, 151], [-37, 145], [-31, 116], [-17, 145], [-23, 150], [-27, 153], [-35, 138],
  [-43, 172], [-36, 175], [-12, 130], [-20, 118], [-25, 114], [-32, 116],
];

// Global tech hubs: connection arcs between cities
const HUBS: [number, number][] = [
  [37.8, -122.4], // San Francisco
  [40.7, -74.0],  // New York
  [51.5, -0.1],   // London
  [48.8, 2.3],    // Paris
  [52.5, 13.4],   // Berlin
  [55.7, 37.6],   // Moscow
  [28.6, 77.2],   // New Delhi
  [31.2, 121.5],  // Shanghai
  [35.6, 139.7],  // Tokyo
  [1.3, 103.8],   // Singapore
  [-33.8, 151.2], // Sydney
  [-23.5, -46.6], // São Paulo
  [19.4, -99.1],  // Mexico City
  [25.2, 55.2],   // Dubai
];

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi   = (90 - lat)  * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
     radius * Math.cos(phi),
     radius * Math.sin(phi) * Math.sin(theta)
  );
}

// Cubic bezier arc between two points on a sphere surface
function buildArcCurve(a: THREE.Vector3, b: THREE.Vector3, height: number): THREE.Vector3[] {
  const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(a.length() + height);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  return curve.getPoints(48);
}

// ── Globe mesh ─────────────────────────────────────────────────────────────
function Globe() {
  const meshRef   = useRef<THREE.Mesh>(null);
  const groupRef  = useRef<THREE.Group>(null);
  const isDragging = useRef(false);
  const prevMouse  = useRef({ x: 0, y: 0 });
  const velocity   = useRef({ x: 0, y: 0 });

  const { gl, size } = useThree();

  const RADIUS   = 2.2;
  const ACCENT   = "#C8A97E";
  const ACCENT_D = "rgba(200,169,126,0.3)";

  // ── Particle geometry for land masses
  const landGeo = useMemo(() => {
    const positions: number[] = [];
    LAND_POINTS.forEach(([lat, lng]) => {
      // Scatter each point with a small jitter cloud for density feel
      for (let k = 0; k < 4; k++) {
        const jitterLat = lat + (Math.random() - 0.5) * 1.8;
        const jitterLng = lng + (Math.random() - 0.5) * 1.8;
        const v = latLngToVec3(jitterLat, jitterLng, RADIUS);
        positions.push(v.x, v.y, v.z);
      }
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, []);

  // ── Arc geometry for hub connections
  const arcLines = useMemo(() => {
    const lines: THREE.BufferGeometry[] = [];
    const pairs = [
      [0, 1], [1, 2], [2, 3], [0, 4], [3, 5], [5, 6], [6, 7],
      [7, 8], [8, 9], [9, 10], [0, 11], [0, 12], [6, 13],
    ];
    pairs.forEach(([ai, bi]) => {
      const a = latLngToVec3(HUBS[ai][0], HUBS[ai][1], RADIUS);
      const b = latLngToVec3(HUBS[bi][0], HUBS[bi][1], RADIUS);
      const pts = buildArcCurve(a, b, 0.45);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      lines.push(geo);
    });
    return lines;
  }, []);

  // Hub dot positions
  const hubPositions = useMemo(() =>
    HUBS.map(([lat, lng]) => latLngToVec3(lat, lng, RADIUS + 0.02)),
    []
  );

  // ── Pointer events for drag rotation
  useEffect(() => {
    const canvas = gl.domElement;

    const onDown = (e: PointerEvent) => {
      isDragging.current = true;
      prevMouse.current = { x: e.clientX, y: e.clientY };
      velocity.current  = { x: 0, y: 0 };
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging.current || !groupRef.current) return;
      const dx = e.clientX - prevMouse.current.x;
      const dy = e.clientY - prevMouse.current.y;
      groupRef.current.rotation.y += dx * 0.004;
      groupRef.current.rotation.x += dy * 0.004;
      velocity.current = { x: dx * 0.004, y: dy * 0.004 };
      prevMouse.current = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => { isDragging.current = false; };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup",   onUp);
    canvas.addEventListener("pointerleave", onUp);
    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup",   onUp);
      canvas.removeEventListener("pointerleave", onUp);
    };
  }, [gl]);

  // ── Auto-rotation with inertia
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!isDragging.current) {
      groupRef.current.rotation.y += delta * 0.09;
      // Dampen drag inertia
      velocity.current.x *= 0.94;
      velocity.current.y *= 0.94;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.15, 0, 0]}>
      {/* ── Core sphere wireframe */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[RADIUS, 48, 48]} />
        <meshBasicMaterial
          color={ACCENT}
          wireframe
          transparent
          opacity={0.035}
        />
      </mesh>

      {/* ── Outer glow shell */}
      <mesh>
        <sphereGeometry args={[RADIUS * 1.006, 32, 32]} />
        <meshBasicMaterial
          color={ACCENT}
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </mesh>

      {/* ── Land particle cloud */}
      <points geometry={landGeo}>
        <pointsMaterial
          color={ACCENT}
          size={0.028}
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>

      {/* ── Connection arc lines */}
      {arcLines.map((geo, i) => (
        <line key={i}>
          <bufferGeometry attach="geometry" {...geo} />
          <lineBasicMaterial
            color={ACCENT}
            transparent
            opacity={0.22}
          />
        </line>
      ))}

      {/* ── Hub dots */}
      {hubPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.028, 8, 8]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.9} />
        </mesh>
      ))}

      {/* ── Equatorial accent ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[RADIUS + 0.08, 0.004, 8, 128]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.15} />
      </mesh>
    </group>
  );
}

// ── Canvas wrapper (exported as default — lazy-loaded from Hero.tsx) ────────
export default function HeroGlobe() {
  return (
    <div className="w-full h-full" style={{ cursor: "grab" }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <Globe />
      </Canvas>
    </div>
  );
}
