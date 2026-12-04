"use client";
import { useState } from "react";

export default function Portal() {
  const [step, setStep] = useState("home");
  const [selectedService, setSelectedService] = useState(null);
  const [details, setDetails] = useState({});
  const [resultData, setResultData] = useState(null);

  const services = [
    {
      id: "starbot",
      name: "Starion Bot",
      desc: "Custom AI chatbot that captures leads and books appointments.",
      color: "text-cyan-400",
      fields: [
        { name: "website", label: "Website URL", type: "url", placeholder: "https://yourclinic.com" },
        { name: "services", label: "Services Offered", type: "text", placeholder: "Dental Implants, Cleaning" },
        { name: "hours", label: "Business Hours", type: "text", placeholder: "Mon-Fri 9am-5pm" }
      ]
    },
    {
      id: "starvoice",
      name: "Starion Voice",
      desc: "AI Receptionist that answers calls 24/7 and books patients.",
      color: "text-purple-400",
      fields: [
        { name: "website", label: "Website URL", type: "url", placeholder: "https://yourclinic.com" },
        { name: "services", label: "Services Offered", type: "text", placeholder: "Emergency Dentistry" },
        { name: "hours", label: "Business Hours", type: "text", placeholder: "24/7" },
        { name: "booking_link", label: "Booking Link", type: "url", placeholder: "https://calendly.com/clinic" }
      ]
    }
  ];

  const handlePayment = async () => {
    setStep("processing");
    try {
      const N8N_URL = "https://deferred-matching-jump.ngrok-free.dev/webhook/free-service-request"; 
      const payload = {
        body: { data: { fields: [
          { label: "Email", value: details.email || "test@example.com" },
          { label: "Clinic Name", value: details.clinicName || "Test Clinic" },
          { label: "Service", value: selectedService.name },
          ...Object.keys(details).map(key => ({ label: key, value: details[key] }))
        ]}}
      };
      await fetch(N8N_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      setTimeout(() => {
        setStep("result");
        if (selectedService.id === "starbot") {
          setResultData({ type: "script", code: `<script src="https://cdn.voiceflow.com/widget/YOUR_BOT_ID.js"></script>` });
        } else {
          setResultData({ type: "phone", number: "+1 (555) 019-2834" });
        }
      }, 8000);
    } catch (error) {
      alert("Connection failed.");
      setStep("home");
    }
  };

  return (
    <section className="py-24 px-6 bg-[#050507] text-white flex justify-center items-center min-h-screen">
      <div className="w-full max-w-2xl bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        
        {step === "home" && (
          <div className="space-y-6">
            <h2 className="text-3xl font-light text-center mb-8">Autonomous Revenue Systems</h2>
            <div className="grid gap-4">
              {services.map((s) => (
                <div key={s.id} className="p-6 border border-zinc-800 rounded-xl bg-black hover:border-zinc-600 cursor-pointer" onClick={() => { setSelectedService(s); setStep("details"); }}>
                  <h3 className={`text-xl font-medium mb-2 ${s.color}`}>{s.name}</h3>
                  <p className="text-zinc-400 text-sm mb-4">{s.desc}</p>
                  <button className="text-xs font-bold text-white uppercase tracking-widest">Start &rarr;</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === "details" && selectedService && (
          <div className="space-y-6">
            <button onClick={() => setStep("home")} className="text-xs text-zinc-500 hover:text-white uppercase">&larr; Back</button>
            <h2 className="text-2xl font-light">{selectedService.name}</h2>
            <div className="space-y-4">
              <div><label className="block text-xs text-zinc-400 uppercase mb-1">Clinic Name</label><input type="text" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white" onChange={(e) => setDetails({...details, clinicName: e.target.value})} /></div>
              <div><label className="block text-xs text-zinc-400 uppercase mb-1">Email</label><input type="email" className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white" onChange={(e) => setDetails({...details, email: e.target.value})} /></div>
              {selectedService.fields.map((f) => (
                <div key={f.name}><label className="block text-xs text-zinc-400 uppercase mb-1">{f.label}</label><input type={f.type} className="w-full bg-black border border-zinc-800 rounded-lg p-3 text-white" placeholder={f.placeholder} onChange={(e) => setDetails({...details, [f.name]: e.target.value})} /></div>
              ))}
            </div>
            <button onClick={() => setStep("payment")} className="w-full bg-white text-black font-bold uppercase py-4 rounded-lg">Start AI Agents</button>
          </div>
        )}

        {step === "payment" && (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-light">Platform Fee</h2>
            <div className="text-5xl font-mono text-white my-8">$200<span className="text-xl text-zinc-500">/mo</span></div>
            <button onClick={handlePayment} className="w-full bg-[#0b84ff] text-white font-bold uppercase py-4 rounded-lg">Pay $200 & Activate</button>
          </div>
        )}

        {step === "processing" && (
          <div className="text-center py-16 space-y-6">
            <div className="w-16 h-16 border-4 border-zinc-800 border-t-cyan-500 rounded-full animate-spin mx-auto"></div>
            <h2 className="text-2xl font-light">Agents Deploying...</h2>
          </div>
        )}

        {step === "result" && (
          <div className="text-center space-y-6">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="text-3xl font-light text-emerald-400">Service is Live</h2>
            <div className="bg-black border border-zinc-800 p-6 rounded-xl mt-8 text-left">
              {resultData?.type === "script" && <pre className="bg-zinc-900 p-4 rounded text-cyan-400 text-xs overflow-x-auto">{resultData.code}</pre>}
              {resultData?.type === "phone" && <div className="bg-zinc-900 p-4 rounded text-purple-400 font-mono text-xl">{resultData.number}</div>}
            </div>
            <button onClick={() => setStep("home")} className="text-xs text-zinc-500 hover:text-white underline">Deploy another</button>
          </div>
        )}
      </div>
    </section>
  );
}
