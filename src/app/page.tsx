import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeatureBento } from "@/components/FeatureBento";
import { RoiCalculator } from "@/components/RoiCalculator";
import { LeadFunnel } from "@/components/LeadFunnel";
import { ComparisonSection } from "@/components/ComparisonSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { GrowthToolbar } from "@/components/GrowthToolbar";
import { TelemetryDrawer } from "@/components/TelemetryDrawer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <FeatureBento />
        <RoiCalculator />
        <LeadFunnel />
        <ComparisonSection />
        <FaqAccordion />
      </main>
      <Footer />
      <GrowthToolbar />
      <TelemetryDrawer />
    </div>
  );
}
