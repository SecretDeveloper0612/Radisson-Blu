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
      image: "/hotel-photos/celebrations-events-poolside.jpg",
      href: "/venues",
    },
    {
      index: "02",
      category: "ACCOMMODATIONS",
      title: "Rooms & Suites",
      description:
        "Calm, thoughtfully appointed sanctuaries tailored for restorative rest and corporate focus.",
      image: "/hotel-photos/room-suite.jpg",
      href: "/rooms",
    },
    {
      index: "03",
      category: "GASTRONOMY",
      title: "Signature Dining",
      description:
        "Theatrical live kitchens and regional delicacies at Kumaon Cafe, complemented by artisanal cocktails.",
      image: "/RBLU PHOTOS/Restaurent/Restaurant.jpg",
      href: "/venues/kumaon-cafe",
    },
  ];

  const [featured, ...secondary] = experiences;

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

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Featured Large Left Card */}
          <div className="lg:col-span-7">
            <Reveal direction="up" delayMs={100} className="h-full">
              <Link
                href={featured.href}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8E8F0] bg-neutral-950 min-h-[420px] lg:min-h-[540px] h-full p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15 pointer-events-none" />

                {/* Top Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[10px] font-mono tracking-widest text-[#C6A568] uppercase">
                    {featured.index} &bull; {featured.category}
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white/95 text-[#0E0D35] flex items-center justify-center shadow-md transition-transform duration-300 group-hover:bg-[#C6A568] group-hover:scale-110">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 space-y-2.5 max-w-xl">
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white group-hover:text-[#C6A568] transition-colors">
                    {featured.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 font-light leading-relaxed">
                    {featured.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>

          {/* Right Stacked Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {secondary.map((item, idx) => (
              <Reveal
                key={item.index}
                direction="up"
                delayMs={(idx + 2) * 120}
                className="flex-1"
              >
                <Link
                  href={item.href}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E8E8F0] bg-neutral-950 min-h-[250px] lg:min-h-[258px] h-full p-6 shadow-md hover:shadow-xl transition-all duration-500"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15 pointer-events-none" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[10px] font-mono tracking-widest text-[#C6A568] uppercase">
                      {item.index} &bull; {item.category}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white/95 text-[#0E0D35] flex items-center justify-center shadow-md transition-transform duration-300 group-hover:bg-[#C6A568] group-hover:scale-110">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="relative z-10 space-y-1.5">
                    <h3 className="font-serif text-2xl sm:text-[26px] font-normal text-white group-hover:text-[#C6A568] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/80 font-light line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ExperienceSection;
