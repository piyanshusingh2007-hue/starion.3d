import Portal from "@/components/sections/Portal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#050507] text-[#F5F5F7] font-sans antialiased overflow-x-hidden">
      <Navbar />
      <main className="pt-20 relative z-20">
        <Portal />
      </main>
      <Footer />
    </div>
  );
}
