"use client";
import ScrollEarthCanvas from "@/components/ScrollEarthCanvas";
import Navbar from "@/components/Navbar";
import Hero3D from "@/components/sections/Hero3D";
import VideoShowcase from "@/components/sections/VideoShowcase";
import BentoSystems from "@/components/sections/BentoSystems";
import ExecutiveProof from "@/components/sections/ExecutiveProof";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050507] text-[#F5F5F7] font-sans antialiased overflow-x-hidden">
      <ScrollEarthCanvas />
      <Navbar />
      <main className="relative z-10">
        <Hero3D />
        <VideoShowcase />
        <BentoSystems />
        <ExecutiveProof />

        {/* FREE SERVICES CTA */}
        <section id="eligibility" className="py-32 px-6 relative z-30 bg-[#050507]">
          <div className="max-w-4xl mx-auto text-center border border-zinc-800 rounded-3xl p-12 bg-[#0a0a0a] shadow-2xl">
            <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-400 mb-6 block">
              Instant Autonomous Deployment
            </span>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6 tracking-tight">
              Deploy Your Autonomous Systems.
            </h2>
            <p className="text-zinc-400 text-lg mb-10 font-light max-w-2xl mx-auto">
              All AI architectures are 100% free.
            </p>
            <button
              type="button"
              onClick={() => {
                window.location.href = "/services";
              }}
              className="inline-block px-12 py-5 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-300 transition-colors text-sm shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_60px_rgba(34,211,238,0.3)] cursor-pointer"
            >
              Get Services for Free
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
