import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import SelectedWork from "@/components/SelectedWork";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-bg text-light min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <LogoStrip />
      <SelectedWork />
      <Services />
      <Process />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  );
}
