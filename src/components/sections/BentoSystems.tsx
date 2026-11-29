"use client";
import Spline from "@splinetool/react-spline";


import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import System3DCanvas from "@/components/System3DCanvas";

const CHAPTERS = [
  {
    id: "starbot",
    num: "01",
    badge: "FRONT DOOR INFRASTRUCTURE",
    title: "StarBot — Answer & Book",
    ideal: "Premier Clinics, Medical Practices & High-Volume Service Businesses",
    summary:
      "StarBot acts as an always-on AI voice and chat concierge trained on your exact operational protocols. It answers every call and web enquiry in under half a second, qualifies intent, books directly into your live calendar, and executes automated reminders to eliminate no-shows.",
    shape: "core-sphere",
    video: "/videos/starbot.mp4",
    caps: [
      {
        n: "24/7 AI Voice & Web Reception",
        d: "Handles simultaneous inbound calls and website conversations without hold times.",
      },
      {
        n: "Direct Calendar Synchronization",
        d: "Books, reschedules, and routes appointments natively into Cal.com or Calendly.",
      },
      {
        n: "Automated No-Show Shield",
        d: "Multi-touch confirmation workflows that protect high-value practitioner hours.",
      },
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
    shape: "orbital-rings",
    video: "/videos/starpipeline.mp4",
    caps: [
      {
        n: "Autonomous AI SDR Engine",
        d: "Scrapes buyer signals, enriches company data, and initiates tailored outreach at scale.",
      },
      {
        n: "Hyper-Targeted Lead Intelligence",
        d: "Filters prospects by exact revenue, tech stack, and buying readiness criteria.",
      },
      {
        n: "AI-Managed Meta & Google Ads",
        d: "Algorithmic creative testing and conversion tracking wired straight to booked calls.",
      },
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
    shape: "neural-knot",
    video: "/videos/starflow.mp4",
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
    shape: "monolith-lattice",
    video: "/videos/starion-core.mp4",
    caps: [
      {
        n: "Complete 3-System Consolidation",
        d: "Front-door reception, outbound acquisition, and lifecycle nurture wired as one.",
      },
      {
        n: "Bespoke CRM & Data Backbone",
        d: "Custom database schemas, webhooks, and unified executive revenue reporting.",
      },
      {
        n: "Dedicated Systems Engineering",
        d: "Private cohort deployment, continuous tuning, and priority architectural support.",
      },
    ],
    stats: [
      { l: "Stack Unified", v: "100%" },
      { l: "Sync Latency", v: "Real-Time" },
      { l: "Access", v: "Invitation Only" },
    ],
  },
];


function SplineBg({ url, active }: { url: string; active: boolean }) {
  const boxRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!document.querySelector("script[data-sv]")) {
      const sc = document.createElement("script");
      sc.type = "module";
      sc.src = "https://unpkg.com";
      sc.setAttribute("data-sv", "1");
      document.head.appendChild(sc);
    }
  }, []);
  useEffect(() => {
    if (!boxRef.current) return;
    if (active) {
      boxRef.current.innerHTML = `<spline-viewer url="${url}" style="width:100%;height:112%;display:block;"></spline-viewer>`;
    } else {
      boxRef.current.innerHTML = "";
    }
  }, [active, url]);
  return <div ref={boxRef} className="w-full h-full" />;
}

function Chapter({ c, idx }: { c: any; idx: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.45 });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

    return (
    <div
      ref={ref}
      className="relative py-20 lg:py-28 border-t border-white/[0.08] first:border-t-0"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={`lg:col-span-6 relative h-[420px] md:h-[520px] rounded-[36px] border border-white/[0.1] bg-[#08090d] overflow-hidden shadow-[0_0_70px_rgba(34,211,238,0.07)] ${
            idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
          }`}
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onError={(e) => {
              if (!e.currentTarget.src.endsWith("/videos/hero-ambient.mp4")) {
                e.currentTarget.src = "/videos/hero-ambient.mp4";
              }
            }}
            className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-screen"
          >
            <source src={c.video} type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,#050507_92%)]" />
          <div className="relative z-10 w-full h-full">
            <System3DCanvas shape={c.shape} active={inView} />
          </div>
          <div className="absolute bottom-5 inset-x-5 z-20 grid grid-cols-3 gap-2 rounded-2xl bg-[#050507]/85 border border-white/[0.1] px-4 py-3">
            {c.stats.map((s: any) => (
              <div key={s.l} className="text-center">
                <div className="text-xs md:text-sm font-semibold text-cyan-300 font-mono">
                  {s.v}
                </div>
                <div className="text-[10px] uppercase tracking-wider text-zinc-400 mt-0.5">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className={`lg:col-span-6 space-y-6 ${
            idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-cyan-400 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-400/30">
              SYSTEM {c.num}
            </span>
            <span className="text-[11px] font-bold tracking-[0.26em] uppercase text-zinc-400">
              {c.badge}
            </span>
          </div>
          <h3 className="text-3xl md:text-5xl font-light tracking-tight text-[#F5F5F7]">
            {c.title}
          </h3>
          <div className="inline-flex items-center gap-2 text-xs text-cyan-200/90 bg-white/[0.03] border border-white/[0.08] px-4 py-2 rounded-xl">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span>Built for: {c.ideal}</span>
          </div>
          <p className="text-zinc-300 text-base md:text-lg leading-relaxed font-light">
            {c.summary}
          </p>
          <div className="space-y-3 pt-2">
            {c.caps.map((cap: any) => (
              <div
                key={cap.n}
                className="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.07] flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <div>
                  <div className="text-sm font-medium text-white">{cap.n}</div>
                  <div className="text-xs md:text-sm text-zinc-400 mt-0.5 leading-relaxed">
                    {cap.d}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="pt-3 flex items-center justify-between gap-4">
            <span className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Custom Scoped · Eligibility Vetted
            </span>
            <a
              href="#eligibility"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-bold uppercase tracking-[0.16em] hover:bg-cyan-300 transition-colors"
            >
              Request {c.title.split("—")[0].trim()} <ArrowUpRight className="w-4 h-4" /></a></div></motion.div></div></div>);}export default function BentoSystems(){return(<section id="systems" className="relative py-24 px-6 md:px-12 max-w-[1520px] mx-auto"><div className="max-w-3xl mb-12"><span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[0.28em] uppercase bg-white/[0.04] border border-white/[0.1] text-cyan-300 mb-4">THE 4 CONSOLIDATED ARCHITECTURES</span><h2 className="text-3xl md:text-6xl font-light tracking-tight text-[#F5F5F7] mb-5">Four Systems. Engineered for Total Operational Leverage.</h2><p className="text-zinc-400 text-base md:text-lg leading-relaxed">Every Starion deployment replaces fragmented tools with autonomous infrastructure—tailored privately for selected partners.</p></div><div>{CHAPTERS.map((c,idx)=>(<Chapter key={c.id} c={c} idx={idx}/>))}</div></section>);}