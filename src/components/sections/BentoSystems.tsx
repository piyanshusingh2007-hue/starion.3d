"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const CHAPTERS = [
  {
    id: "starbot",
    num: "01",
    badge: "FRONT DOOR INFRASTRUCTURE",
    title: "StarBot — Answer & Book",
    ideal: "Premier Clinics, Medical Practices & High-Volume Service Businesses",
    summary:
      "StarBot acts as an always-on AI voice and chat concierge trained on your exact operational protocols. It answers every call and web enquiry in under half a second, qualifies intent, books directly into your live calendar, and executes automated reminders to eliminate no-shows.",
    caps: [
      { n: "24/7 AI Voice & Web Reception", d: "Handles simultaneous inbound calls and website conversations without hold times." },
      { n: "Direct Calendar Synchronization", d: "Books, reschedules, and routes appointments natively into Cal.com or Calendly." },
      { n: "Automated No-Show Shield", d: "Multi-touch confirmation workflows that protect high-value practitioner hours." },
    ],
    stats: [
      { l: "Answer Latency", v: "< 400ms" },
      { l: "Capture Rate", v: "99.4%" },
      { l: "Show-Up Lift", v: "+42%" },
    ],
  },
  {
    id: "starpipeline",
    num: "02",
    badge: "AUTONOMOUS ACQUISITION",
    title: "StarPipeline — Find & Contact",
    ideal: "B2B Agencies, Consulting Firms & High-Ticket Enterprise Sales Teams",
    summary:
      "StarPipeline merges autonomous AI SDR prospecting with precision paid acquisition. Our intelligence layer identifies high-intent decision-makers, crafts personalized multi-channel outreach sequences, and pairs outbound momentum with AI-optimized Meta and Google campaigns.",
    caps: [
      { n: "Autonomous AI SDR Engine", d: "Scrapes buyer signals, enriches company data, and initiates tailored outreach at scale." },
      { n: "Hyper-Targeted Lead Intelligence", d: "Filters prospects by exact revenue, tech stack, and buying readiness criteria." },
      { n: "AI-Managed Meta & Google Ads", d: "Algorithmic creative testing and conversion tracking wired straight to booked calls." },
    ],
    stats: [
      { l: "Pipeline Lift", v: "3.8x" },
      { l: "Verification", v: "100% Enriched" },
      { l: "Handoff", v: "Automated" },
    ],
  },
  {
    id: "starflow",
    num: "03",
    badge: "LIFECYCLE & RETENTION",
    title: "StarFlow — Nurture & Automate",
    ideal: "E-Commerce Brands, Digital Platforms & Subscriber-Driven Businesses",
    summary:
      "StarFlow connects your capture forms, CRM stages, and lifecycle email architecture into a self-operating conversion loop. From instant welcome onboarding and abandoned-cart recovery to dormant subscriber reactivation, every lead receives behavior-triggered messaging automatically.",
    caps: [
      { n: "End-to-End Workflow Orchestration, Automation", d: "Connects forms, webhooks, CRM pipelines, and notifications in real time." },
      { n: "Lifecycle Email Sequences", d: "Automated welcome, cart recovery, and re-engagement flows engineered for conversion." },
      { n: "Continuous Subject & CTA Testing", d: "Data-driven split testing across Brevo, Mailchimp, or Kit infrastructure." },
      { n: "Custom Workflow Automations", d: "Complete customized workflow automations engineered around your exact internal operations, APIs, and multi-step logic." },
    ],
    stats: [
      { l: "Recovered Revenue", v: "+34%" },
      { l: "Follow-Up Speed", v: "Instant" },
      { l: "Admin Saved", v: "85%" },
    ],
  },
  {
    id: "starion-core",
    num: "04",
    badge: "UNIFIED REVENUE ARCHITECTURE",
    title: "Starion Core — Unified Revenue System",
    ideal: "Category Leaders & Scaling Organizations Ready to Consolidate Systems 01–03",
    summary:
      "Starion Core is our flagship full-stack deployment. It unifies StarBot, StarPipeline, and StarFlow inside one custom-engineered CRM, booking, and autonomous follow-up backbone—giving leadership complete visibility from first touch to closed revenue.",
    caps: [
      { n: "Complete 3-System Consolidation", d: "Front-door reception, outbound acquisition, and lifecycle nurture wired as one." },
      { n: "Bespoke CRM & Data Backbone", d: "Custom database schemas, webhooks, and unified executive revenue reporting." },
      { n: "Dedicated Systems Engineering", d: "Private cohort deployment, continuous tuning, and priority architectural support." },
    ],
    stats: [
      { l: "Stack Unified", v: "100%" },
      { l: "Sync Latency", v: "Real-Time" },
      { l: "Access", v: "Invitation Only" },
    ],
  },
];

export default function BentoSystems() {
  return (
    <section id="systems" className="relative z-10 w-full">
      <div className="max-w-[1520px] mx-auto px-6 md:px-12 pt-24 pb-8">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.28em] uppercase text-cyan-300 mb-3">
          THE 4 CONSOLIDATED ARCHITECTURES
        </span>
        <h2 className="text-3xl md:text-6xl font-light tracking-tight text-[#F5F5F7] mb-4 max-w-4xl">
          Four Systems. Engineered for Total Operational Leverage.
        </h2>
        <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-2xl">
          Every Starion deployment replaces fragmented tools with autonomous infrastructure—tailored privately for selected partners.
        </p>
      </div>

      <div>
        {CHAPTERS.map((c, idx) => {
          const isRight = idx % 2 === 1;
          return (
            <div key={c.id} className="relative w-full min-h-screen flex items-center">
              <div className="relative z-10 w-full max-w-[1520px] mx-auto px-6 md:px-12 py-24">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.8 }}
                  className={`max-w-xl space-y-6 ${isRight ? "ml-auto" : "mr-auto"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-cyan-400 tracking-widest">
                      {c.num} //
                    </span>
                    <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-zinc-400">
                      {c.badge}
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-5xl font-light tracking-tight text-[#F5F5F7] drop-shadow-[0_2px_24px_rgba(0,0,0,0.9)]">
                    {c.title}
                  </h3>

                  <p className="text-xs uppercase tracking-[0.18em] text-cyan-300/90">
                    Built for: {c.ideal}
                  </p>

                  <p className="text-zinc-200 text-base md:text-lg leading-relaxed font-light drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)]">
                    {c.summary}
                  </p>

                  <div className="space-y-4 pt-2 border-t border-white/[0.12]">
                    {c.caps.map((cap) => (
                      <div key={cap.n} className="flex items-start gap-3 pt-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                        <div>
                          <div className="text-sm font-medium text-white">{cap.n}</div>
                          <div className="text-xs md:text-sm text-zinc-300 mt-0.5 leading-relaxed">
                            {cap.d}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-8 pt-4 border-t border-white/[0.12]">
                    {c.stats.map((s) => (
                      <div key={s.l}>
                        <div className="text-lg md:text-xl font-light text-cyan-300 font-mono">{s.v}</div>
                        <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 mt-0.5">{s.l}</div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <a
                      href="#eligibility"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-[0.16em] hover:bg-cyan-300 transition-colors"
                    >
                      Request {c.title.split("—")[0].trim()} <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
