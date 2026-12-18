"use client";

export default function PrototypeVideos() {
  return (
    <section className="py-24 px-6 relative z-30 bg-[#050507]">
      <div className="max-w-[1520px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.28em] uppercase text-cyan-300 mb-3 block">
            Real Prototypes. Real Results.
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-[#F5F5F7] mb-4">
            See It Working Before You Buy
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Business owners don't buy promises — they buy proof. Watch our AI voice receptionist handling real clinic calls, booking appointments, and speaking multiple languages.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Video 1 */}
          <div className="group relative aspect-video bg-black rounded-2xl overflow-hidden cursor-pointer border border-white/[0.08] hover:border-cyan-500/50 transition-colors">
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.4)]">
                <svg className="w-6 h-6 text-black ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
              alt="AI Voice Receptionist Demo"
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
              <h4 className="text-lg font-light text-[#F5F5F7] mb-1">Dental Clinic — After-Hours Call</h4>
              <p className="text-xs text-zinc-400">AI books implant consultation at 10 PM</p>
            </div>
          </div>

          {/* Video 2 */}
          <div className="group relative aspect-video bg-black rounded-2xl overflow-hidden cursor-pointer border border-white/[0.08] hover:border-cyan-500/50 transition-colors">
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.4)]">
                <svg className="w-6 h-6 text-black ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <img
              src="https://images.unsplash.com/photo-1551084832-e75e79e9ca56?w=800&q=80"
              alt="Multi-language AI Voice"
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
              <h4 className="text-lg font-light text-[#F5F5F7] mb-1">Multi-Language Support</h4>
              <p className="text-xs text-zinc-400">English · French · German · Italian</p>
            </div>
          </div>

          {/* Video 3 */}
          <div className="group relative aspect-video bg-black rounded-2xl overflow-hidden cursor-pointer border border-white/[0.08] hover:border-cyan-500/50 transition-colors">
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center shadow-[0_0_40px_rgba(34,211,238,0.4)]">
                <svg className="w-6 h-6 text-black ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <img
              src="https://images.unsplash.com/photo-1552653610-925866424c66?w=800&q=80"
              alt="Appointment Booking Demo"
              className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
              <h4 className="text-lg font-light text-[#F5F5F7] mb-1">Calendar Booking in Real-Time</h4>
              <p className="text-xs text-zinc-400">Patient books slot without human staff</p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs text-zinc-500 uppercase tracking-[0.2em] mb-4">Want a custom demo for your clinic?</p>
          <a
            href="#eligibility"
            className="inline-block px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-full hover:bg-cyan-300 transition-colors text-sm"
          >
            Request Custom Demo
          </a>
        </div>
      </div>
    </section>
  );
}
