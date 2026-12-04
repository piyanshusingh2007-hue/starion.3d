"use client";
import { useState } from "react";

export default function Portal() {
  const [step, setStep] = useState("home");
  const [selectedService, setSelectedService] = useState(null);
  const [details, setDetails] = useState({});

  const services = [
    {
      id: "starbot",
      name: "StarBot — Answer & Book",
      desc: "24/7 AI voice and chat concierge that answers every call, qualifies intent, and books appointments into your calendar.",
      features: ["< 400ms Answer Latency", "99.4% Capture Rate", "+42% Show-Up Lift"],
      fields: [
        { name: "website", label: "Website URL", type: "url" },
        { name: "services", label: "Services Offered (comma separated)", type: "text" },
        { name: "hours", label: "Business Hours", type: "text" },
        { name: "faqs", label: "Top 3 FAQs", type: "textarea" }
      ]
    },
    {
      id: "starvoice",
      name: "Starion Voice — AI Receptionist",
      desc: "Answers all patient enquiries, books calls while your receptionist is busy, and routes urgent calls 24/7.",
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
        { name: "crm", label: "Which CRM do you use?", type: "text" },
        { name: "email_platform", label: "Email Platform (Brevo/Mailchimp)", type: "text" }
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
      fields: [
        { name: "niche", label: "Target Niche (e.g., Dentists in London)", type: "text" },
        { name: "offer", label: "What are you selling?", type: "text" }
      ]
    },
    {
      id: "starcore",
      name: "Starion Core — Unified Revenue System",
      desc: "The flagship deployment. Unifies StarBot, StarPipeline, and StarFlow inside one custom CRM.",
      fields: [
        { name: "business_type", label: "Business Type", type: "text" },
        { name: "goals", label: "Your Main Goals", type: "textarea" }
      ]
    },
    {
      id: "starbundle",
      name: "Starion Bundle — Full Stack",
      desc: "Everything. All 8 services deployed together for maximum revenue leverage.",
      fields: [
        { name: "business_type", label: "Business Type", type: "text" }
      ]
    }
  ];

  const handlePayment = async () => {
    setStep("processing");
    try {
      // In a real app, this triggers Razorpay. For now, it simulates and fires n8n.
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
      
      setTimeout(() => {
        setStep("result");
      }, 8000);
    } catch (e) {
      alert("Connection failed.");
      setStep("home");
    }
  };

  return (
    <section id="services" className="py-24 px-6 bg-[#050507] text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* STEP 1: SERVICE LIST */}
        {step === "home" && (
          <div>
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light mb-4">Autonomous Revenue Systems</h2>
              <p className="text-zinc-400 text-lg">All services are 100% free. You only pay a $200/mo platform fee for tools, hosting, and API costs.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {services.map((s) => (
                <div key={s.id} className="p-8 border border-zinc-800 rounded-2xl bg-black hover:border-cyan-500 transition-colors flex flex-col">
                  <h3 className="text-xl font-medium text-cyan-400 mb-3">{s.name}</h3>
                  <p className="text-zinc-400 text-sm mb-6 flex-grow">{s.desc}</p>
                  {s.features && (
                    <ul className="text-xs text-zinc-500 space-y-2 mb-6 font-mono">
                      {s.features.map(f => <li key={f}>• {f}</li>)}
                    </ul>
                  )}
                  <button onClick={() => { setSelectedService(s); setStep("details"); }} className="w-full bg-white text-black font-bold uppercase tracking-widest py-3 rounded-lg hover:bg-cyan-300 transition-colors">Start This Service →</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: DETAILS FORM */}
        {step === "details" && selectedService && (
          <div className="max-w-xl mx-auto bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-8">
            <button onClick={() => setStep("home")} className="text-xs text-zinc-500 hover:text-white uppercase tracking-widest mb-6">&larr; Back</button>
            <h2 className="text-2xl font-light mb-2">{selectedService.name}</h2>
            <p className="text-zinc-500 text-sm mb-8">Provide the details your AI agents need to build your custom system.</p>
            
            <div className="space-y-4">
              <div><label className="block text-xs text-zinc-400 uppercase mb-2">Clinic Name</label><input type="text" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" onChange={(e) => setDetails({...details, clinicName: e.target.value})} /></div>
              <div><label className="block text-xs text-zinc-400 uppercase mb-2">Email</label><input type="email" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" onChange={(e) => setDetails({...details, email: e.target.value})} /></div>
              {selectedService.fields.map((f) => (
                <div key={f.name}>
                  <label className="block text-xs text-zinc-400 uppercase mb-2">{f.label}</label>
                  {f.type === "textarea" ? (
                    <textarea className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none h-24" onChange={(e) => setDetails({...details, [f.name]: e.target.value})} />
                  ) : (
                    <input type={f.type} className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" onChange={(e) => setDetails({...details, [f.name]: e.target.value})} />
                  )}
                </div>
              ))}
            </div>
            <button onClick={() => setStep("payment")} className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded-lg mt-8 hover:bg-cyan-300 transition-colors">Start AI Agents</button>
          </div>
        )}

        {/* STEP 3: PAYMENT */}
        {step === "payment" && (
          <div className="max-w-md mx-auto bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-8 text-center">
            <h2 className="text-3xl font-light mb-4">Platform Fee</h2>
            <div className="text-5xl font-mono text-white my-8">$200<span className="text-xl text-zinc-500">/mo</span></div>
            <p className="text-zinc-400 text-sm mb-8">Covers all API costs, hosting, and infrastructure. Your services are 100% free.</p>
            <button onClick={handlePayment} className="w-full bg-[#0b84ff] text-white font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-blue-600 transition-colors">Pay $200 & Activate Agents</button>
          </div>
        )}

        {/* STEP 4: PROCESSING */}
        {step === "processing" && (
          <div className="text-center py-24 space-y-6">
            <div className="w-16 h-16 border-4 border-zinc-800 border-t-cyan-500 rounded-full animate-spin mx-auto"></div>
            <h2 className="text-2xl font-light">Agents are Deploying...</h2>
            <p className="text-zinc-400">Our AI is currently building your system. Estimated time: 2-5 minutes.</p>
            <p className="text-xs text-zinc-600">You will receive an email at {details.email} when complete.</p>
          </div>
        )}

        {/* STEP 5: RESULT */}
        {step === "result" && (
          <div className="max-w-xl mx-auto text-center space-y-6">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-3xl font-light text-emerald-400">Your Service is Live</h2>
            <p className="text-zinc-400">Check your email for the login details and access links.</p>
            <button onClick={() => setStep("home")} className="text-xs text-zinc-500 hover:text-white underline">Deploy another service</button>
          </div>
        )}

      </div>
    </section>
  );
}
