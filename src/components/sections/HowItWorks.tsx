"use client";

"use client";

import { ArrowRight, Mic, Calendar, CheckCircle2 } from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="py-24 px-6 relative z-30 bg-[#050507] border-t border-white/[0.05]">
      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-300 mb-3 block">
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F7] mb-4">
            Three Steps to Never Miss a Patient
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="border border-white/[0.08] rounded-2xl p-8 bg-[#0a0a0a]/50 text-center">
            <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-6">
              <Mic className="w-6 h-6 text-cyan-400" />
            </div>
            <h4 className="text-xl font-light text-[#F5F5F7] mb-4">1. Patient Calls</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Patient calls your clinic anytime — day or night. AI voice receptionist answers instantly in their language.
            </p>
          </div>

          {/* Step 2 */}
          <div className="border border-white/[0.08] rounded-2xl p-8 bg-[#0a0a0a]/50 text-center">
            <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-6">
              <Calendar className="w-6 h-6 text-cyan-400" />
            </div>
            <h4 className="text-xl font-light text-[#F5F5F7] mb-4">2. AI Qualifies & Books</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              AI collects name, treatment needed, and preferred time — then books directly into your calendar.
            </p>
          </div>

          {/* Step 3 */}
          <div className="border border-white/[0.08] rounded-2xl p-8 bg-[#0a0a0a]/50 text-center">
            <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-6 h-6 text-cyan-400" />
            </div>
            <h4 className="text-xl font-light text-[#F5F5F7] mb-4">3. You Get Paid</h4>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Confirmed appointments appear in your calendar. WhatsApp/SMS reminders sent automatically. No-shows drop 85%.
            </p>
          </div>
        </div>

        <div className="mt-16 border border-white/[0.08] rounded-3xl p-12 bg-[#0a0a0a] text-center">
          <h3 className="text-3xl font-light text-[#F5F5F7] mb-4">Ready to stop missing patients?</h3>
          <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
            Setup in 24 hours. Zero setup fee. Cancel anytime.
          </p>
          <a href="#eligibility" className="px-10 py-5 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-300 transition-colors text-sm">
            Apply for Free Setup
          </a>
        </div>
      </div>
    </section>
  );
}
