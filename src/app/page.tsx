import Portal from "@/components/sections/Portal";
import ScrollEarthCanvas from "@/components/sections/ScrollEarthCanvas";
import Navbar from "@/components/Navbar";
import Hero3D from "@/components/sections/Hero3D";
import VideoShowcase from "@/components/sections/VideoShowcase";
import ExecutiveProof from "@/components/sections/ExecutiveProof";
import BentoSystems from "@/components/sections/BentoSystems";
import EligibilityPortal from "@/components/sections/EligibilityPortal";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050507] text-[#F5F5F7] font-sans antialiased overflow-x-hidden">
      <ScrollEarthCanvas />
      <Navbar />
      <main>
        <Hero3D />
        <VideoShowcase />
        <BentoSystems />
        <ExecutiveProof />
        <EligibilityPortal />
        <Portal />
      </main>
      <Footer />
    </div>
  );
}
