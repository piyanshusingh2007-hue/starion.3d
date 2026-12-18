"use client";

import React, { useEffect, useState } from "react";
import { Mic, PhoneOff, RotateCcw } from "lucide-react";

type VoiceStatus = "loading" | "idle" | "connecting" | "connected" | "failed";

export default function VoiceDemo() {
  const [status, setStatus] = useState<VoiceStatus>("loading");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasNativeButton, setHasNativeButton] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const syncFromDom = () => {
      if (cancelled) return;
      const container = document.getElementById("dograh-inline-container");
      if (!container) return;
      const btn = container.querySelector(
        "#dograh-inline-start-btn, #dograh-inline-end-btn"
      );
      setHasNativeButton(Boolean(btn));
    };

    const bindWidget = () => {
      const w = window.DograhWidget;
      if (!w) return false;

      w.onReady?.(() => {
        if (cancelled) return;
        setStatus((prev) => (prev === "loading" ? "idle" : prev));
        syncFromDom();
      });

      w.onStatusChange?.((nextStatus, _title, subtext) => {
        if (cancelled) return;
        if (
          nextStatus === "idle" ||
          nextStatus === "connecting" ||
          nextStatus === "connected" ||
          nextStatus === "failed"
        ) {
          setStatus(nextStatus);
        }
        if (nextStatus === "failed" && subtext) {
          setErrorMsg(subtext);
        } else if (nextStatus === "connecting" || nextStatus === "connected") {
          setErrorMsg(null);
        }
        setTimeout(syncFromDom, 0);
      });

      w.onError?.((err) => {
        if (cancelled) return;
        setStatus("failed");
        setErrorMsg(
          err?.message ||
            "Could not connect to voice agent. Please allow microphone access and try again."
        );
      });

      const currentState = w.getState?.();
      if (currentState?.isInitialized) {
        setStatus((currentState.connectionStatus as VoiceStatus) || "idle");
        w.refresh?.();
      } else {
        w.init?.();
      }
      syncFromDom();
      return true;
    };

    if (!bindWidget()) {
      const onLoaded = () => bindWidget();
      window.addEventListener("dograh-widget-loaded", onLoaded);
      const timer = setInterval(() => {
        if (bindWidget()) clearInterval(timer);
      }, 300);
      return () => {
        cancelled = true;
        window.removeEventListener("dograh-widget-loaded", onLoaded);
        clearInterval(timer);
      };
    }

    return () => {
      cancelled = true;
    };
  }, []);

  const handleManualAction = async () => {
    if (status === "loading" || status === "connecting") return;
    setErrorMsg(null);
    const w = window.DograhWidget;
    if (!w) {
      setErrorMsg("Voice widget is still loading. Please wait a moment and click again.");
      return;
    }

    try {
      if (status === "connected" || status === "connecting") {
        w.stop?.();
        return;
      }
      setStatus("connecting");
      if (navigator.mediaDevices?.getUserMedia) {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        s.getTracks().forEach((t) => t.stop());
      }
      if (!w.getState?.().isInitialized) {
        await w.init?.();
      }
      await w.start?.();
    } catch (err) {
      setStatus("failed");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Microphone access or connection failed. Please allow mic permissions."
      );
    }
  };

  return (
    <section
      id="voice-demo"
      className="py-24 px-6 relative z-30 bg-[#0a0a0a] border-t border-white/[0.05]"
    >
      <style>{`
        #dograh-inline-container.dograh-inline-container {
          min-height: 220px;
          padding: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          color: #F5F5F7;
        }
        #dograh-inline-container .dograh-inline-status-text {
          color: #F5F5F7;
          font-size: 20px;
          font-weight: 400;
        }
        #dograh-inline-container .dograh-inline-status-subtext {
          color: #a1a1aa;
          font-size: 14px;
        }
        #dograh-inline-container .dograh-inline-btn-start {
          background: #22d3ee !important;
          color: #050507 !important;
          border-radius: 9999px !important;
          padding: 14px 36px !important;
          font-weight: 700 !important;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-size: 13px !important;
          box-shadow: 0 0 32px rgba(34, 211, 238, 0.35) !important;
        }
        #dograh-inline-container .dograh-inline-btn-start:hover {
          background: #67e8f9 !important;
          color: #050507 !important;
        }
        #dograh-inline-container .dograh-inline-btn-end {
          background: #ef4444 !important;
          color: #ffffff !important;
          border-radius: 9999px !important;
          padding: 14px 36px !important;
          font-weight: 700 !important;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-size: 13px !important;
        }
      `}</style>

      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-300 mb-3 block">
            Live Voice AI Demo
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F7] mb-4">
            Try Our AI Voice Receptionist
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Click &ldquo;Talk to Agent&rdquo; below and allow microphone access to speak to a live AI voice receptionist in English, French, German, or Italian.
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
              className="w-full min-h-[460px] bg-[#050507] border-2 border-cyan-500/30 rounded-2xl flex flex-col justify-between p-6 relative overflow-hidden"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />

              <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      status === "connected"
                        ? "bg-emerald-400 animate-pulse"
                        : status === "failed"
                        ? "bg-red-500"
                        : "bg-cyan-400 animate-pulse"
                    }`}
                  />
                  <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">
                    {status === "connected"
                      ? "LIVE • CALL IN PROGRESS"
                      : status === "connecting"
                      ? "CONNECTING • ALLOW MICROPHONE"
                      : "LIVE • VOICE AI ACTIVE"}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">
                  Dograh WebRTC
                </span>
              </div>

              <div className="relative z-20 flex-1 flex flex-col items-center justify-center py-6">
                <div id="dograh-inline-container" />

                {!hasNativeButton && (
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center mx-auto border border-cyan-500/30">
                      <Mic className="w-8 h-8 text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        {status === "loading"
                          ? "Connecting Voice AI Widget..."
                          : "Ready to Speak with StarBot"}
                      </p>
                      <p className="text-zinc-400 text-xs mt-1">
                        Click below and allow microphone access
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={status === "loading" || status === "connecting"}
                      onClick={handleManualAction}
                      className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-cyan-400 text-black font-bold text-xs uppercase tracking-widest hover:bg-cyan-300 transition-colors cursor-pointer shadow-[0_0_32px_rgba(34,211,238,0.35)]"
                    >
                      {status === "connected" || status === "connecting" ? (
                        <>
                          <PhoneOff className="w-4 h-4" />
                          End Call
                        </>
                      ) : status === "failed" ? (
                        <>
                          <RotateCcw className="w-4 h-4" />
                          Retry Voice Demo
                        </>
                      ) : (
                        <>
                          <Mic className="w-4 h-4" />
                          Talk to Agent
                        </>
                      )}
                    </button>
                  </div>
                )}

                {errorMsg && (
                  <p className="mt-4 text-xs text-red-400 text-center max-w-sm" role="alert">
                    {errorMsg}
                  </p>
                )}
              </div>

              <div className="relative z-10 text-center text-[11px] text-zinc-500 border-t border-white/[0.06] pt-3">
                Speaks English · Français · Deutsch · Italiano — Powered by Dograh
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
