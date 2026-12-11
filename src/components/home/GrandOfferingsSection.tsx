"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const offerings = [
  {
    index: "01",
    tag: "WEDDINGS",
    title: "Seamless Planning",
    description:
      "From bespoke mandap decor and floral styling to dedicated wedding concierges, we orchestrate every detail.",
    image: "/sapphire-wedding/0J8A8211.JPG",
    href: "/venues/sapphire/wedding",
  },
  {
    index: "02",
    tag: "VENUES",
    title: "Destination Expertise",
    description:
      "Host intimate or grand celebrations across our pillarless ballrooms and starlit poolside lawns.",
    image: "/Pool-Wedding/IMG_8451.JPG",
    href: "/venues/pool-lawn/wedding",
  },
  {
    index: "03",
    tag: "RITUALS",
    title: "Pre & Post Wedding Experiences",
    description:
      "Celebrate vibrant Haldi mornings, glamorous Sangeet nights, and intimate Roka ceremonies with effortless grace.",
    image: "/sapphire-haldi/0J8A8885.JPG",
    href: "/venues/pool-lawn/haldi",
  },
  {
    index: "04",
    tag: "GASTRONOMY",
    title: "Culinary & Banquet Mastery",
    description:
      "Curated multi-cuisine royal buffets, live chaat & dessert stations, and signature mocktail bars.",
    image: "/RBLU PHOTOS/Restaurent/Restaurant.jpg",
    href: "/venues/nh-87",
  },
];

export function GrandOfferingsSection() {
  const loopItems = [...offerings, ...offerings];

  return (
    <section className="py-14 sm:py-20 bg-[#FAF8F5] text-[#0E0D35] overflow-hidden border-t border-[#E8E8F0]">
      <Container>
        <Reveal direction="up">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-12 gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#AA8B54]">
                <Sparkles className="w-3.5 h-3.5" />
                GRAND OFFERINGS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#0E0D35]">
                Bespoke celebrations, effortlessly orchestrated.
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5A68] font-light leading-relaxed max-w-xl">
                Celebrate your love in breathtaking venues, with bespoke decor, gourmet dining, and impeccable hospitality turning your dream wedding into reality.
              </p>
            </div>

            <Link
              href="/contact?enquiryType=Wedding"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-[#C6A568] hover:bg-[#b59457] text-[#0E0D35] text-xs font-semibold uppercase tracking-wider shadow-sm transition-all duration-300 hover:scale-105 shrink-0 self-start lg:self-auto"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Reveal>
      </Container>

      {/* Infinite Card Slider */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex gap-6 w-max animate-[grandOfferingsScroll_32s_linear_infinite] hover:[animation-play-state:paused] px-3"
        >
          {loopItems.map((item, idx) => (
            <Link
              key={`${item.index}-${idx}`}
              href={item.href}
              className="group w-[80vw] sm:w-[340px] lg:w-[360px] shrink-0 bg-white rounded-2xl border border-[#E8E8F0] hover:border-[#C6A568] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 80vw, 360px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[10px] font-mono font-semibold tracking-widest text-[#0E0D35] shadow-sm">
                  {item.index} &bull; {item.tag}
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="font-serif text-xl font-normal text-[#0E0D35] group-hover:text-[#AA8B54] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#5A5A68] font-light leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 pt-3 text-[11px] font-semibold uppercase tracking-widest text-[#AA8B54] group-hover:text-[#0E0D35] transition-colors">
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes grandOfferingsScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}

export default GrandOfferingsSection;
