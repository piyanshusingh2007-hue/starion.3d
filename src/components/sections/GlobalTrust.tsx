"use client";

export default function GlobalTrust() {
  const countries = [
    { name: "United States", code: "US", flag: "🇺🇸", cities: "New York, LA, Chicago, Miami" },
    { name: "France", code: "FR", flag: "🇫🇷", cities: "Paris, Lyon, Marseille, Nice" },
    { name: "Germany", code: "DE", flag: "🇩🇪", cities: "Berlin, Munich, Frankfurt, Hamburg" },
    { name: "Italy", code: "IT", flag: "🇮🇹", cities: "Rome, Milan, Florence, Venice" },
    { name: "Spain", code: "ES", flag: "🇪🇸", cities: "Madrid, Barcelona, Valencia, Seville" },
    { name: "UK", code: "GB", flag: "🇬🇧", cities: "London, Manchester, Birmingham, Edinburgh" },
  ];

  return (
    <section className="py-24 px-6 relative z-30 bg-[#0a0a0a] border-t border-white/[0.05]">
      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-300 mb-3 block">
            Global Coverage
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F7] mb-4">
            We Serve Clinics Worldwide
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            AI voice receptionist for clinics in the US, France, Italy, Germany, Spain, and UK. Local language support included.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {countries.map((c) => (
            <div key={c.code} className="flex flex-col items-center gap-3 p-4 rounded-xl bg-[#050507]/30 border border-white/[0.05] hover:border-cyan-500/30 transition-colors">
              <div className="text-2xl">{c.flag}</div>
              <div className="text-sm font-light text-[#F5F5F7]">{c.name}</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-[0.1em]">{c.cities}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-6 text-xs text-zinc-500 uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Multilingual AI
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            Local Timezone Handling
          </span>
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            GDPR Compliant
          </span>
        </div>
      </div>
    </section>
  );
}
