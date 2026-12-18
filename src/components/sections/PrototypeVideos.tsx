"use client";

import { useRef, useState } from "react";

const CHAPTERS = [
  { id: "01", title: "24/7 After-Hours Call", subtitle: "Implant triage at 10:14 PM", time: 0 },
  { id: "02", title: "Multi-Language Support", subtitle: "English · French · German · Italian", time: 17.66 },
  { id: "03", title: "Real-Time Calendar Booking", subtitle: "Live slot sync without staff", time: 29.65 },
  { id: "04", title: "WhatsApp & SMS Confirmation", subtitle: "Automated reminders & directions", time: 43.39 },
];

export default function PrototypeVideos() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [activeIdx, setActiveIdx] = useState(0);

  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  const jumpTo = (idx: number, time: number) => {
    const v = videoRef.current;
    setActiveIdx(idx);
    if (!v) return;
    v.currentTime = time;
    v.muted = false;
    setMuted(false);
    v.play().catch(() => {});
  };

  return (
    <section id="prototypes" className="relative py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.25em] text-cyan-400 mb-3">
          Real Prototypes. Real Results.
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          See It Working Before You Buy
        </h2>
        <p className="text-zinc-400 max-w-2xl mx-auto">
          Watch and hear our AI voice receptionist handle after-hours clinic calls, switch languages live, book appointments, and send instant confirmations.
        </p>
      </div>

      <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl">
        <video
          ref={videoRef}
          src="/videos/starion-showcase.mp4"
          autoPlay
          muted
          loop
          playsInline
          controls
          className="w-full aspect-video object-cover bg-black"
        />
        <button
          type="button"
          onClick={toggleSound}
          className="absolute top-4 right-4 z-10 px-4 py-2 rounded-full bg-cyan-400 text-black font-semibold text-xs tracking-wide shadow-lg hover:bg-cyan-300 transition cursor-pointer"
        >
          {muted ? "Tap to Unmute Voice Demo" : "Mute Audio"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
        {CHAPTERS.map((ch, idx) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => jumpTo(idx, ch.time)}
            className={`text-left p-4 rounded-xl border transition cursor-pointer ${
              activeIdx === idx
                ? "border-cyan-400/70 bg-cyan-950/30"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <span className="text-xs font-mono text-cyan-400">PART {ch.id}</span>
            <h3 className="text-sm font-semibold text-white mt-1">{ch.title}</h3>
            <p className="text-xs text-zinc-400 mt-1">{ch.subtitle}</p>
          </button>
        ))}
      </div>

      <div className="text-center mt-10">
        <a
          href="#eligibility"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-200 transition"
        >
          Request Custom Demo
        </a>
      </div>
    </section>
  );
}
