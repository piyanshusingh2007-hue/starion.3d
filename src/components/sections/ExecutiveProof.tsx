"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Calculator, CheckCircle2, Code2, PhoneCall, Calendar, Database, Sparkles } from "lucide-react";

const LOGS = [
  { t: "11:42 PM", h: "Inbound Enquiry Answered", d: "High-intent prospect qualified via 24/7 Voice & Chat Concierge", I: PhoneCall },
  { t: "11:44 PM", h: "Calendar Slot Locked", d: "Consultation booked directly into Cal.com with SMS confirmation", I: Calendar },
  { t: "11:44 PM", h: "Unified CRM Synced", d: "Lead profile, intent score & workflow triggers written to core database", I: Database },
];
const STACK = ["OpenAI", "Vapi Voice AI", "Twilio", "n8n Orchestration", "Botpress", "Cal.com", "HubSpot", "PostgreSQL", "Docker"];

export default function ExecutiveProof() {
  const [missed, setMissed] = useState(4);
  const [val, setVal] = useState(1800);
  const leak = missed * 52 * val;
  return (
    <section className="relative py-28 px-6 md:px-12 max-w-[1520px] mx-auto border-t border-white/[0.06] space-y-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-5 rounded-[32px] bg-white/[0.025] border border-white/[0.08] p-8 md:p-10 space-y-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.26em] uppercase text-cyan-300"><Activity className="w-3.5 h-3.5" /> LIVE TELEMETRY</span>
            <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-400/20">24/7 ACTIVE</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-light text-white">Captures Revenue While Your Team Sleeps.</h3>
          <div className="space-y-3">
            {LOGS.map((l) => (
              <div key={l.h} className="p-4 rounded-2xl bg-[#050507]/80 border border-white/[0.07] flex items-start gap-3.5">
                <l.I className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="flex justify-between"><span className="text-sm font-medium text-white">{l.h}</span><span className="text-[11px] font-mono text-zinc-500">{l.t}</span></div>
                  <p className="text-xs text-zinc-400 mt-1">{l.d}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-7 rounded-[32px] bg-white/[0.025] border border-white/[0.08] p-8 md:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.26em] uppercase text-cyan-300"><Calculator className="w-3.5 h-3.5" /> THE MATH OF DOING NOTHING</span>
            <h3 className="text-2xl md:text-4xl font-light text-white">Quantify Your Uncaptured Pipeline.</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-2xl bg-[#050507]/80 border border-white/[0.07] space-y-3">
                <div className="flex justify-between text-xs uppercase text-zinc-400"><span>Missed Leads / Week</span><span className="font-mono text-white">{missed}</span></div>
                <input type="range" min={1} max={25} value={missed} onChange={(e) => setMissed(Number(e.target.value))} className="w-full accent-cyan-400" />
              </div>
              <div className="p-5 rounded-2xl bg-[#050507]/80 border border-white/[0.07] space-y-3">
                <div className="flex justify-between text-xs uppercase text-zinc-400"><span>Avg. Client Value</span><span className="font-mono text-white">${val.toLocaleString("en-US")}</span></div>
                <input type="range" min={500} max={10000} step={250} value={val} onChange={(e) => setVal(Number(e.target.value))} className="w-full accent-cyan-400" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]">
            <div className="p-5 rounded-2xl bg-red-500/[0.06] border border-red-400/20"><div className="text-[11px] uppercase tracking-[0.2em] text-red-300/80">Annual Revenue Leaking</div><div className="text-3xl font-light text-white font-mono mt-1">${leak.toLocaleString("en-US")}</div></div>
            <div className="p-5 rounded-2xl bg-cyan-500/[0.08] border border-cyan-400/30"><div className="text-[11px] uppercase tracking-[0.2em] text-cyan-300">Target Starion Recovery</div><div className="text-3xl font-light text-cyan-200 font-mono mt-1">+${Math.round(leak * 0.78).toLocaleString("en-US")}/yr</div></div>
          </div>
        </motion.div>
      </div>

      </section>
  );
}