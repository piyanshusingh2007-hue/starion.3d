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
    camera.position.z = 5.4;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    el.appendChild(renderer.domElement);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 6, 5);
    const rimCyan = new THREE.PointLight(0x38bdf8, 18, 20);
    const rimIndigo = new THREE.PointLight(0x818cf8, 16, 20);
    scene.add(keyLight, rimCyan, rimIndigo);

    const group = new THREE.Group();
    scene.add(group);

    const obsidianGlass = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      metalness: 0.15,
      roughness: 0.06,
      transmission: 0.72,
      thickness: 1.6,
      ior: 1.52,
      iridescence: 0.85,
      iridescenceIOR: 1.35,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.0,
    });

    const brushedTitanium = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 0.95,
      roughness: 0.16,
      clearcoat: 1.0,
      envMapIntensity: 1.8,
    });

    const coreAccent = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });

    if (shape === "core-sphere") {
      const outer = new THREE.Mesh(new THREE.SphereGeometry(1.38, 64, 64), obsidianGlass);
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.58, 48, 48), brushedTitanium);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.028, 32, 128), brushedTitanium);
      ring.rotation.x = Math.PI / 2.6;
      group.add(outer, inner, ring);
    } else if (shape === "orbital-rings") {
      const hub = new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 48), brushedTitanium);
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.07, 32, 128), obsidianGlass);
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.045, 32, 128), brushedTitanium);
      r1.rotation.set(Math.PI / 3, 0.3, 0);
      r2.rotation.set(-Math.PI / 4, -0.4, 0);
      group.add(hub, r1, r2);
    } else if (shape === "neural-knot") {
      const ribbon = new THREE.Mesh(new THREE.TorusKnotGeometry(1.08, 0.32, 220, 48, 2, 3), obsidianGlass);
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 32), coreAccent);
      group.add(ribbon, pearl);
    } else {
      const slab1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.35, 24, 48), obsidianGlass);
      const slab2 = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.06, 32, 128), brushedTitanium);
      slab2.rotation.x = Math.PI / 2.2;
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 32), coreAccent);
      group.add(slab1, slab2, core);
    }

    let t = 0, raf: number;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      t += 0.018;
      rimCyan.position.set(Math.cos(t) * 4.5, Math.sin(t) * 3.0, 3.2);
      rimIndigo.position.set(Math.sin(t) * -4.5, Math.cos(t) * -3.0, 2.8);
      group.rotation.y += 0.0045;
      group.position.y = Math.sin(t * 1.1) * 0.08;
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