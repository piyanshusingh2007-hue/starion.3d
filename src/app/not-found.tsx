import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050507] text-[#F5F5F7] flex flex-col items-center justify-center px-6 text-center">
      <span className="text-[11px] font-mono font-bold tracking-[0.28em] uppercase text-cyan-400 mb-4">
        404 // ENDPOINT RESTRICTED OR MOVED
      </span>
      <h1 className="text-4xl md:text-6xl font-light tracking-tight text-white mb-4">
        Architecture Not Found.
      </h1>
      <p className="text-zinc-400 text-base md:text-lg max-w-md mb-8 font-light">
        The requested route is unavailable or restricted to active Starion partner deployments.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-black text-xs font-bold uppercase tracking-[0.18em] hover:bg-cyan-300 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Starion Command
      </Link>
    </main>
  );
}
