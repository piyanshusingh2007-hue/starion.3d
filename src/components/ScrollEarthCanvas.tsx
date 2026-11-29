"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ScrollEarthCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 200);
    camera.position.set(0, 0, 6.2);

    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    const cdn = "https://threejs.org";

    const dayMap = loader.load(cdn + "earth_atmos_2048.jpg");
    const specMap = loader.load(cdn + "earth_specular_2048.jpg");
    const cloudMap = loader.load(cdn + "earth_clouds_1024.png");
    const nightMap = loader.load(cdn + "earth_night_4096.jpg");

    dayMap.colorSpace = THREE.SRGBColorSpace;
    nightMap.colorSpace = THREE.SRGBColorSpace;

    // Photorealistic ISS Orbital Day/Night Shader (Real Continents + Real NASA Black Marble City Lights)
    const earthMat = new THREE.ShaderMaterial({
      uniforms: {
        uDayMap: { value: dayMap },
        uSpecMap: { value: specMap },
        uCloudMap: { value: cloudMap },
        uNightMap: { value: nightMap },
        uSunDir: { value: new THREE.Vector3(-0.86, 0.28, 0.4).normalize() },
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform sampler2D uDayMap;
        uniform sampler2D uSpecMap;
        uniform sampler2D uCloudMap;
        uniform sampler2D uNightMap;
        uniform vec3 uSunDir;
        uniform float uTime;

        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;

        void main() {
          vec3 dayCol = texture2D(uDayMap, vUv).rgb;
          float waterMask = texture2D(uSpecMap, vUv).r;
          vec2 cloudUv = vec2(fract(vUv.x + uTime * 0.0025), vUv.y);
          float clouds = texture2D(uCloudMap, cloudUv).r;
          vec3 nightTex = texture2D(uNightMap, vUv).rgb;

          vec3 n = normalize(vWorldNormal);
          float ndotl = dot(n, uSunDir);

          // Crisp terminator from sunlit crescent into deep space night
          float dayFactor = smoothstep(-0.10, 0.30, ndotl);
          float nightFactor = 1.0 - smoothstep(-0.22, 0.14, ndotl);

          // Ocean specular reflection on sunlit crescent
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          vec3 halfVec = normalize(uSunDir + viewDir);
          float spec = pow(max(dot(n, halfVec), 0.0), 48.0) * waterMask * dayFactor;

          // Day surface with subtle clouds + warm golden-white sunlight
          vec3 surfaceWithClouds = mix(dayCol, vec3(0.95, 0.98, 1.0), clouds * 0.55);
          vec3 sunTint = mix(vec3(1.0, 0.88, 0.72), vec3(0.85, 0.95, 1.0), smoothstep(0.0, 0.6, ndotl));
          vec3 litSurface = surfaceWithClouds * sunTint * (0.04 + 1.35 * dayFactor) + vec3(0.55, 0.85, 1.0) * spec * 0.75;

          // Real NASA Black Marble City & House Lights (Sharp Pinpoints Across All Countries)
          vec3 cityLights = pow(nightTex, vec3(0.85)) * vec3(1.55, 1.15, 0.68) * 2.6 * nightFactor * (1.0 - clouds * 0.35);

          // Thin Electric-Blue Atmospheric Fresnel Rim
          float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 3.6);
          vec3 rim = vec3(0.24, 0.70, 1.0) * fresnel * (0.45 + 0.85 * dayFactor);

          gl_FragColor = vec4(litSurface + cityLights + rim, 1.0);
        }
      `,
    });

    const earthMesh = new THREE.Mesh(new THREE.SphereGeometry(1.85, 72, 72), earthMat);
    earthGroup.add(earthMesh);

    // Outer Blue Atmosphere Halo
    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float rim = clamp(0.52 + dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0, 1.0);
          float glow = pow(rim, 6.2) * 0.88;
          gl_FragColor = vec4(0.24, 0.68, 1.0, glow);
        }
      `,
    });
    earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.98, 64, 64), atmoMat));

    // Crisp Starfield
    const starCount = 950;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 42;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 42;
      starPos[i * 3 + 2] = -6 - Math.random() * 24;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.04, transparent: true, opacity: 0.78 })
    );
    scene.add(stars);

    let targetX = -1.45;
    let targetY = -0.15;
    let targetScale = 1.25;
    let targetOpacity = 0;

    const updateScrollTarget = () => {
      const sy = window.scrollY;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);
      const p = Math.min(Math.max(sy / maxScroll, 0), 1);

      const fadeIn = Math.min(Math.max((sy - vh * 0.45) / (vh * 0.5), 0), 1);
      const fadeOut = 1 - Math.min(Math.max((p - 0.68) / 0.14, 0), 1);
      targetOpacity = fadeIn * fadeOut;

      const isMobile = window.innerWidth < 768;
      const sweep = -Math.cos(p * Math.PI * 2.4);
      targetX = isMobile ? sweep * 0.45 : sweep * 1.65;
      targetY = 0.12 - p * 0.55;
      targetScale = (isMobile ? 0.78 : 1.28) - p * 0.25;
    };

    updateScrollTarget();
    window.addEventListener("scroll", updateScrollTarget, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateScrollTarget();
    };
    window.addEventListener("resize", onResize);

    let raf = 0;
    let t = 0;
    let curOpacity = 0;

    const tick = () => {
      raf = requestAnimationFrame(tick);
      t += 0.016;
      earthMat.uniforms.uTime.value = t;

      curOpacity += (targetOpacity - curOpacity) * 0.08;
      canvas.style.opacity = curOpacity.toFixed(3);

      earthGroup.position.x += (targetX - earthGroup.position.x) * 0.055;
      earthGroup.position.y += (targetY - earthGroup.position.y) * 0.055;
      const s = earthGroup.scale.x + (targetScale - earthGroup.scale.x) * 0.055;
      earthGroup.scale.setScalar(s);

      // Continuous 24/7 Planetary Rotation on 23.4° Axial Tilt
      earthGroup.rotation.z = 0.38;
      earthGroup.rotation.x = 0.16;
      earthGroup.rotation.y += 0.012;
      stars.rotation.y += 0.00018;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 opacity-0 transition-opacity duration-300"
    />
  );
}
