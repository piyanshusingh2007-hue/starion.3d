"use client";

import { useState } from "react";
import { ArrowRight, Mail, Search, Target, Users, DollarSign, Zap } from "lucide-react";

const PROSPECTS = [
  { name: "Dental Clinic Pune", website: "dentalpune.com", score: 92, status: "Hot", value: "₹50,000" },
  { name: "Cosmetic Surgery Delhi", website: "cosmeticdelhi.in", score: 88, status: "Warm", value: "₹75,000" },
  { name: "Physio Center Mumbai", website: "physiomumbai.in", score: 85, status: "Warm", value: "₹40,000" },
  { name: "IVF Clinic Bangalore", website: "ivfbangalore.com", score: 78, status: "Cold", value: "₹1,00,000" },
  { name: "Skin Care Studio Chennai", website: "skincarechennai.in", score: 72, status: "Cold", value: "₹30,000" },
];

export default function LeadGenDashboard() {
  const [campaign, setCampaign] = useState("");
  const [emailsSent, setEmailsSent] = useState(0);
  const [replies, setReplies] = useState(0);
  const [meetings, setMeetings] = useState(0);

  return (
    <section id="leadgen" className="py-24 px-6 relative z-30 bg-[#050507] overflow-hidden">
      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-400 mb-3 block">
            Customer Acquisition Engine
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#F5F5F7] mb-4">
            Find & Close Customers on Autopilot
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Sellbird finds businesses that need you. Agent-Reach researches them. AI agents write personalized outreach. Nothing goes out until you approve.
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            { label: "Prospects Found", value: "1,247", icon: <Users color="text-cyan-400" />, color: "border-cyan-500/30" },
            { label: "Emails Sent", value: "3,420", icon: <Mail color="text-purple-400" />, color: "border-purple-500/30" },
            { label: "Replies", value: "412", icon: <Zap color="text-orange-400" />, color: "border-orange-500/30" },
            { label: "Meetings Booked", value: "68", icon: <DollarSign color="text-green-400" />, color: "border-green-500/30" },
          ].map((m) => (
            <div key={m.label} className="border border-white/[0.08] rounded-2xl p-6 bg-[#0a0a0a]/50">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium">{m.label}</span>
                <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center">{m.icon}</div>
              </div>
              <div className="text-3xl font-light text-[#F5F5F7]">{m.value}</div>
            </div>
          ))}
        </div>

        {/* Two columns: Prospects + Campaign */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Prospects List */}
          <div className="border border-white/[0.08] rounded-2xl p-6 bg-[#0a0a0a]/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-light text-[#F5F5F7]">Prospects Found by Agent-Reach</h3>
              <div className="flex items-center gap-2 text-xs text-cyan-400 font-bold uppercase tracking-[0.2em]">
                <Search size={14} /> Live Feed
              </div>
            </div>
            <div className="overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 border-b border-white/[0.05] mb-4">
                    <th className="pb-2 font-medium">Business</th>
                    <th className="pb-2 font-medium">Website</th>
                    <th className="pb-2 font-medium">Score</th>
                    <th className="pb-2 font-medium">Status</th>
                    <th className="pb-2 font-medium">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {PROSPECTS.map((p) => (
                    <tr key={p.name} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 text-sm text-[#F5F5F7] font-light">{p.name}</td>
                      <td className="py-3 text-sm text-zinc-400">{p.website}</td>
                      <td className="py-3 text-sm font-bold">
                        <span className={`px-2 py-0.5 rounded-full text-xs ${p.score > 85 ? "bg-green-500/20 text-green-400" : p.score > 75 ? "bg-orange-500/20 text-orange-400" : "bg-zinc-500/20 text-zinc-400"}`}>
                          {p.score}
                        </span>
                      </td>
                      <td className="py-3 text-sm">
                        <span className={`px-2 py-0.5 rounded-full text-xs ${p.status === "Hot" ? "bg-red-500/20 text-red-400" : p.status === "Warm" ? "bg-orange-500/20 text-orange-400" : "bg-zinc-500/20 text-zinc-400"}`}>
                          {p.status}
                        </span>
                      </td>
                      <td className="py-3 text-sm text-zinc-300">{p.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Campaign Builder */}
          <div className="border border-white/[0.08] rounded-2xl p-6 bg-[#0a0a0a]/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-light text-[#F5F5F7]">Sellbird Cold Outreach</h3>
              <div className="flex items-center gap-2 text-xs text-purple-400 font-bold uppercase tracking-[0.2em]">
                <Mail size={14} /> AI-Generated
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium mb-2">
                  What are you selling?
                </label>
                <textarea
                  value={campaign}
                  onChange={(e) => setCampaign(e.target.value)}
                  placeholder="e.g. AI voice receptionist for clinics..."
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl bg-[#050507] border border-white/[0.12] text-white focus:border-cyan-400 focus:outline-none transition-colors text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => setEmailsSent(emailsSent + 50)}
                  className="w-full py-3 border border-white/[0.12] rounded-xl text-white/[0.7] hover:bg-white/[0.05] transition-colors text-sm"
                >
                  Generate 50 Personalized Emails
                </button>
                <button
                  onClick={() => setReplies(replies + 5)}
                  className="w-full py-3 border border-cyan-500/30 rounded-xl text-cyan-400 hover:bg-cyan-500/10 transition-colors text-sm"
                >
                  Check for Replies
                </button>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-[#050507]/50 border border-white/[0.05]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-cyan-400">Last Email Draft</span>
                </div>
                <div className="text-xs text-zinc-300 leading-relaxed p-3 rounded bg-black/30 border border-white/[0.03]">
                  Hi [Name], I saw your website at [website]. I help clinics like yours capture after-hours enquiries with an AI voice receptionist that books directly into your calendar. One clinic using StarBot captured ₹2.4L in after-hours bookings last month. Want a 15-minute demo?
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 border border-white/[0.08] rounded-3xl p-12 bg-[#0a0a0a] text-center">
          <h3 className="text-3xl font-light text-[#F5F5F7] mb-4">Ready to get customers?</h3>
          <p className="text-zinc-400 mb-8 max-w-lg mx-auto">Start your first outreach campaign. We provide the AI agents, you approve every message.</p>
          <button className="px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-300 transition-colors">
            Start Campaign
          </button>
        </div>
      </div>
    </section>
  );
}
