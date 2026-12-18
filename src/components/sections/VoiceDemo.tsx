"use client";

import { Mic } from "lucide-react";

export default function VoiceDemo() {
  return (
    <section id="voice-demo" className="py-24 px-6 relative z-30 bg-[#0a0a0a] border-t border-white/[0.05]">
      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-300 mb-3 block">
            Live Voice AI Demo
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F7] mb-4">
            Try Our AI Voice Receptionist
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Click the widget below and speak to a real AI voice agent. It answers in English, French, German, or Italian — just like it will for your clinic.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-[#050507] border border-white/[0.08] rounded-2xl p-8">
              <h3 className="text-lg font-light text-[#F5F5F7] mb-4">What It Does</h3>
              <ul className="space-y-4 text-zinc-300 text-sm leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-0.5">✓</span>
                  <span>Answers every inbound call — 24/7, no hold times</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-0.5">✓</span>
                  <span>Qualifies patients: name, treatment, preferred time</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-0.5">✓</span>
                  <span>Books appointments directly into your calendar</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-0.5">✓</span>
                  <span>Speaks English, French, German, Italian</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-cyan-400 mt-0.5">✓</span>
                  <span>Sends WhatsApp/SMS confirmation automatically</span>
                </li>
              </ul>
            </div>

            <div className="bg-[#050507] border border-white/[0.08] rounded-2xl p-8">
              <h3 className="text-lg font-light text-[#F5F5F7] mb-4">Real Results</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-zinc-400 text-sm">Answer Rate</span>
                  <span className="text-[#F5F5F7] font-bold text-sm">99.4%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400 text-sm">Calls Booked/Day</span>
                  <span className="text-[#F5F5F7] font-bold text-sm">40+</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400 text-sm">No-Show Reduction</span>
                  <span className="text-[#F5F5F7] font-bold text-sm">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400 text-sm">Setup Time</span>
                  <span className="text-[#F5F5F7] font-bold text-sm">24 Hours</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div
              id="dograh-live-demo"
              className="w-full h-[500px] bg-[#050507] border-2 border-cyan-500/30 rounded-2xl flex items-center justify-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />
              <div className="z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-mono text-cyan-400">LIVE • VOICE AI ACTIVE</span>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4 border border-cyan-500/30">
                    <Mic className="w-8 h-8 text-cyan-400 animate-pulse" />
                  </div>
                  <p className="text-cyan-300 font-medium mb-2">Click the widget below to speak</p>
                  <p className="text-zinc-500 text-xs mt-2">Dograh-powered AI receptionist</p>
                </div>
              </div>
              <div id="dograh-inline-container" className="absolute inset-0 flex items-center justify-center" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
