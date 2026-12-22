import React from "react";
import HeroSection from "@/components/home/HeroSection";
import IntroductionSection from "@/components/home/IntroductionSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import GrandOfferingsSection from "@/components/home/GrandOfferingsSection";
import WellnessRecreation from "@/components/home/WellnessRecreation";
import GatewayDestination from "@/components/home/GatewayDestination";
import GalleryPreviewSection from "@/components/home/GalleryPreviewSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FinalCTA from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Section A: Hero with cinematic video loop */}
      <HeroSection />

      {/* Section B: The Radisson Experience Introduction */}
      <IntroductionSection />

      {/* Section C: Discover the Experience (Rooms, Dining, Events) */}
      <ExperienceSection />

      {/* Grand Offerings 3D Coverflow Showcase */}
      <GrandOfferingsSection />

      {/* Section D: Restorative Wellness & Recreation (Pool, Spa, Fitness) - Disabled */}
      {/* <WellnessRecreation /> */}

      {/* Section F: Regional Connectivity & Himalayan Gateway Destinations */}
      <GatewayDestination />

      {/* Gallery Preview (6 Photos + Show All Photos) */}
      <GalleryPreviewSection />

      {/* Section F: Infinite Testimonials Carousels */}
      <TestimonialsSection />

      {/* Section G: Final Conversion CTA */}
      <FinalCTA />
    </div>
  );
}
