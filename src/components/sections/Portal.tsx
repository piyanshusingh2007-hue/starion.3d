"use client";

import { useState } from "react";

type Step = "home" | "service" | "details" | "payment" | "processing" | "result";

export default function Portal() {
  const [step, setStep] = useState<Step>("home");
  const [selectedService, setSelectedService] = useState<any>(null);
  const [details, setDetails] = useState<any>({});
  const [resultData, setResultData] = useState<any>(null);

  // Define the services and the specific fields they need
  const services = [
    {
      id: "starbot",
      name: "Starion Bot",
      desc: "Custom AI chatbot that captures leads and books appointments on your website.",
      color: "text-cyan-400",
      fields: [
        { name: "website", label: "Website URL", type: "url", placeholder: "https://yourclinic.com" },
        { name: "services", label: "Services Offered (comma separated)", type: "text", placeholder: "Dental Implants, Root Canal, Cleaning" },
        { name: "hours", label: "Business Hours", type: "text", placeholder: "Mon-Fri 9am-5pm" },
        { name: "faqs", label: "Top 3 FAQs", type: "textarea", placeholder: "Do you take insurance? Are you open on weekends?" }
      ]
    },
    {
      id: "starvoice",
      name: "Starion Voice",
      desc: "AI Receptionist that answers calls 24/7, handles enquiries, and books patients.",
      color: "text-purple-400",
      fields: [
        { name: "website", label: "Website URL", type: "url", placeholder: "https://yourclinic.com" },
        { name: "services", label: "Services Offered", type: "text", placeholder: "Dental Implants, Root Canal" },
        { name: "hours", label: "Business Hours", type: "text", placeholder: "Mon-Fri 9am-5pm" },
        { name: "booking_link", label: "Booking Link (Calendly, etc)", type: "url", placeholder: "https://calendly.com/clinic" }
      ]
    },
    {
      id: "visibility",
      name: "Starion Visibility",
      desc: "AI generates 5 SEO/AEO optimized blog posts for your clinic every month.",
      color: "text-emerald-400",
      fields: [
        { name: "website", label: "Website URL", type: "url", placeholder: "https://yourclinic.com" },
        { name: "keywords", label: "Target Keywords", type: "text", placeholder: "best dentist in london, teeth whitening" },
        { name: "tone", label: "Brand Tone", type: "text", placeholder: "Professional, Friendly, Luxury" }
      ]
    }
  ];

  const handleServiceSelect = (service: any) => {
    setSelectedService(service);
    setStep("details");
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("payment");
  };

  const handlePayment = async () => {
    setStep("processing");
    
    // In a real app, this is where Razorpay/Stripe checkout happens.
    // For now, we simulate the $200 payment success and fire n8n.
    
    try {
      // 1. Send to n8n Master Router
      const N8N_URL = "https://deferred-matching-jump.ngrok-free.dev/webhook/free-service-request"; 
      
      const payload = {
        body: {
          data: {
            fields: [
              { label: "Email", value: details.email || "client@example.com" },
              { label: "Clinic Name", value: details.clinicName || "Test Clinic" },
              { label: "Service", value: selectedService.name },
              ...Object.keys(details).map(key => ({ label: key, value: details[key] }))
            ]
          }
        }
      };

      await fetch(N8N_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // 2. Wait 8 seconds for n8n agents to finish
      setTimeout(() => {
        setStep("result");
        // Simulate the result from n8n
        if (selectedService.id === "starbot") {
          setResultData({ type: "script", code: `<script src="https://cdn.voiceflow.com/widget/YOUR_BOT_ID.js"></script>` });
        } else if (selectedService.id === "starvoice") {
          setResultData({ type: "phone", number: "+1 (555) 019-2834" });
        } else {
          setResultData({ type: "text", message: "5 Blog posts generated. Check your email for the draft link." });
        }
      }, 8000);

    } catch (error) {
      alert("Connection failed.");
      setStep("home");
    }
  };

  return (
    <section id="eligibility" className="py-24 px-6 bg-[#050507] text-white flex justify-center items-center min-h-screen">
      <div className="w-full max-w-2xl bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-8 md:p-12 shadow-2xl">
        
        {/* STEP 1: HOME / SERVICE SELECTION */}
        {step === "home" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-light text-white mb-4">Autonomous Revenue Systems</h2>
              <p className="text-zinc-400">Select a service to deploy. All services are provided free of charge. A $200/mo platform fee covers tools and infrastructure.</p>
            </div>
            <div className="grid gap-4">
              {services.map((s) => (
                <div key={s.id} className="p-6 border border-zinc-800 rounded-xl bg-black hover:border-zinc-600 transition-colors cursor-pointer group" onClick={() => handleServiceSelect(s)}>
                  <h3 className={`text-xl font-medium mb-2 ${s.color}`}>{s.name}</h3>
                  <p className="text-zinc-400 text-sm mb-4">{s.desc}</p>
                  <button className="text-xs font-bold uppercase tracking-widest text-white group-hover:text-cyan-400 transition-colors">Start This Service &rarr;</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: SERVICE DETAILS FORM */}
        {step === "details" && selectedService && (
          <form onSubmit={handleDetailsSubmit} className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <button type="button" onClick={() => setStep("home")} className="text-xs text-zinc-500 hover:text-white uppercase tracking-widest mb-4">&larr; Back</button>
            <h2 className="text-2xl font-light">{selectedService.name}</h2>
            <p className="text-zinc-400 text-sm mb-6">Provide the details your AI agents need to build your custom system.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-2">Clinic Name</label>
                <input required type="text" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" onChange={(e) => setDetails({...details, clinicName: e.target.value})} />
              </div>
              <div>
                <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-2">Email Address</label>
                <input required type="email" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" onChange={(e) => setDetails({...details, email: e.target.value})} />
              </div>
              {selectedService.fields.map((f: any) => (
                <div key={f.name}>
                  <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-2">{f.label}</label>
                  {f.type === "textarea" ? (
                    <textarea required className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none h-24" placeholder={f.placeholder} onChange={(e) => setDetails({...details, [f.name]: e.target.value})} />
                  ) : (
                    <input required type={f.type} className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" placeholder={f.placeholder} onChange={(e) => setDetails({...details, [f.name]: e.target.value})} />
                  )}
                </div>
              ))}
            </div>

            <button type="submit" className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded-lg mt-6 hover:bg-cyan-300 transition-colors">Start AI Agents</button>
          </form>
        )}

        {/* STEP 3: PAYMENT */}
        {step === "payment" && (
          <div className="text-center space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-3xl font-light">Platform Fee</h2>
            <div className="text-5xl font-mono text-white my-8">$200<span className="text-xl text-zinc-500">/mo</span></div>
            <p className="text-zinc-400 text-sm mb-8">This fee covers all API costs, hosting, and infrastructure to run your autonomous agents. The services themselves are 100% free.</p>
            <button onClick={handlePayment} className="w-full bg-[#0b84ff] text-white font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-blue-600 transition-colors">
              Pay $200 & Activate Agents
            </button>
            <button onClick={() => setStep("details")} className="text-xs text-zinc-500 hover:text-white mt-4 block w-full text-center">Cancel</button>
          </div>
        )}

        {/* STEP 4: PROCESSING */}
        {step === "processing" && (
          <div className="text-center py-16 space-y-6 animate-in fade-in duration-500">
            <div className="w-16 h-16 border-4 border-zinc-800 border-t-cyan-500 rounded-full animate-spin mx-auto"></div>
            <h2 className="text-2xl font-light">Agents are Deploying...</h2>
            <p className="text-zinc-400">Our AI is currently building your system. Estimated time: 2-5 minutes.</p>
            <p className="text-xs text-zinc-600">You will receive an email at {details.email} when complete.</p>
          </div>
        )}

        {/* STEP 5: RESULT */}
        {step === "result" && (
          <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-3xl font-light text-emerald-400">Your Service is Live</h2>
            
            <div className="bg-black border border-zinc-800 p-6 rounded-xl mt-8 text-left">
              <h3 className="text-sm uppercase tracking-widest text-zinc-400 mb-4">Your Deliverable</h3>
              {resultData?.type === "script" && (
                <div>
                  <p className="text-sm text-zinc-300 mb-2">Paste this code before the closing &lt;/body&gt; tag of your website:</p>
                  <pre className="bg-zinc-900 p-4 rounded text-cyan-400 text-xs overflow-x-auto">{resultData.code}</pre>
                </div>
              )}
              {resultData?.type === "phone" && (
                <div>
                  <p className="text-sm text-zinc-300 mb-2">Your AI Receptionist is live. Forward your clinic calls to this number:</p>
                  <div className="bg-zinc-900 p-4 rounded text-purple-400 font-mono text-xl">{resultData.number}</div>
                </div>
              )}
              {resultData?.type === "text" && (
                <p className="text-sm text-zinc-300">{resultData.message}</p>
              )}
            </div>

            <button onClick={() => setStep("home")} className="text-xs text-zinc-500 hover:text-white mt-8 underline">Deploy another service</button>
          </div>
        )}

      </div>
    </section>
  );
}
