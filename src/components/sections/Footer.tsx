"use client";

import Link from "next/link";
import { BRAND, NAV_LINKS } from "@/config/site-content";
import { Mail, Lock, Send, Target } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#050507] border-t border-white/[0.06] bg-obsidian-2">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 py-16 lg:py-24">
        <div className="flex flex-col gap-10 md:flex-row md:items-start justify-between">
          <div className="flex flex-col gap-3">
            <div className="text-lg font-bold uppercase tracking-[0.3em] text-[#F5F5F7]">
              {BRAND.name}
            </div>
            <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.3em] text-dim">
              {BRAND.name} — {BRAND.tagline}
            </div>
            <a
              href={`mailto:${BRAND.inquiryEmail}`}
              className="mt-6 inline-flex items-center gap-2 text-sm text-silver hover:text-off-white transition-colors duration-300"
            >
              <Mail className="h-4 w-4" /> {BRAND.inquiryEmail}
            </a>
          </div>

          <nav className="grid grid-cols-3 gap-6 gap-y-4 text-xs uppercase tracking-[0.2em] text-silver">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="hover:text-off-white transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-4 text-xs uppercase tracking-[0.2em] text-silver">
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <div>
                <div className="text-sm font-medium text-[#F5F5F7]">
                  Private inquiries only
                </div>
                <div className="mt-0.5 text-[10px] leading-5 text-dim">
                  Instant autonomous provisioning.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Send className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <div>
                <div className="text-sm font-medium text-[#F5F5F7]">
                  Deploy Your AI Systems
                </div>
                <div className="mt-0.5 text-[10px] leading-5 text-dim">
                  100% free custom build · $200/mo platform fee.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[10px] uppercase tracking-[0.25em] text-faint">
          <span>{BRAND.copyright}</span>
          <span className="hidden sm:block">
            Starion AI · Autonomous Revenue Infrastructure
          </span>
        </div>
      </div>
    </footer>
  );
}
