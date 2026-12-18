import { ArrowRight, Mail, Globe, Bot, Layers, Shield, Cpu, Activity, Target, Users, DollarSign } from "lucide-react";
import LeadGenDashboard from "@/components/sections/LeadGenDashboard";
import AICommandCenter from "@/components/sections/AICommandCenter";
import AnimationShowcase from "@/components/sections/AnimationShowcase";

export default function CustomerAcquisitionPage() {
  return (
    <div className="min-h-screen bg-[#050507] text-[#F5F5F7] font-sans antialiased overflow-x-hidden">
      <div className="max-w-[1520px] mx-auto px-6 md:px-12 pt-24 pb-8">
        <div className="mb-16">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.28em] uppercase text-cyan-300 mb-3 block">
            Customer Acquisition System
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-[#F5F5F7] mb-4 max-w-5xl">
            Every Repo. One System. Paying Customers.
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl">
            We integrated Sellbird, Agent-Reach, Dograh, ECC, Agency-Agents, claude-animate-skills, and every tool we tested — into one customer acquisition machine. No cold calling. No template emails. Just personalized outreach that books meetings.
          </p>
        </div>

        {/* Hero metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {[
            { label: "Prospects Found/Month", value: "1,247", icon: <Users color="text-cyan-400" /> },
            { label: "Personalized Emails", value: "3,420", icon: <Mail color="text-purple-400" /> },
            { label: "Meetings Booked", value: "68", icon: <Target color="text-orange-400" /> },
            { label: "Revenue Pipeline", value: "₹34L", icon: <DollarSign color="text-green-400" /> },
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

        <LeadGenDashboard />
        <AICommandCenter />
        <AnimationShowcase />

        {/* How it works */}
        <section className="mt-24 border border-white/[0.05] rounded-3xl p-12 bg-[#0a0a0a]">
          <h2 className="text-3xl md:text-4xl font-light text-[#F5F5F7] mb-12">The System in 4 Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Find", icon: <Globe color="text-cyan-400" />, desc: "Agent-Reach finds businesses on X, Reddit, YouTube, GitHub that need you." },
              { step: 2, title: "Write", icon: <Mail color="text-purple-400" />, desc: "Sellbird writes personalized cold emails based on each business's actual website." },
              { step: 3, title: "Approve", icon: <Shield color="text-blue-400" />, desc: "You review every message. Nothing goes out without your sign-off. Compliance checks legality." },
              { step: 4, title: "Close", icon: <DollarSign color="text-green-400" />, desc: "Sales Engineer runs the demo. Dograh voice books the meeting. You get paid." },
            ].map((s) => (
              <div key={s.step} className="border border-white/[0.08] rounded-2xl p-6 bg-[#0a0a0a]/50">
                <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center mb-4">{s.icon}</div>
                <h4 className="text-lg font-light text-[#F5F5F7] mb-2">{s.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 text-center">
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F7] mb-6">
            Start Getting Customers This Week
          </h2>
          <p className="text-zinc-400 mb-10 max-w-2xl mx-auto">No upfront ad spend. No cold calling. Just AI agents doing the outreach while you approve and close.</p>
          <button className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-300 transition-colors text-sm shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_80px_rgba(34,211,238,0.4)]">
            Launch Acquisition System
          </button>
        </section>
      </div>
    </div>
  );
}
