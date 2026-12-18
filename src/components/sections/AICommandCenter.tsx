"use client";

import { useState } from "react";
import { Bot, Layers, Shield, Cpu, Globe, Activity } from "lucide-react";

const AGENTS = [
  {
    name: "Lead Researcher",
    role: "Agent-Reach + ECC",
    icon: <Globe color="text-cyan-400" />,
    description: "Finds businesses on X, Reddit, YouTube, GitHub. Scores them by need.",
    status: "Active",
    color: "border-cyan-500/30",
  },
  {
    name: "Outreach Writer",
    role: "Sellbird + Claude Code",
    icon: <Activity color="text-purple-400" />,
    description: "Writes personalized cold emails. Nothing sends without your approval.",
    status: "Drafting",
    color: "border-purple-500/30",
  },
  {
    name: "Voice AI Receptionist",
    role: "Dograh + OpenWhispr",
    icon: <Bot color="text-orange-400" />,
    description: "Answers calls, qualifies leads, books appointments 24/7.",
    status: "Live",
    color: "border-orange-500/30",
  },
  {
    name: "Demo Animator",
    role: "claude-animate-skills",
    icon: <Layers color="text-green-400" />,
    description: "Turns any question into a 3D animated explainer video.",
    status: "Ready",
    color: "border-green-500/30",
  },
  {
    name: "Sales Engineer",
    role: "Agency-Agents",
    icon: <Cpu color="text-blue-400" />,
    description: "Runs demos, handles objections, closes deals.",
    status: "Standby",
    color: "border-blue-500/30",
  },
  {
    name: "Compliance Checker",
    role: "Agency-Agents",
    icon: <Shield color="text-red-400" />,
    description: "Ensures every outreach is legal and compliant.",
    status: "Monitoring",
    color: "border-red-500/30",
  },
];

export default function AICommandCenter() {
  const [activeAgent, setActiveAgent] = useState(0);

  return (
    <section id="aicmd" className="py-24 px-6 relative z-30 bg-[#050507]">
      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-400 mb-3 block">
            AI Agent Team
          </span>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight text-[#F5F5F7] mb-4">
            Your Full Revenue Team in One Command Center
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            All repos integrated. One dashboard. Every agent works together to find, qualify, and close customers.
          </p>
        </div>

        {/* Agent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {AGENTS.map((agent, i) => (
            <div
              key={agent.name}
              onClick={() => setActiveAgent(i)}
              className={`border rounded-2xl p-5 bg-[#0a0a0a]/50 cursor-pointer hover:bg-[#0a0a0a]/90 hover:border-cyan-500/50 transition-all ${activeAgent === i ? "border-cyan-500 bg-[#0a0a0a]/80" : agent.color}`}
            >
              <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center mb-4">
                {agent.icon}
              </div>
              <h4 className="text-sm font-light text-[#F5F5F7] mb-1">{agent.name}</h4>
              <p className="text-[10px] text-zinc-500 mb-3">{agent.role}</p>
              <span className={`text-[9px] uppercase tracking-[0.15em] font-bold px-2 py-0.5 rounded ${activeAgent === i ? "bg-cyan-500 text-black" : "bg-white/[0.05] text-zinc-500"}`}>
                {agent.status}
              </span>
            </div>
          ))}
        </div>

        {/* Active Agent Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="border border-white/[0.08] rounded-2xl p-8 bg-[#0a0a0a]/50 h-full">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                {AGENTS[activeAgent].icon}
              </div>
              <div>
                <h3 className="text-2xl font-light text-[#F5F5F7] mb-1">{AGENTS[activeAgent].name}</h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{AGENTS[activeAgent].role}</p>
              </div>
            </div>
            <p className="text-zinc-300 leading-relaxed mb-6">{AGENTS[activeAgent].description}</p>

            <div className="space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-white/[0.05]">
                <span className="text-sm text-zinc-400">Tasks Completed</span>
                <span className="text-sm font-bold text-[#F5F5F7]">{["1,247", "452", "890", "12", "34", "200"][activeAgent]}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-white/[0.05]">
                <span className="text-sm text-zinc-400">Success Rate</span>
                <span className="text-sm font-bold text-[#F5F5F7]">{["94%", "89%", "98%", "100%", "92%", "100%"][activeAgent]}</span>
              </div>
              <div className="flex items-center justify-between py-3 border-b border-white/[0.05]">
                <span className="text-sm text-zinc-400">Last Active</span>
                <span className="text-sm font-bold text-[#F5F5F7]">2 minutes ago</span>
              </div>
            </div>
          </div>

          <div className="border border-white/[0.08] rounded-2xl p-8 bg-[#0a0a0a]/50 h-full">
            <h4 className="text-lg font-light text-[#F5F5F7] mb-6">Agent Workflow</h4>
            <div className="space-y-4">
              {[
                "Research: Agent-Reach scans X, Reddit, YouTube, GitHub for buyer signals",
                "Score: ECC evaluates each prospect by need, budget, urgency",
                "Write: Sellbird drafts personalized cold email per prospect",
                "Approve: You review every message before it sends",
                "Reply: AI reads responses, flags interested buyers",
                "Close: Sales Engineer runs demo, Compliance signs off",
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${i < 3 ? "bg-cyan-500 text-black" : "bg-zinc-800 text-zinc-400"}`}>
                    {i + 1}
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
