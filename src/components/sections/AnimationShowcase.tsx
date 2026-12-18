"use client";

import { useState } from "react";
import { Play, Film, Zap, Code2 } from "lucide-react";

const ANIMATIONS = [
  {
    title: "Why Clinics Lose After-Hours Leads",
    command: "/zachdfilms What if clinics never missed a call?",
    description: "3D animated explainer for clinic owners",
    preview: "Photoreal CGI · 15 seconds",
  },
  {
    title: "The Math of Missed Revenue",
    command: "/graph ₹1,800 × 4 missed × 52 weeks",
    description: "Animated chart for ROI presentation",
    preview: "Data viz · 8 seconds",
  },
  {
    title: "How StarBot Works",
    command: "/stick-figure AI receptionist books appointments",
    description: "Stick figure explainer for social media",
    preview: "Cartoon · 10 seconds",
  },
  {
    title: "Customer Journey Map",
    command: "/map-route Lead → Demo → Closed Deal",
    description: "Real 3D map animation",
    preview: "Map route · 12 seconds",
  },
];

export default function AnimationShowcase() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="animate" className="py-24 px-6 relative z-30 bg-[#050507]">
      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-green-400 mb-3 block">
            Demo Animation Engine
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#F5F5F7] mb-4">
            Turn Any Question into a 3D Animation
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Powered by claude-animate-skills. Type a slash command, get a finished vertical MP4 for your demos, social media, and sales calls.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            {ANIMATIONS.map((anim, i) => (
              <div
                key={i}
                onClick={() => setSelected(i)}
                className={`border rounded-2xl p-6 cursor-pointer transition-all ${selected === i ? "border-green-500 bg-[#0a0a0a]/80" : "border-white/[0.08] hover:border-white/[0.2]"} bg-[#0a0a0a]/50`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-light text-[#F5F5F7]">{anim.title}</h4>
                  <span className="text-[9px] uppercase tracking-[0.15em] font-bold px-2 py-0.5 rounded bg-white/[0.05] text-zinc-400">
                    Click to render
                  </span>
                </div>
                <p className="text-sm text-zinc-400 mb-3">{anim.description}</p>
                <div className="flex items-center gap-2 text-xs text-green-400 font-mono uppercase tracking-[0.1em]">
                  <span>{anim.command}</span>
                </div>
                <span className="text-[10px] text-zinc-500">{anim.preview}</span>
              </div>
            ))}
          </div>

          <div className="border border-white/[0.08] rounded-2xl p-8 bg-[#0a0a0a]/50 h-full">
            <div className="aspect-video w-full rounded-xl bg-black overflow-hidden flex items-center justify-center mb-6 border border-white/[0.1]">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Play size={32} className="text-green-400" />
                </div>
                <h3 className="text-xl font-light text-[#F5F5F7] mb-2">{ANIMATIONS[selected].title}</h3>
                <p className="text-zinc-400 text-sm">{ANIMATIONS[selected].preview}</p>
              </div>
            </div>
            <div className="bg-[#050507] rounded-xl p-4 border border-white/[0.05]">
              <div className="flex items-center gap-3 mb-3">
                <Code2 size={16} className="text-green-400" />
                <span className="text-xs text-green-400 font-mono">claude-animate-skills</span>
              </div>
              <p className="text-xs text-zinc-500 mb-4">
                Rendered locally on your computer. Uses Playwright + ffmpeg. Nothing leaves your machine except map searches and AI generation prompts.
              </p>
              <button className="w-full py-3 border border-green-500/30 rounded-xl text-green-400 hover:bg-green-500/10 transition-colors text-sm font-bold uppercase tracking-[0.1em]">
                Generate Animation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
