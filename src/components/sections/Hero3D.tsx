"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { HERO } from "@/config/site-content";
import { useMagnetic } from "@/hooks/useMagnetic";
import { ArrowRight } from "lucide-react";

function NexbotStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let app: any;
    let cancelled = false;
    const url = "https://prod.spline." + "design/CzI-PyDnYQSluwrm/scene.splinecode";

    const forwardPointer = (e: PointerEvent) => {
      const c = canvasRef.current;
      if (!c || e.target === c) return;
      c.dispatchEvent(new PointerEvent("pointermove", {
        clientX: e.clientX,
        clientY: e.clientY,
        pointerId: e.pointerId,
        pointerType: e.pointerType,
        bubbles: false,
      }));
    };

    const timer = setTimeout(() => import("@splinetool/runtime").then(({ Application }) => {
      if (cancelled || !canvasRef.current) return;
      try {
        app = new Application(canvasRef.current);
        app.load(url).then(() => {
          if (cancelled || !app) return;
          if (app._renderer) app._renderer.setPixelRatio(1);
          app.setZoom(0.62);
          window.addEventListener("pointermove", forwardPointer, { passive: true });
        }).catch(() => {});
      } catch {}
    }), 50);

    return () => {
      clearTimeout(timer);
      cancelled = true;
      window.removeEventListener("pointermove", forwardPointer);
      try { if (app?.dispose) app.dispose(); } catch {}
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block transform-gpu will-change-transform"
    />
  );
}

function GlowButton({ children, variant = "primary", href }: { children: React.ReactNode; variant?: "primary" | "secondary"; href: string }) {
  const { ref, handleMouseMove, handleMouseLeave } = useMagnetic<HTMLAnchorElement>();
  const base = "relative inline-flex items-center justify-center whitespace-nowrap text-xs font-bold uppercase tracking-[0.18em] rounded-full px-7 py-3.5 transition-all duration-300";
  const styles = variant === "primary"
    ? "text-[#F5F5F7] border border-white/[0.18] bg-white/[0.08] hover:bg-white/[0.16] hover:border-white/[0.32] shadow-[0_0_28px_rgba(34,211,238,0.14)]"
    : "text-zinc-300 border border-white/[0.14] bg-[#050507]/70 hover:text-white hover:border-white/[0.28] hover:bg-white/[0.07]";

  return (
    <a ref={ref} href={href} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

export default function Hero3D() {
  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden px-6 md:px-12 pt-24 pb-20">
      <div className="absolute inset-0 z-0 overflow-hidden bg-[radial-gradient(circle_at_72%_48%,rgba(56,189,248,0.14),#050507_68%)]">
        <div className="absolute -top-10 lg:left-[34%] w-full lg:w-[76%] h-[114%]">
          <NexbotStage />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/80 to-transparent lg:w-[46%]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050507] to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[1520px] mx-auto pointer-events-none"
      >
        <div className="max-w-[660px] pointer-events-auto">
          <div className="inline-flex items-center gap-2 border border-white/[0.12] bg-white/[0.04] px-5 py-2 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-300 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.95)]" />
            {HERO.eyebrow}
          </div>
          <h1 className="tracking-[-0.025em] leading-[0.96] text-[#F5F5F7] text-[clamp(2.5rem,6vw,5.4rem)] font-light mb-6">
            {HERO.headline}
          </h1>
          <p className="text-lg leading-8 text-zinc-300 max-w-xl mb-10">
            {HERO.subheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
            <GlowButton variant="primary" href={HERO.primaryCta.href}>
              {HERO.primaryCta.label}
              <ArrowRight className="h-3.5 w-3.5 ml-2" />
            </GlowButton>
            <GlowButton variant="secondary" href={HERO.secondaryCta.href}>
              {HERO.secondaryCta.label}
            </GlowButton>
          </div>
          <div className="mt-10 text-[10px] font-bold tracking-[0.35em] uppercase text-zinc-500">
            100% FREE CUSTOM DEPLOYMENT · INSTANT ACCESS
          </div>
        </div>
      </motion.div>
    </section>
  );
}