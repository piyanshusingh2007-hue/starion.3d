"use client";
import { useState } from "react";

export default function Portal() {
  const [step, setStep] = useState("home");
  const [selectedService, setSelectedService] = useState(null);
  const [details, setDetails] = useState({});
  const [loading, setLoading] = useState(false);

  const services = [
    {
      id: "starbot",
      name: "StarBot — Answer & Book",
      desc: "24/7 AI voice and chat concierge that answers every call, qualifies intent, and books appointments.",
      features: ["< 400ms Latency", "99.4% Capture Rate", "+42% Show-Up Lift"],
      fields: [
        { name: "website", label: "Website URL", type: "url" },
        { name: "services", label: "Services Offered", type: "text" },
        { name: "hours", label: "Business Hours", type: "text" },
        { name: "faqs", label: "Top FAQs", type: "textarea" }
      ]
    },
    {
      id: "starvoice",
      name: "Starion Voice — AI Receptionist",
      desc: "Answers patient enquiries, books calls while your receptionist is busy, and routes urgent calls 24/7.",
      features: ["24/7 Call Answering", "Direct Calendar Sync", "Automated Reminders"],
      fields: [
        { name: "website", label: "Website URL", type: "url" },
        { name: "services", label: "Services Offered", type: "text" },
        { name: "hours", label: "Business Hours", type: "text" },
        { name: "booking_link", label: "Booking Link (Calendly)", type: "url" }
      ]
    },
    {
      id: "starpipeline",
      name: "StarPipeline — Find & Contact",
      desc: "Autonomous AI SDR that scrapes buyer signals, enriches company data, and initiates tailored outreach.",
      features: ["3.8x Pipeline Lift", "100% Enriched Verification", "Automated Handoff"],
      fields: [
        { name: "target_audience", label: "Target Audience", type: "text" },
        { name: "offer", label: "What are you selling?", type: "text" }
      ]
    },
    {
      id: "starflow",
      name: "StarFlow — Nurture & Automate",
      desc: "Connects forms, CRM stages, and lifecycle emails into a self-operating conversion loop.",
      features: ["+34% Recovered Revenue", "Instant Follow-Up", "85% Admin Saved"],
      fields: [
        { name: "crm", label: "Current CRM", type: "text" },
        { name: "email_platform", label: "Email Platform", type: "text" }
      ]
    },
    {
      id: "starvisibility",
      name: "Starion Visibility — SEO/AEO",
      desc: "AI generates 5 SEO and AEO-optimized blog posts every month to rank you on Google and ChatGPT.",
      features: ["5 Articles/Month", "AI Search Optimization", "Keyword Targeting"],
      fields: [
        { name: "keywords", label: "Target Keywords", type: "text" },
        { name: "tone", label: "Brand Tone", type: "text" }
      ]
    },
    {
      id: "starmail",
      name: "Starion Mail — Nurture Sequences",
      desc: "AI writes and loads a 5-email welcome sequence into your Brevo account automatically.",
      features: ["5-Email Sequence", "Automated Welcome Flow", "Conversion Optimized"],
      fields: [
        { name: "email_platform", label: "Email Platform", type: "text" },
        { name: "offer", label: "Main Offer", type: "text" }
      ]
    },
    {
      id: "staroutbound",
      name: "Starion Outbound — Cold Email",
      desc: "Scrapes Google Maps for leads, loads them into Instantly, and sends cold emails at scale.",
      features: ["Automated Lead Scraping", "Cold Email Sequences", "High Deliverability"],
      fields: [
        { name: "niche", label: "Target Niche (e.g., Dentists in London)", type: "text" },
        { name: "offer", label: "What are you selling?", type: "text" }
      ]
    },
    {
      id: "starcore",
      name: "Starion Core — Unified Revenue System",
      desc: "The flagship deployment. Unifies StarBot, StarPipeline, and StarFlow inside one custom CRM.",
      features: ["100% Stack Unified", "Real-Time Sync", "Invitation Access"],
      fields: [
        { name: "business_type", label: "Business Type", type: "text" },
        { name: "goals", label: "Your Main Goals", type: "textarea" }
      ]
    },
    {
      id: "starbundle",
      name: "Starion Bundle — Full Stack",
      desc: "Everything. All 8 services deployed together for maximum revenue leverage.",
      features: ["Complete Automation", "Maximum ROI", "Priority Support"],
      fields: [{ name: "business_type", label: "Business Type", type: "text" }]
    }
  ];

  const handlePayment = async () => {
    setStep("processing");
    try {
      const N8N_URL = "https://deferred-matching-jump.ngrok-free.dev/webhook/free-service-request";
      const payload = {
        body: { data: { fields: [
          { label: "Email", value: details.email || "test@example.com" },
          { label: "Clinic Name", value: details.clinicName || "Test" },
          { label: "Service", value: selectedService.name },
          ...Object.keys(details).map(key => ({ label: key, value: details[key] }))
        ]}}
      };
      await fetch(N8N_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      setTimeout(() => setStep("result"), 8000);
    } catch (e) {
      alert("Connection failed.");
      setStep("home");
    }
  };

  return (
    <section className="py-32 px-6 bg-[#050507] text-white min-h-screen relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* STEP 1: SERVICE LIST */}
        {step === "home" && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="text-center mb-20">
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-cyan-400 uppercase mb-4 block">Deploy Autonomous Infrastructure</span>
              <h2 className="text-5xl font-light mb-6 tracking-tight">Select Your Architecture.</h2>
              <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">All services are 100% free. You only pay a $200/month platform fee for tool access, hosting, and API usage.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s) => (
                <div key={s.id} className="group relative p-8 border border-zinc-800 rounded-2xl bg-[#0a0a0a] hover:border-cyan-500/50 transition-all duration-300 flex flex-col justify-between">
                  <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"></div>
                  <div>
                    <h3 className="text-xl font-medium text-white mb-3 group-hover:text-cyan-400 transition-colors">{s.name}</h3>
                    <p className="text-zinc-400 text-sm mb-6 leading-relaxed">{s.desc}</p>
                    {s.features && (
                      <ul className="text-xs text-zinc-500 space-y-2 mb-8 font-mono">
                        {s.features.map(f => <li key={f} className="flex items-center gap-2"><span className="w-1 h-1 bg-cyan-500 rounded-full"></span> {f}</li>)}
                      </ul>
                    )}
                  </div>
                  <button onClick={() => { setSelectedService(s); setStep("details"); }} className="w-full bg-white text-black text-xs font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-cyan-300 transition-colors mt-auto">
                    Start for Free
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: DETAILS FORM */}
        {step === "details" && selectedService && (
          <div className="max-w-xl mx-auto bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-10 animate-in fade-in slide-in-from-right-8 duration-500 shadow-2xl">
            <button onClick={() => setStep("home")} className="text-xs text-zinc-500 hover:text-white uppercase tracking-widest mb-8 transition-colors">&larr; Back to Services</button>
            <h2 className="text-3xl font-light mb-2">{selectedService.name}</h2>
            <p className="text-zinc-500 text-sm mb-10">Provide the operational details for your agents to build your custom system.</p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Clinic / Business Name</label>
                <input type="text" className="w-full bg-black border border-zinc-800 rounded-lg p-4 text-white focus:border-cyan-500 outline-none transition-colors" onChange={(e) => setDetails({...details, clinicName: e.target.value})} />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Email Address</label>
                <input type="email" className="w-full bg-black border border-zinc-800 rounded-lg p-4 text-white focus:border-cyan-500 outline-none transition-colors" onChange={(e) => setDetails({...details, email: e.target.value})} />
              </div>
              {selectedService.fields.map((f) => (
                <div key={f.name}>
                  <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">{f.label}</label>
                  {f.type === "textarea" ? (
                    <textarea className="w-full bg-black border border-zinc-800 rounded-lg p-4 text-white focus:border-cyan-500 outline-none h-28 transition-colors" onChange={(e) => setDetails({...details, [f.name]: e.target.value})} />
                  ) : (
                    <input type={f.type} className="w-full bg-black border border-zinc-800 rounded-lg p-4 text-white focus:border-cyan-500 outline-none transition-colors" onChange={(e) => setDetails({...details, [f.name]: e.target.value})} />
                  )}
                </div>
              ))}
            </div>
            <button onClick={() => setStep("payment")} className="w-full bg-white text-black font-bold uppercase tracking-widest py-5 rounded-lg mt-10 hover:bg-cyan-300 transition-colors">Start AI Agents</button>
          </div>
        )}

        {/* STEP 3: PAYMENT */}
        {step === "payment" && (
          <div className="max-w-md mx-auto bg-[#0a0a0a] border border-zinc-800 rounded-3xl p-10 text-center animate-in fade-in zoom-in-95 duration-500 shadow-2xl">
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-4 block">Platform Infrastructure Fee</span>
            <div className="text-6xl font-light text-white my-6 tracking-tighter">$200<span className="text-2xl text-zinc-500">/mo</span></div>
            <p className="text-zinc-400 text-sm mb-10 leading-relaxed">Covers all API costs, server hosting, and infrastructure. The autonomous services are 100% free.</p>
            <button onClick={handlePayment} className="w-full bg-[#0b84ff] text-white font-bold uppercase tracking-widest py-5 rounded-lg hover:bg-blue-600 transition-colors shadow-[0_0_40px_rgba(11,132,255,0.3)]">Pay $200 & Activate</button>
            <button onClick={() => setStep("details")} className="text-xs text-zinc-600 hover:text-white mt-6 block w-full text-center transition-colors">Cancel</button>
          </div>
        )}

        {/* STEP 4: PROCESSING */}
        {step === "processing" && (
          <div className="text-center py-32 space-y-8 animate-in fade-in duration-700">
            <div className="w-20 h-20 border-4 border-zinc-800 border-t-cyan-500 rounded-full animate-spin mx-auto"></div>
            <h2 className="text-3xl font-light text-white">Deploying Autonomous Agents...</h2>
            <p className="text-zinc-500 text-lg">Our AI is currently building your system. Estimated time: 2-5 minutes.</p>
            <p className="text-xs text-zinc-600 uppercase tracking-widest">You will receive an email at {details.email} when complete.</p>
          </div>
        )}

        {/* STEP 5: RESULT */}
        {step === "result" && (
          <div className="max-w-xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="w-24 h-24 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <span className="text-5xl">✅</span>
            </div>
            <h2 className="text-4xl font-light text-white">Service is Live.</h2>
            <p className="text-zinc-400 text-lg">Your infrastructure has been successfully deployed. Check your email for access links and deliverables.</p>
            <button onClick={() => setStep("home")} className="text-xs font-bold text-zinc-500 hover:text-white uppercase tracking-widest underline transition-colors mt-8 block mx-auto">Deploy another service</button>
          </div>
        )}

      </div>
    </section>
  );
}
