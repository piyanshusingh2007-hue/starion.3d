"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CalendarCheck,
  Globe2,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface CallLine {
  atSec: number;
  speaker: "Patient" | "StarBot AI" | "System";
  lang?: string;
  text: string;
}

interface PrototypeScenario {
  id: string;
  title: string;
  subtitle: string;
  durationSec: number;
  badge: string;
  metric: string;
  accent: string;
  lines: CallLine[];
  previewTags: string[];
}

const SCENARIOS: PrototypeScenario[] = [
  {
    id: "after-hours",
    title: "Dental Clinic — After-Hours Call",
    subtitle: "AI books implant consultation at 10:14 PM",
    durationSec: 20,
    badge: "10:14 PM · NEW YORK",
    metric: "$3,800 Implant Lead Saved",
    accent: "from-cyan-500/25 via-sky-500/10 to-transparent",
    previewTags: ["24/7 Inbound", "Implant Triage", "Cal.com Sync"],
    lines: [
      {
        atSec: 0,
        speaker: "System",
        text: "Incoming call to BrightSmile Dental NYC (after clinic hours)...",
      },
      {
        atSec: 2,
        speaker: "StarBot AI",
        lang: "en-US",
        text: "Thank you for calling BrightSmile Dental. Our reception desk is closed, but I can book your appointment right now. How can I help?",
      },
      {
        atSec: 7,
        speaker: "Patient",
        lang: "en-US",
        text: "Hi, I broke a molar and need a dental implant consultation tomorrow morning.",
      },
      {
        atSec: 12,
        speaker: "StarBot AI",
        lang: "en-US",
        text: "I can help with that. Dr. Martin has an opening tomorrow at 9:30 AM. Shall I lock that in and text your confirmation?",
      },
      {
        atSec: 17,
        speaker: "System",
        text: "Booked: Tomorrow 9:30 AM · Implant Consult · SMS & Calendar Invite Sent",
      },
    ],
  },
  {
    id: "multilingual",
    title: "Multi-Language Support",
    subtitle: "English · French · German · Italian",
    durationSec: 20,
    badge: "EN · FR · DE · IT",
    metric: "Auto-Detects Caller Language",
    accent: "from-indigo-500/25 via-cyan-500/10 to-transparent",
    previewTags: ["Paris", "Berlin", "Milan", "London"],
    lines: [
      {
        atSec: 0,
        speaker: "System",
        text: "Caller connected from Paris (+33) — auto-switching to French...",
      },
      {
        atSec: 2,
        speaker: "Patient",
        lang: "fr-FR",
        text: "Bonjour, je voudrais prendre rendez-vous pour un détartrage cette semaine.",
      },
      {
        atSec: 7,
        speaker: "StarBot AI",
        lang: "fr-FR",
        text: "Bonjour ! Bien sûr, nous avons une disponibilité jeudi à 14h30 avec le Dr. Dubois. Souhaitez-vous confirmer ?",
      },
      {
        atSec: 13,
        speaker: "Patient",
        lang: "fr-FR",
        text: "Oui, jeudi 14h30 c'est parfait, merci.",
      },
      {
        atSec: 17,
        speaker: "System",
        text: "Confirmed in French · GDPR Notice Logged · WhatsApp Reminder Scheduled",
      },
    ],
  },
  {
    id: "calendar-booking",
    title: "Calendar Booking in Real-Time",
    subtitle: "Patient books slot without human staff",
    durationSec: 20,
    badge: "LIVE CALENDAR SYNC",
    metric: "85% Fewer No-Shows",
    accent: "from-emerald-500/25 via-cyan-500/10 to-transparent",
    previewTags: ["Cal.com", "WhatsApp", "No-Show Rescue"],
    lines: [
      {
        atSec: 0,
        speaker: "System",
        text: "Checking live specialist availability across 3 clinic calendars...",
      },
      {
        atSec: 2,
        speaker: "StarBot AI",
        lang: "en-US",
        text: "I see openings on Wednesday at 11:00 AM or Thursday at 4:15 PM. Which works best for you?",
      },
      {
        atSec: 8,
        speaker: "Patient",
        lang: "en-US",
        text: "Thursday at 4:15 PM works great.",
      },
      {
        atSec: 12,
        speaker: "StarBot AI",
        lang: "en-US",
        text: "You're booked for Thursday at 4:15 PM. I've sent your WhatsApp reminder and reschedule link.",
      },
      {
        atSec: 17,
        speaker: "System",
        text: "Slot Locked · 24h & 2h Automated No-Show Reminders Armed",
      },
    ],
  },
];

