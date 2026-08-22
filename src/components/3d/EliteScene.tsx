"use client";

import { useRef, useEffect, useState } from "react";
import * as THREE from "three";

interface EliteSceneProps {
  scrollProgress: number;
  mouseX: number;
  mouseY: number;
  reduced?: boolean;
}

export default function EliteScene({ scrollProgress, mouseX, mouseY, reduced = false }: EliteSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    scene: null as THREE.Scene | null,
    camera: null as THREE.PerspectiveCamera | null,
    renderer: null as THREE.WebGLRenderer | null,
    crystal: null as THREE.Mesh | null,
    crystalWire: null as THREE.LineSegments | null,
    particles: null as THREE.Points | null,
    orbs: [] as THREE.Mesh[],
    orbRings: [] as THREE.LineSegments[],
    ambientLight: null as THREE.AmbientLight | null,
    pointLight: null as THREE.PointLight | null,
    animId: 0,
    time: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const S = stateRef.current;

    // Scene
    S.scene = new THREE.Scene();

    // Camera
    S.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    S.camera.position.set(0, 0, 5);

    // Renderer
    S.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    S.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    S.renderer.setSize(window.innerWidth, window.innerHeight);
    S.renderer.setClearColor(0x000000, 0);

    // Lights
    S.ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    S.scene.add(S.ambientLight);

    S.pointLight = new THREE.PointLight(0x997950, 4, 20);
    S.pointLight.position.set(2, 3, 4);
    S.scene.add(S.pointLight);

    const fillLight = new THREE.PointLight(0x5C2C06, 2, 15);
    fillLight.position.set(-3, -2, 2);
    S.scene.add(fillLight);

    // === CRYSTAL — Icosahedron ===
    const crystalGeo = new THREE.IcosahedronGeometry(1.2, 1);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x997950,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.9,
      thickness: 1.5,
      transparent: true,
      opacity: 0,
      envMapIntensity: 1.2,
      ior: 1.5,
    });
    S.crystal = new THREE.Mesh(crystalGeo, crystalMat);
    S.scene.add(S.crystal);

    // Wireframe shell
    const wireGeo = new THREE.WireframeGeometry(crystalGeo);
    const wireMat = new THREE.LineBasicMaterial({ color: 0x997950, transparent: true, opacity: 0.6 });
    S.crystalWire = new THREE.LineSegments(wireGeo, wireMat);
    S.scene.add(S.crystalWire);

    // === PARTICLES ===
    if (!reduced) {
      const particleCount = 600;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 2.5 + Math.random() * 3.5;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleMat = new THREE.PointsMaterial({ color: 0x997950, size: 0.015, transparent: true, opacity: 0.5 });
      S.particles = new THREE.Points(particleGeo, particleMat);
      S.scene.add(S.particles);
    }

    // === SERVICE ORBS ===
    const orbPositions = [
      [-2.5, 0.3, -1],
      [0, -0.5, -1.5],
      [2.5, 0.3, -1],
    ];
    const orbColors = [0x4a9eff, 0x997950, 0x88ddaa];

    orbPositions.forEach((pos, i) => {
      const orbGeo = new THREE.SphereGeometry(0.35, 32, 32);
      const orbMat = new THREE.MeshPhysicalMaterial({
        color: orbColors[i],
        metalness: 0.3,
        roughness: 0.1,
        transparent: true,
        opacity: 0,
        emissive: new THREE.Color(orbColors[i]),
        emissiveIntensity: 0.4,
      });
      const orb = new THREE.Mesh(orbGeo, orbMat);
      orb.position.set(pos[0], pos[1], pos[2]);
      if (S.scene) S.scene.add(orb);
      S.orbs.push(orb);

      // Ring around orb
      const ringGeo = new THREE.TorusGeometry(0.55, 0.008, 8, 64);
      const ringMat = new THREE.LineBasicMaterial({ color: orbColors[i], transparent: true, opacity: 0 });
      const ring = new THREE.LineSegments(new THREE.WireframeGeometry(ringGeo), ringMat);
      ring.position.set(pos[0], pos[1], pos[2]);
      ring.rotation.x = Math.PI / 2 + (i - 1) * 0.3;
      if (S.scene) S.scene.add(ring);
      S.orbRings.push(ring);
    });

    // === RESIZE ===
    const onResize = () => {
      if (!S.camera || !S.renderer) return;
      S.camera.aspect = window.innerWidth / window.innerHeight;
      S.camera.updateProjectionMatrix();
      S.renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", onResize);

    // === RENDER LOOP ===
    const animate = () => {
      S.animId = requestAnimationFrame(animate);
      S.time += 0.008;

      const sp = scrollProgress;
      const mx = mouseX;
      const my = mouseY;

      if (!S.crystal || !S.crystalWire || !S.camera || !S.scene || !S.renderer) return;

      // --- Crystal state based on scroll ---
      // Phase 1 (0–0.15): wireframe only, grows in
      // Phase 2 (0.15–0.4): solid crystal emerges, orbs appear
      // Phase 3 (0.4–0.75): crystal fades, quiet mode
      // Phase 4 (0.75–1.0): crystal re-emerges, glows for CTA

      const phase1 = Math.max(0, Math.min(1, sp / 0.15));
      const phase2 = Math.max(0, Math.min(1, (sp - 0.15) / 0.25));
      const phase3fade = Math.max(0, Math.min(1, (sp - 0.4) / 0.12));
      const phase4 = Math.max(0, Math.min(1, (sp - 0.75) / 0.25));

      // Wire opacity: bright in phase1, fades in phase2
      const wireOpacity = (1 - phase2 * 0.8) * (1 - phase3fade) + phase4 * 0.3;
      (S.crystalWire.material as THREE.LineBasicMaterial).opacity = Math.max(0, wireOpacity) * 0.7;

      // Solid crystal opacity: 0 in phase1, grows in phase2, fades phase3, blooms phase4
      const crystalOpacity = phase2 * 0.7 * (1 - phase3fade) + phase4 * 0.85;
      (S.crystal.material as THREE.MeshPhysicalMaterial).opacity = Math.max(0, crystalOpacity);

      // Crystal emissive glow in phase4
      (S.crystal.material as THREE.MeshPhysicalMaterial).emissive = new THREE.Color(0x997950);
      (S.crystal.material as THREE.MeshPhysicalMaterial).emissiveIntensity = phase4 * 1.5;

      // Crystal scale
      const baseScale = 0.3 + phase1 * 0.7;
      const breathe = 1 + Math.sin(S.time * 0.8) * 0.02;
      const crystalScale = baseScale * breathe * (1 - phase3fade * 0.3) * (0.7 + phase4 * 0.3);
      S.crystal.scale.setScalar(crystalScale);
      S.crystalWire.scale.setScalar(crystalScale * 1.005);

      // Crystal rotation — mouse-reactive in hero, autonomous after
      const targetRotX = my * 0.6 * (1 - phase2) + S.time * 0.15;
      const targetRotY = mx * 0.8 * (1 - phase2) + S.time * 0.2;
      S.crystal.rotation.x += (targetRotX - S.crystal.rotation.x) * 0.05;
      S.crystal.rotation.y += (targetRotY - S.crystal.rotation.y) * 0.05;
      S.crystalWire.rotation.x = S.crystal.rotation.x;
      S.crystalWire.rotation.y = S.crystal.rotation.y;

      // Orbs — appear in phase2, fade in phase3
      S.orbs.forEach((orb, i) => {
        const mat = orb.material as THREE.MeshPhysicalMaterial;
        mat.opacity = phase2 * 0.85 * (1 - phase3fade);
        orb.position.y = (i === 1 ? -0.5 : 0.3) + Math.sin(S.time * 0.6 + i * 2) * 0.08;
        orb.rotation.y = S.time * 0.4 * (i % 2 === 0 ? 1 : -1);
      });
      S.orbRings.forEach((ring, i) => {
        (ring.material as THREE.LineBasicMaterial).opacity = phase2 * 0.5 * (1 - phase3fade);
        ring.rotation.y = S.time * 0.3 * (i % 2 === 0 ? 1 : -1);
        ring.rotation.z = S.time * 0.2;
      });

      // Particles
      if (S.particles) {
        S.particles.rotation.y = S.time * 0.05;
        (S.particles.material as THREE.PointsMaterial).opacity = (1 - sp * 1.2) * 0.5;
      }

      // Camera drift
      S.camera.position.x += (mx * 0.3 * (1 - sp) - S.camera.position.x) * 0.02;
      S.camera.position.y += (-my * 0.2 * (1 - sp) - S.camera.position.y) * 0.02;

      // Point light pulse for CTA
      if (S.pointLight) {
        S.pointLight.intensity = 4 + Math.sin(S.time * 2) * 0.5 + phase4 * 6;
      }

      S.renderer.render(S.scene, S.camera);
    };
    animate();

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(S.animId);
      S.renderer?.dispose();
    };
  }, []);

  // Live update via ref (avoids re-render)
  useEffect(() => {
    // scrollProgress + mouseX/Y are read each frame from the closure via props
    // Since they're primitives, we just let the render loop pick them up naturally
  }, [scrollProgress, mouseX, mouseY]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
