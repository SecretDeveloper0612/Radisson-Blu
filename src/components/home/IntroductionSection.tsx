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
                  More than a banquet. An experience to remember.
                </h2>
              </div>
            </Reveal>

            <Reveal direction="up" delayMs={200}>
              <p className="text-[16px] text-[#77766D] leading-relaxed font-light">
Discover the perfect blend of luxury, comfort, and warm hospitality at Radisson Blu Hotel, Rudrapur. Unwind in elegantly designed rooms that offer the perfect balance of style and convenience, whether you're travelling for business or leisure. Rejuvenate your senses with our exceptional wellness facilities, featuring a refreshing swimming pool, state-of-the-art fitness centre, luxurious spa, and professional salon services.

Celebrate life's most special moments at one of Rudrapur's finest wedding destinations. With stunning indoor and outdoor venues, elegant settings, bespoke catering, and expert event planning, we create the perfect backdrop for dream weddings, grand celebrations, and unforgettable memories.              </p>
            </Reveal>

            <Reveal direction="up" delayMs={300}>
              <p className="text-[16px] text-[#77766D] leading-relaxed font-light">
                From seamless business meetings and corporate gatherings to lavish weddings and social events, every occasion is elevated with personalised service and attention to detail. Explore the natural beauty surrounding Rudrapur, from lush green forests to exciting jungle safaris.

At Radisson Blu Hotel, Rudrapur, every celebration is an experience of luxury, every gathering becomes a cherished memory, and the Perfect Wedding Destination
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default IntroductionSection;
