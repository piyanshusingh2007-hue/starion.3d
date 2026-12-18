"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

const FALLBACK_WEB3FORMS_KEY = "2be89897-8535-4d39-b2ce-1bbca837ee2b";

export default function Eligibility() {
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submitViaWeb3Forms = async (accessKey: string) => {
    const web3Res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Starion AI Voice Eligibility: ${website || name}`,
        from_name: "Starion Partner Portal",
        name,
        website,
        email,
        phone,
        source: "starion.site",
        botcheck: false,
      }),
    });
    const web3Data = (await web3Res.json().catch(() => ({}))) as {
      success?: boolean;
      message?: string;
    };
    if (!web3Res.ok || !web3Data.success) {
      throw new Error(web3Data.message || "Unable to submit right now. Please try again.");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          website,
          email,
          phone,
          source: "starion.site",
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        channel?: string;
        web3Key?: string;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setError(data.error || "Submission failed. Please try again.");
        return;
      }

      if (data.channel === "client-web3forms") {
        await submitViaWeb3Forms(data.web3Key || FALLBACK_WEB3FORMS_KEY);
      }

      setSubmitted(true);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Network error while submitting. Please try again.";
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="eligibility" className="py-24 px-6 relative z-30 bg-[#050507]">
      <div className="relative max-w-4xl mx-auto text-center border border-white/[0.08] rounded-3xl p-8 md:p-12 bg-[#0a0a0a] shadow-2xl overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

        <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-400 mb-6 block">
          Selective Partner Protocol
        </span>
        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F7] mb-4">
          Apply for Free AI Voice Setup
        </h2>
        <p className="text-zinc-400 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
          We onboard a capped cohort of clinics each quarter. Setup is free — you only pay a monthly retainer once patients start booking.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                required
                className="px-5 py-3.5 rounded-full bg-[#050507] border border-white/[0.12] text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition-colors text-sm w-full"
              />
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="Clinic Website (e.g. yourclinic.com)"
                required
                className="px-5 py-3.5 rounded-full bg-[#050507] border border-white/[0.12] text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition-colors text-sm w-full"
              />
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work Email"
                required
                className="px-5 py-3.5 rounded-full bg-[#050507] border border-white/[0.12] text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition-colors text-sm w-full"
              />
              <input
                type="tel"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / WhatsApp"
                required
                className="px-5 py-3.5 rounded-full bg-[#050507] border border-white/[0.12] text-white placeholder:text-zinc-500 focus:border-cyan-400 focus:outline-none transition-colors text-sm w-full"
              />
            </div>

            {error && (
              <p className="text-sm text-red-400 pt-1" role="alert">
                {error}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-300 disabled:opacity-60 transition-colors text-sm shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(34,211,238,0.4)] cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          <div className="py-8 max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-full bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center mx-auto text-cyan-300">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-2xl md:text-3xl font-light text-white">
              Application Received
            </h3>
            <p className="text-zinc-300 text-base leading-relaxed">
              Thank you! We&apos;ll contact you within 24 hours to schedule your free AI voice setup.
            </p>
            <button
              type="button"
              onClick={() => {
                setName("");
                setWebsite("");
                setEmail("");
                setPhone("");
                setSubmitted(false);
                setError(null);
              }}
              className="mt-2 text-xs uppercase tracking-widest text-zinc-400 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              Submit Another Request
            </button>
          </div>
        )}

        <p className="mt-8 text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-medium">
          Private Cohort Review · No Setup Fee · No Public Pricing
        </p>
      </div>
    </section>
  );
}
