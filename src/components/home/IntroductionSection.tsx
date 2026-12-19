import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export function IntroductionSection() {
  return (
    <section id="radisson-experience-intro" className="py-10 sm:py-14 bg-white text-[#0E0D35] scroll-mt-10 overflow-hidden">
      <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Photographic Composition with Smooth Reveal */}
          <div className="lg:col-span-6 space-y-4">
            <Reveal direction="right">
              <div className="relative aspect-[16/11] sm:aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl border border-[#E4DED2] group">
                <Image
                  src="/hotel-photos/banquet-lawn-hero.jpg"
                  alt="Radisson Hotel Rudrapur hospitality and grand facade"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>

          {/* Right Column: Editorial Text with Staggered Smooth Reveal */}
          <div className="lg:col-span-6 space-y-6">
            <Reveal direction="up" delayMs={100}>
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#AA8B54]">
                  THE RADISSON EXPERIENCE
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0E0D35] leading-[1.18] font-normal">
                  More Than a Banquet. An Experience to Remember
                </h2>
              </div>
            </Reveal>

            <Reveal direction="up" delayMs={200}>
              <p className="text-[16px] text-[#77766D] leading-relaxed font-light">
                Experience luxury, comfort, and warm hospitality at Radisson Blu Hotel, Rudrapur. Enjoy elegant rooms, a refreshing swimming pool, fitness centre, spa, and salon. Celebrate your special moments at our stunning indoor and outdoor wedding venues, complemented by bespoke catering and expert event planning.
              </p>
            </Reveal>

            <Reveal direction="up" delayMs={300}>
              <p className="text-[16px] text-[#77766D] leading-relaxed font-light">
                From dream weddings and grand celebrations to corporate meetings and social gatherings, we make every occasion memorable with personalised service and attention to detail.
              </p>
            </Reveal>

            <Reveal direction="up" delayMs={350}>
              <p className="text-[16px] text-[#0E0D35] leading-relaxed font-medium">
                Radisson Blu Hotel, Rudrapur – Your Perfect Wedding Destination.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroductionSection;
