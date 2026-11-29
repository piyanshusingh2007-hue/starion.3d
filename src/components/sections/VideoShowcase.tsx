"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function VideoShowcase() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    v.play().catch(() => {});
  }, []);

  return (
    <section className="relative min-h-[85vh] md:min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050507]">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/images/starion-logo.JPG"
        className="absolute inset-0 w-full h-full object-cover md:object-contain opacity-90 brightness-125 contrast-105 md:translate-y-10 transform-gpu"
      >
        <source src="/videos/hero-ambient.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/35 to-[#050507]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center max-w-4xl px-6"
      >
        <span className="inline-block px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[0.28em] uppercase bg-white/[0.06] border border-white/[0.12] text-cyan-300 mb-6">
          AUTONOMOUS INFRASTRUCTURE
        </span>
        <h2 className="text-3xl md:text-6xl font-light tracking-tight text-white mb-6 leading-[1.08]">
          Engineered Behind Closed Doors.
        </h2>
        <p className="text-zinc-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          Every Starion architecture is custom-built for select partners—combining autonomous voice reception, intelligent outbound acquisition, and full-stack workflow automation.
        </p>
      </motion.div>
    </section>
  );
}