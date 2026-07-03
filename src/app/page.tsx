import Navbar from "@/app/components/layout/Navbar";

import Hero from "@/app/components/home/Hero";
import Stats from "@/app/components/home/Stats";
import Features from "@/app/components/home/Features";
import HowItWorks from "@/app/components/home/HowItWorks";
import Companies from "@/app/components/home/Companies";
import Vacancies from "@/app/components/home/Vacancies";
import AISection from "@/app/components/home/AISection";
import CTA from "@/app/components/home/CTA";
import Footer from "@/app/components/layout/Footer";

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