"use client";

import React from "react";
import { motion } from "framer-motion";
import { VIDEO_SHOWCASE } from "@/config/site-content";

export default function VideoShowcase() {
  return (
    <section
      id="architecture"
      className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden my-16"
    >
      {/* Full-Bleed Ambient Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-contain opacity-95 brightness-150 contrast-110 scale-100 translate-y-14 transform-gpu will-change-transform"
      >
        <source src="/videos/hero-ambient.mp4" type="video/mp4" />
      </video>

      {/* Top, Bottom & Radial Dark Vignettes for Seamless Obsidian Blending */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050507] via-transparent to-[#050507]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050507_95%)]" />

      {/* Overlaid Kinetic Typography */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase bg-white/[0.06] border border-white/[0.12] backdrop-blur-md text-cyan-300">
          PRIVATE DEPLOYMENT ARCHITECTURE
        </span>

        <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#F5F5F7] leading-[1.05]">
          {VIDEO_SHOWCASE.headline}
        </h2>

        <p className="text-base md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed font-light">
          {(VIDEO_SHOWCASE as Record<string, string>).subheadline || (VIDEO_SHOWCASE as Record<string, string>).description || "Each quarter we select a capped cohort of partners and deploy custom, private AI infrastructure around their exact revenue engine."}
        </p>
      </motion.div>
    </section>
  );
}
