"use client";

import React from "react";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/config/site";

export function HeroSection() {
  const scrollToContent = () => {
    const nextSection = document.getElementById("radisson-experience-intro");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-[85dvh] sm:min-h-[88vh] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video with Cinematic Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          // poster="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2400&q=85"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        >
          <source
            src="/Neha%20%26%20Karan%20_%20Indian%20Wedding%20Teaser%202025_1080p.mp4"
            type="video/mp4"
          />
          <source
            src="/hero-wedding-teaser.mp4"
            type="video/mp4"
          />
        </video>
        {/* Lighter subtle gradient masks for crystal clear video visibility with text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-black/20" />
        <div className="absolute inset-0 bg-radial from-transparent via-transparent to-black/25" />
      </div>

      {/* Hero Content Centered Vertically */}
      <Container className="relative z-10 pt-24 pb-16 sm:pt-28 sm:pb-20 flex flex-col justify-center min-h-[85dvh] sm:min-h-[88vh]">
        <div className="max-w-3xl space-y-4 sm:space-y-6">
          {/* Eyebrow Label */}
          <div className="inline-flex items-center gap-2 sm:gap-3">
            <span className="w-6 sm:w-8 h-[1px] bg-[#C6A568]" />
            <span className="text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#C6A568] drop-shadow-sm">
              VYAH BY RADISSON BLU RUDRAPUR
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-3xl xs:text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] text-[#F7F4EC] font-normal leading-[1.12] sm:leading-[1.06] tracking-tight drop-shadow-md">
            Celebrations, beautifully reimagined.
          </h1>

          {/* Supporting Copy */}
          <p className="text-sm sm:text-lg md:text-xl text-[#E4DED2]/90 font-light leading-relaxed max-w-2xl drop-shadow-sm">
            Discover thoughtful comfort, memorable dining, and exceptional spaces for every occasion in the heart of Rudrapur.
          </p>

          {/* Category Tagline */}
          <div className="pt-1 text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.22em] sm:tracking-[0.25em] text-[#C6A568]/95 font-medium flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span>BANQUET</span>
            <span className="text-[#C6A568]/50">&bull;</span>
            <span>DINE</span>
            <span className="text-[#C6A568]/50">&bull;</span>
            <span>MEET</span>
            <span className="text-[#C6A568]/50">&bull;</span>
            <span>CELEBRATE</span>
          </div>

          {/* Action CTAs */}
          <div className="pt-3 sm:pt-4 flex flex-col items-stretch sm:items-start gap-3 sm:gap-4">
            {/* Direct Contact Phone Numbers before buttons */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <a
                href="tel:+918171000131"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-3.5 sm:py-2 rounded-xl bg-black/50 hover:bg-[#AA8B54] text-[#F7F4EC] hover:text-white border border-white/15 hover:border-[#AA8B54] backdrop-blur-md transition-all duration-300 text-[11px] sm:text-xs font-semibold tracking-wide shadow-sm group hover:scale-[1.02] active:scale-95"
              >
                <Phone className="w-3.5 h-3.5 text-[#C6A568] group-hover:text-white transition-colors shrink-0" />
                <span className="truncate">+91 81710 00131</span>
              </a>

              <a
                href="tel:+918171000114"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2.5 sm:px-3.5 sm:py-2 rounded-xl bg-black/50 hover:bg-[#AA8B54] text-[#F7F4EC] hover:text-white border border-white/15 hover:border-[#AA8B54] backdrop-blur-md transition-all duration-300 text-[11px] sm:text-xs font-semibold tracking-wide shadow-sm group hover:scale-[1.02] active:scale-95"
              >
                <Phone className="w-3.5 h-3.5 text-[#C6A568] group-hover:text-white transition-colors shrink-0" />
                <span className="truncate">+91 81710 00114</span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-5 w-full sm:w-auto pt-1 sm:pt-0">
              <Button
                variant="primary-gold"
                size="lg"
                href="/contact?enquiryType=Room+Booking"
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-xs sm:text-xs uppercase tracking-widest font-semibold shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
              >
                Book Your Banquet
              </Button>

              <Button
                variant="gold-outline"
                size="lg"
                href="/venues"
                className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-xs sm:text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 group bg-black/30 hover:bg-[#C6A568] hover:text-[#0E0D35] border border-[#C6A568] backdrop-blur-md transition-all active:scale-[0.98]"
              >
                <span>Explore Our Venues</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Down Indicator at Bottom */}
        <button
          onClick={scrollToContent}
          aria-label="Scroll down to explore"
          className="hidden xs:flex absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#C6A568]/70 hover:text-[#C6A568] transition-colors cursor-pointer group"
        >
          <span>Scroll</span>
          <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-bounce text-[#C6A568]" />
        </button>
      </Container>
    </div>
  );
}

export default HeroSection;