function ThumbnailVisual({ scenario }: { scenario: PrototypeScenario }) {
  return (
    <div
      className={`absolute inset-0 bg-gradient-to-br ${scenario.accent} bg-[#08090d] p-5 flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-cyan-300 tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          {scenario.badge}
        </span>
        <span className="text-[10px] font-mono text-zinc-400">
          00:{String(scenario.durationSec).padStart(2, "0")}
        </span>
      </div>

      {/* Simulated waveform & call card */}
      <div className="my-auto flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-cyan-400/30 flex items-center justify-center text-cyan-300">
          {scenario.id === "after-hours" ? (
            <Mic className="w-6 h-6" />
          ) : scenario.id === "multilingual" ? (
            <Globe2 className="w-6 h-6" />
          ) : (
            <CalendarCheck className="w-6 h-6" />
          )}
        </div>

        <div className="flex items-end gap-1 h-7">
          {[35, 70, 50, 95, 60, 85, 45, 75, 40, 80, 55, 65].map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-cyan-400/60 group-hover:bg-cyan-300 transition-colors"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-1.5">
          {scenario.previewTags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-[10px] text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="h-10" />
    </div>
  );
}

export default function PrototypeVideos() {
  const [active, setActive] = useState<PrototypeScenario | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const spokenIndexRef = useRef<number>(-1);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const openScenario = (scenario: PrototypeScenario) => {
    stopSpeech();
    spokenIndexRef.current = -1;
    setActive(scenario);
    setElapsed(0);
    setIsPlaying(true);
  };

  const closeModal = () => {
    stopSpeech();
    setIsPlaying(false);
    setActive(null);
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (isPlaying) {
      v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [isPlaying, active]);

  useEffect(() => {
    if (!active || !isPlaying) return;
    const interval = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 0.25 >= active.durationSec) {
          setIsPlaying(false);
          return active.durationSec;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => clearInterval(interval);
  }, [active, isPlaying]);

  useEffect(() => {
    if (!active || !isPlaying || muted) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const currentIdx = active.lines.reduce(
      (acc, line, idx) => (elapsed >= line.atSec ? idx : acc),
      -1
    );

    if (currentIdx > spokenIndexRef.current && currentIdx >= 0) {
      spokenIndexRef.current = currentIdx;
      const line = active.lines[currentIdx];
      if (line.speaker !== "System") {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(line.text);
        if (line.lang) utter.lang = line.lang;
        utter.rate = 1.05;
        utter.pitch = line.speaker === "StarBot AI" ? 1.05 : 0.95;
        window.speechSynthesis.speak(utter);
      }
    }
  }, [active, elapsed, isPlaying, muted]);

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const visibleLines = active
    ? active.lines.filter((l) => elapsed >= l.atSec)
    : [];

  return (
    <section className="py-24 px-6 relative z-30 bg-[#050507]">
      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-300 mb-3 block">
            Real Prototypes. Real Results.
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F7] mb-4">
            See It Working Before You Buy
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Business owners don&apos;t buy promises — they buy proof. Click any prototype below to watch and hear our AI voice receptionist handling real clinic calls.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              type="button"
              onClick={() => openScenario(scenario)}
              className="group relative aspect-video bg-[#08090d] rounded-2xl overflow-hidden cursor-pointer border border-white/[0.1] hover:border-cyan-400/60 transition-all text-left focus:outline-none focus:border-cyan-400"
            >
              <ThumbnailVisual scenario={scenario} />

              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                <div className="w-14 h-14 rounded-full bg-cyan-400 flex items-center justify-center shadow-[0_0_32px_rgba(34,211,238,0.45)] group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black via-black/85 to-transparent">
                <h4 className="text-lg font-light text-[#F5F5F7] mb-0.5">
                  {scenario.title}
                </h4>
                <p className="text-xs text-zinc-400">{scenario.subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-zinc-500 uppercase tracking-[0.2em] mb-4">
            Want a custom demo for your clinic?
          </p>
          <a
            href="#eligibility"
            className="inline-block px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-300 transition-colors text-sm"
          >
            Request Custom Demo
          </a>
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl bg-[#0a0b10] border border-cyan-500/30 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-400 block">
                  {active.badge} · {active.metric}
                </span>
                <h3 className="text-lg font-light text-white">{active.title}</h3>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close prototype video"
                className="p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-zinc-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video + Synchronized Call Transcript Stage */}
            <div className="relative min-h-[320px] bg-[#050507] p-6 flex flex-col justify-between overflow-hidden">
              <video
                ref={videoRef}
                src="/videos/hero-ambient.mp4"
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
              />

              <div className="relative z-10 space-y-3 max-h-[260px] overflow-y-auto pr-1">
                {visibleLines.map((line, i) => (
                  <div
                    key={i}
                    className={`rounded-xl px-4 py-3 text-sm border ${
                      line.speaker === "StarBot AI"
                        ? "bg-cyan-500/10 border-cyan-400/30 text-cyan-50"
                        : line.speaker === "Patient"
                        ? "bg-white/[0.05] border-white/[0.1] text-zinc-200"
                        : "bg-emerald-500/10 border-emerald-400/30 text-emerald-300 font-mono text-xs"
                    }`}
                  >
                    <span className="text-[10px] uppercase tracking-widest opacity-70 block mb-1">
                      {line.speaker}
                    </span>
                    {line.text}
                  </div>
                ))}
              </div>

              {/* Scrubber & Controls */}
              <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.08] space-y-3">
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-400 transition-all duration-200"
                    style={{
                      width: `${Math.min(100, (elapsed / active.durationSec) * 100)}%`,
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (elapsed >= active.durationSec) {
                          spokenIndexRef.current = -1;
                          setElapsed(0);
                          setIsPlaying(true);
                        } else {
                          if (isPlaying) stopSpeech();
                          setIsPlaying((p) => !p);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" /> Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" /> Play
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        stopSpeech();
                        spokenIndexRef.current = -1;
                        setElapsed(0);
                        setIsPlaying(true);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/[0.08] text-zinc-200 text-xs cursor-pointer hover:bg-white/[0.15]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Replay
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (!muted) stopSpeech();
                        setMuted((m) => !m);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/[0.08] text-zinc-200 text-xs cursor-pointer hover:bg-white/[0.15]"
                    >
                      {muted ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" /> Muted
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" /> Voice Audio On
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                    <span>
                      00:{String(Math.floor(elapsed)).padStart(2, "0")} / 00:
                      {String(active.durationSec).padStart(2, "0")}
                    </span>
                    <a
                      href="#voice-demo"
                      onClick={closeModal}
                      className="text-cyan-300 hover:underline font-sans font-semibold"
                    >
                      Try Live Call →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
