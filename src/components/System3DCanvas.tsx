"use client";
import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export default function System3DCanvas({ shape, active = true }: { shape: string; active?: boolean }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (!active) return;
    const el = mountRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      setFallback(true);
      return;
    }

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(42, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.z = 5.2;
    renderer.setPixelRatio(1);
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    el.appendChild(renderer.domElement);

    const l1 = new THREE.PointLight(0x38bdf8, 28, 25);
    const l2 = new THREE.PointLight(0xc084fc, 22, 25);
    scene.add(l1, l2);

    const group = new THREE.Group();
    scene.add(group);
    const chrome = new THREE.MeshPhysicalMaterial({ color: 0x64748b, metalness: 0.92, roughness: 0.12, clearcoat: 1.0, envMapIntensity: 1.7 });
    const wire = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.35 });

    if (shape === "core-sphere") {
      group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 3), chrome), new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 2), wire));
    } else if (shape === "orbital-rings") {
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.055, 24, 100), chrome);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.04, 24, 100), chrome);
      r2.rotation.x = Math.PI / 3;
      group.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 1), chrome), r1, r2);
    } else if (shape === "neural-knot") {
      group.add(new THREE.Mesh(new THREE.TorusKnotGeometry(1.12, 0.34, 140, 24), chrome), new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, 0.37, 70, 12), wire));
    } else {
      group.add(new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.95, 1.95), wire), new THREE.Mesh(new THREE.OctahedronGeometry(1.25, 0), chrome), new THREE.Mesh(new THREE.SphereGeometry(0.68, 32, 32), chrome));
    }

    let t = 0, raf: number;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      t += 0.025;
      l1.position.set(Math.cos(t) * 4.2, Math.sin(t * 1.2) * 3.2, Math.sin(t) * 4.2);
      l2.position.set(Math.sin(t * 0.9) * -4.2, Math.cos(t) * 3.0, Math.cos(t * 0.9) * 4.2);
      group.rotation.y += 0.0055;
      group.rotation.x += 0.0022;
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

  if (fallback) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-56 h-56 rounded-full border border-cyan-400/40 animate-spin [animation-duration:14s] flex items-center justify-center shadow-[0_0_80px_rgba(34,211,238,0.2)]">
          <div className="w-36 h-36 rounded-2xl border border-purple-400/40 rotate-45 animate-pulse bg-cyan-500/10" />
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full transform-gpu" />;
}