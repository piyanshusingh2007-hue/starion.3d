"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export default function System3DCanvas({ shape, active = true }: { shape: string; active?: boolean }) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const el = mountRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(38, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.z = 5.6;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    el.appendChild(renderer.domElement);

    const key = new THREE.DirectionalLight(0xffffff, 2.5);
    key.position.set(4, 6, 5);
    const rim1 = new THREE.PointLight(0x38bdf8, 22, 22);
    const rim2 = new THREE.PointLight(0x818cf8, 18, 22);
    scene.add(key, rim1, rim2);

    const group = new THREE.Group();
    scene.add(group);

    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.12,
      roughness: 0.05,
      transmission: 0.76,
      thickness: 1.6,
      ior: 1.52,
      iridescence: 0.9,
      clearcoat: 1.0,
      envMapIntensity: 2.1,
    });

    const titanium = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 1.0,
      envMapIntensity: 1.9,
    });

    const pulse = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.8,
      roughness: 0.15,
    });

    const animatedParts: THREE.Object3D[] = [];

    if (shape === "core-sphere") {
      // StarBot: 3D Voice Acoustic Orb + 3 Concentric Soundwave Halos
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.78, 64, 64), glass);
      const voiceCore = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 32), pulse);
      group.add(orb, voiceCore);
      [1.15, 1.48, 1.82].forEach((r, i) => {
        const wave = new THREE.Mesh(new THREE.TorusGeometry(r, 0.024 - i * 0.004, 24, 128), i === 1 ? pulse : titanium);
        wave.rotation.x = Math.PI / 2.3;
        group.add(wave);
        animatedParts.push(wave);
      });
    } else if (shape === "orbital-rings") {
      // StarPipeline: Precision Target Reticle + Orbiting Lead Nodes
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.18, 64), glass);
      lens.rotation.x = Math.PI / 2;
      const outerReticle = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.045, 32, 128), titanium);
      const innerReticle = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.025, 24, 128), pulse);
      group.add(lens, outerReticle, innerReticle);
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const node = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 24), pulse);
        node.position.set(Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0);
        group.add(node);
      }
      animatedParts.push(outerReticle, innerReticle);
    } else if (shape === "neural-knot") {
      // StarFlow: Continuous Automation Infinity Loop + Gliding Data Pearls
      const flowRibbon = new THREE.Mesh(new THREE.TorusKnotGeometry(1.05, 0.24, 220, 48, 2, 3), glass);
      const p1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 32, 32), pulse);
      const p2 = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 32), titanium);
      p1.position.set(1.15, 0.35, 0.4);
      p2.position.set(-1.15, -0.35, -0.4);
      group.add(flowRibbon, p1, p2);
      animatedParts.push(flowRibbon);
    } else {
      // Starion Core: Tri-System Unified Gyroscope Converging on Central Core
      const coreDiamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.56, 2), pulse);
      group.add(coreDiamond);
      [
        [Math.PI / 3, 0, 0],
        [-Math.PI / 3, Math.PI / 4, 0],
        [Math.PI / 2, -Math.PI / 4, 0],
      ].forEach(([rx, ry, rz], i) => {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(1.28 + i * 0.16, 0.038, 32, 128), i === 1 ? glass : titanium);
        ring.rotation.set(rx, ry, rz);
        group.add(ring);
        animatedParts.push(ring);
      });
    }

    let t = 0, raf: number;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      t += 0.018;
      rim1.position.set(Math.cos(t) * 4.5, Math.sin(t) * 3.0, 3.5);
      rim2.position.set(Math.sin(t) * -4.5, Math.cos(t) * -3.0, 3.0);
      group.rotation.y += 0.004;
      group.position.y = Math.sin(t * 1.1) * 0.11;
      animatedParts.forEach((p, idx) => {
        p.rotation.z += 0.003 * (idx % 2 === 0 ? 1 : -1);
      });
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      pmrem.dispose();
      renderer.forceContextLoss();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, [shape, active]);

  return <div ref={mountRef} className="w-full h-full transform-gpu" />;
}