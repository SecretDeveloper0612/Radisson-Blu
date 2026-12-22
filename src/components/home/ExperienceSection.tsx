import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export function ExperienceSection() {
  const experiences = [
    {
      index: "01",
      category: "EVENTS & CELEBRATIONS",
      title: "Celebrations & Events",
      description:
        "Regal ballrooms, lush manicured lawns, and executive meeting rooms for gatherings of all scales.",
      image: "/hotel-photos/celebrations-events-poolside-v2.jpg",
      href: "/venues",
    },
  ];

  const [featured] = experiences;

  return (
    <section className="py-14 sm:py-20 bg-white text-[#0E0D35] overflow-hidden border-t border-[#E8E8F0]">
      <Container>
        {/* Section Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#AA8B54] block">
                DISCOVER THE PROPERTY
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#0E0D35]">
                Curated spaces designed to inspire.
              </h2>
            </div>
            <Link
              href="/venues"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0E0D35] hover:text-[#AA8B54] transition-colors shrink-0 group"
            >
              <span>View All Spaces</span>
              <ArrowUpRight className="w-4 h-4 text-[#AA8B54] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>

        {/* Featured Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Full-Width Card */}
          <div className="lg:col-span-12">
            <Reveal direction="up" delayMs={100} className="h-full">
              <Link
                href={featured.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E8F0] bg-white shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] overflow-hidden bg-neutral-100">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    sizes="100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Top Pill */}
                  <div className="relative z-10 p-5 sm:p-7 flex items-center justify-between">
                    <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-[#E8E8F0] text-[10px] font-mono font-semibold tracking-widest text-[#AA8B54] uppercase shadow-sm">
                      {featured.index} &bull; {featured.category}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-white/95 text-[#0E0D35] flex items-center justify-center shadow-md transition-transform duration-300 group-hover:bg-[#C6A568] group-hover:scale-110">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Clean Text Bar Below Image (no overlay on photo) */}
                <div className="p-6 sm:p-8 bg-white border-t border-[#E8E8F0]">
                  <div className="space-y-1.5 max-w-2xl">
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#0E0D35] group-hover:text-[#AA8B54] transition-colors">
                      {featured.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A5A68] font-light leading-relaxed">
                      {featured.description}
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ExperienceSection;
