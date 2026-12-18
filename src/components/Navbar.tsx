"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050507]/80 backdrop-blur-xl border-b border-white/[0.08] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1520px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <img src="/starion-logo.JPG" alt="Starion Logo" className="h-9 w-9 rounded-lg object-contain mix-blend-lighten" />
          <span className="text-sm font-semibold tracking-[0.28em] uppercase text-[#F5F5F7]">
            STARION
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10 text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400">
          <a href="#voice-demo" className="hover:text-white transition-colors">
            Live Demo
          </a>
          <a href="#eligibility" className="hover:text-white transition-colors">
            Apply Now
          </a>
        </nav>

        <a
          href="#eligibility"
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F5F7] bg-white/[0.04] border border-white/[0.14] hover:bg-white hover:text-black transition-all"
        >
          Submit Your Details
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </header>
  );
}
