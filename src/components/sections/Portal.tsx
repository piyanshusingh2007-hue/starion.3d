"use client";
import { useState } from "react";

export default function Portal() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ clinicName: "", email: "", website: "", service: "Starion Voice" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePayment = async () => {
    setStep(3);
    try {
      // THIS URL MUST BE YOUR PUBLIC N8N URL
      const N8N_URL = "https://deferred-matching-jump.ngrok-free.dev/webhook/free-service-request"; 
      
      await fetch(N8N_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          body: { data: { fields: [
            { label: "Email", value: formData.email },
            { label: "Clinic Name", value: formData.clinicName },
            { label: "Website", value: formData.website },
            { label: "Service", value: formData.service },
          ]}}
        }),
      });
      setTimeout(() => setStep(4), 5000);
    } catch (error) {
      alert("Connection failed. Check n8n.");
      setStep(1);
    }
  };

  return (
    <section id="eligibility" className="py-24 px-6 bg-[#050507] text-white flex justify-center items-center">
      <div className="w-full max-w-lg bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        {step === 1 && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-2xl font-light text-center mb-8">Claim Free Access</h2>
            <input required placeholder="Clinic Name" className="w-full bg-black border border-zinc-800 p-4 rounded-lg" onChange={(e) => setFormData({...formData, clinicName: e.target.value})} />
            <input required type="email" placeholder="Email" className="w-full bg-black border border-zinc-800 p-4 rounded-lg" onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <input placeholder="Website" className="w-full bg-black border border-zinc-800 p-4 rounded-lg" onChange={(e) => setFormData({...formData, website: e.target.value})} />
            <select className="w-full bg-black border border-zinc-800 p-4 rounded-lg" onChange={(e) => setFormData({...formData, service: e.target.value})}>
              <option value="Starion Voice">Starion Voice</option>
              <option value="Starion Visibility">Starion Visibility</option>
              <option value="Starion Mail">Starion Mail</option>
              <option value="Full Bundle">Full Bundle</option>
            </select>
            <button type="submit" className="w-full bg-white text-black font-bold py-4 rounded-lg">Continue to Payment</button>
          </form>
        )}
        {step === 2 && (
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-light">Secure Checkout</h2>
            <p className="text-zinc-400 text-sm">Authorize the $200 tools fee.</p>
            <button onClick={handlePayment} className="w-full bg-cyan-500 text-black font-bold py-4 rounded-lg">Pay $200 & Activate</button>
          </div>
        )}
        {step === 3 && (
          <div className="text-center py-12 space-y-6">
            <div className="w-12 h-12 border-4 border-zinc-800 border-t-cyan-500 rounded-full animate-spin mx-auto"></div>
            <h2 className="text-xl font-light">Deploying Agents...</h2>
          </div>
        )}
        {step === 4 && (
          <div className="text-center space-y-6">
            <div className="text-4xl">✅</div>
            <h2 className="text-2xl font-light text-cyan-400">Service is Live</h2>
          </div>
        )}
      </div>
    </section>
  );
}
