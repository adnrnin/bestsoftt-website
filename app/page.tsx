import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CaseStudies } from "@/components/CaseStudies";
import { TechStack } from "@/components/TechStack";
import { DigitalProducts } from "@/components/DigitalProducts";
import { FixedScopeServices } from "@/components/FixedScopeServices";
import { PerformanceBento } from "@/components/PerformanceBento";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col relative">
      <Navbar />

      <div className="flex-grow">
        <Hero />
        <CaseStudies />
        <TechStack />
        <DigitalProducts />
        <FixedScopeServices />
        <PerformanceBento />
        <ContactSection />
      </div>

      <Footer />
    </main>
  );
}
