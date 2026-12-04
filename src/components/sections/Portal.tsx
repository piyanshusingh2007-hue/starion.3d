"use client";

import { useState } from "react";

export default function Portal() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    clinicName: "",
    email: "",
    website: "",
    service: "Starion Voice",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePayment = async () => {
    setStep(3);
    try {
      // Fires the webhook to your local n8n Master Router
      await fetch("http://localhost:5678/webhook/free-service-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          body: {
            data: {
              fields: [
                { label: "Email", value: formData.email },
                { label: "Clinic Name", value: formData.clinicName },
                { label: "Website", value: formData.website },
                { label: "Service", value: formData.service },
              ],
            },
          },
        }),
      });
      
      // Wait 5 seconds to simulate agent work, then show result
      setTimeout(() => setStep(4), 5000);
    } catch (error) {
      alert("Connection failed. Ensure n8n is running.");
      setStep(1);
    }
  };

  return (
    <section id="eligibility" className="py-24 px-6 bg-[#050507] text-white flex justify-center items-center min-h-screen">
      <div className="w-full max-w-lg bg-[#0a0a0a] border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        
        {step === 1 && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-light">Claim Free Access</h2>
              <p className="text-zinc-500 text-sm mt-2">Enter details to provision your infrastructure</p>
            </div>
            
            <div>
              <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-2">Clinic Name</label>
              <input required type="text" className="w-full bg-black border border-zinc-800 rounded-lg p-4 text-white focus:border-cyan-500 outline-none" 
                onChange={(e) => setFormData({...formData, clinicName: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-2">Email Address</label>
              <input required type="email" className="w-full bg-black border border-zinc-800 rounded-lg p-4 text-white focus:border-cyan-500 outline-none" 
                onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-2">Website URL</label>
              <input type="url" className="w-full bg-black border border-zinc-800 rounded-lg p-4 text-white focus:border-cyan-500 outline-none" 
                onChange={(e) => setFormData({...formData, website: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs text-zinc-400 uppercase tracking-widest mb-2">Service Architecture</label>
              <select className="w-full bg-black border border-zinc-800 rounded-lg p-4 text-white focus:border-cyan-500 outline-none"
                onChange={(e) => setFormData({...formData, service: e.target.value})}>
                <option value="Starion Voice">Starion Voice (AI Receptionist)</option>
                <option value="Starion Visibility">Starion Visibility (SEO/AEO)</option>
                <option value="Starion Mail">Starion Mail (Nurture Sequences)</option>
                <option value="Full Bundle">Full Bundle (All Services)</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-cyan-300 transition-colors">
              Continue to Payment
            </button>
          </form>
        )}

        {step === 2 && (
          <div className="text-center space-y-6">
            <h2 className="text-2xl font-light">Secure Checkout</h2>
            <p className="text-zinc-400 text-sm">Details saved. Authorize the $200 tools fee to activate your autonomous agents.</p>
            <button onClick={handlePayment} className="w-full bg-cyan-500 text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-cyan-400 transition-colors">
              Pay $200 & Activate
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-12 space-y-6">
            <div className="w-12 h-12 border-4 border-zinc-800 border-t-cyan-500 rounded-full animate-spin mx-auto"></div>
            <h2 className="text-xl font-light">Deploying Agents...</h2>
            <p className="text-zinc-500 text-sm">Provisioning your autonomous infrastructure.</p>
          </div>
        )}

        {step === 4 && (
          <div className="text-center space-y-6">
            <div className="text-4xl">✅</div>
            <h2 className="text-2xl font-light text-cyan-400">Service is Live</h2>
            <p className="text-zinc-400 text-sm">Our agents have successfully generated and deployed your assets.</p>
            <button onClick={() => setStep(1)} className="text-sm text-zinc-500 hover:text-white underline">
              Provision another service
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
