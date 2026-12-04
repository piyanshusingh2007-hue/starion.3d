"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

export default function EligibilityPortal() {
  const [name, setName] = useState("");
  const [site, setSite] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => { e.preventDefault(); if (!name.trim() || !email.trim()) return; const res = await fetch("https://api.web3forms."+"com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ access_key: "2be89897-8535-4d39-b2ce-1bbca837ee2b", subject: "Starion Eligibility Request: " + name, from_name: "Starion Partner Portal", name, site, email, botcheck: false }) }); const data = await res.json(); if (data.success) setDone(true); };

  return (
    <section id="eligibility" className="relative py-28 px-6 md:px-12 max-w-5xl mx-auto">
      <div className="rounded-3xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl p-8 md:p-14 shadow-2xl">
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs tracking-[0.2em] uppercase bg-white/[0.05] border border-white/[0.1] text-zinc-300 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            Instant Autonomous Deployment
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-3">
            Submit Your Details.
          </h2>
          <p className="text-zinc-400 max-w-xl text-sm md:text-base leading-relaxed">
            Starion onboards a capped cohort of partners each quarter. Share your details below for our private eligibility review.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.form
              key="f"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-4 rounded-xl bg-white/[0.03] border border-white/[0.1] text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  required
                  placeholder="Website (e.g. yoursite.com)"
                  value={site}
                  onChange={(e) => setSite(e.target.value)}
                  className="w-full px-4 py-4 rounded-xl bg-white/[0.03] border border-white/[0.1] text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-4 rounded-xl bg-white/[0.03] border border-white/[0.1] text-white placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
                <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                  Private Cohort Review · No Public Pricing
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-[0.16em] hover:bg-cyan-300 transition-colors cursor-pointer"
                >
                  Submit Your Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.form>
          ) : (
            <motion.div
              key="s"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="py-12 text-center max-w-lg mx-auto space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center mx-auto text-cyan-300">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl md:text-3xl font-light text-white">
                Submission Received
              </h3>
              <p className="text-zinc-300 text-base leading-relaxed">
                We will connect to you shortly after eligibility check.
              </p>
              <button
                type="button"
                onClick={() => {
                  setName("");
                  setSite("");
                  setEmail("");
                  setDone(false);
                }}
                className="mt-4 text-xs uppercase tracking-widest text-zinc-400 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Submit Another Request
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}