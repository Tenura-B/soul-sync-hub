import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import BenefitsSection from "@/components/BenefitsSection";
import Sec1Section from "@/components/Sec1Section";
import TestimonialsSection from "@/components/TestimonialsSection";
import HarmonySection from "@/components/HarmonySection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background overflow-x-hidden">
    <Navbar />
    <main className="w-full">
      <HeroSection />
      <HowItWorksSection />
      <BenefitsSection />
      <Sec1Section />
      <TestimonialsSection />
      <HarmonySection />
      <Footer />
    </main>
  </div>
);

export default Index;
