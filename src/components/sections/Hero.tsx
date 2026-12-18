"use client";

import { ArrowRight, Mic, Clock, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 md:px-12 z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0a]/40" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] -z-10" />

      <div className="text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[11px] font-bold uppercase tracking-widest mb-6 animate-pulse">
          <Mic size={14} className="animate-pulse" />
          LIVE VOICE AI AGENT — 24/7
        </div>

        <h1 className="text-5xl md:text-7xl font-light tracking-tight text-[#F5F5F7] mb-6 leading-tight">
          AI Voice Receptionist for Global Clinics
        </h1>

        <p className="text-xl md:text-2xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Never miss a patient call again. Our AI voice receptionist answers every call in English, French, German, and Italian — books appointments, qualifies patients, and works while you sleep.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <a href="#eligibility" className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-300 transition-colors text-sm shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(34,211,238,0.4)]">
            Get Free Demo
          </a>
          <a href="#voice-demo" className="px-10 py-5 border border-white/[0.15] rounded-full text-white/[0.9] hover:bg-white/[0.05] transition-colors text-sm">
            Try Live Voice Demo
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mb-3">
              <Mic className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-[#F5F5F7]">24/7</div>
            <div className="text-xs text-zinc-500 uppercase tracking-[0.2em] mt-1">Answer Every Call</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mb-3">
              <Clock className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-[#F5F5F7]">60s</div>
            <div className="text-xs text-zinc-500 uppercase tracking-[0.2em] mt-1">Book Appointments</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mb-3">
              <Phone className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-[#F5F5F7]">4 Langs</div>
            <div className="text-xs text-zinc-500 uppercase tracking-[0.2em] mt-1">EN · FR · DE · IT</div>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mb-3">
              <ArrowRight className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-[#F5F5F7]">₹0</div>
            <div className="text-xs text-zinc-500 uppercase tracking-[0.2em] mt-1">Setup Fee</div>
          </div>
        </div>
      </div>
    </section>
  );
}
