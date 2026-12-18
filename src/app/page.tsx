"use client";

import ScrollEarthCanvas from "@/components/ScrollEarthCanvas";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import VoiceDemo from "@/components/sections/VoiceDemo";
import PrototypeVideos from "@/components/sections/PrototypeVideos";
import HowItWorks from "@/components/sections/HowItWorks";
import GlobalTrust from "@/components/sections/GlobalTrust";
import Eligibility from "@/components/sections/Eligibility";
import Footer from "@/components/sections/Footer";
import DograhVoiceWidget from "@/components/DograhVoiceWidget";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050507] text-[#F5F5F7] font-sans antialiased overflow-x-hidden">
      <ScrollEarthCanvas />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <VoiceDemo />
        <PrototypeVideos />
        <HowItWorks />
        <GlobalTrust />
        <Eligibility />
      </main>
      <DograhVoiceWidget />
      <Footer />
    </div>
  );
}
