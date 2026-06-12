import Navbar from "@/components/layout/Navbar";

import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import Companies from "@/components/home/Companies";
import Vacancies from "@/components/home/Vacancies";
import AISection from "@/components/home/AISection";
import CTA from "@/components/home/CTA";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-white overflow-hidden">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <Hero />

      {/* STATS */}
      <Stats />

      {/* FEATURES */}
      <Features />

      {/* HOW IT WORKS */}
      <HowItWorks />

      {/* COMPANIES */}
      <Companies />

      {/* VACANCIES */}
      <Vacancies />

      {/* AI SECTION */}
      <AISection />

      {/* CTA */}
      <CTA />


      {/* FOOTER */}
      <Footer />

      
    </main>
  );
}