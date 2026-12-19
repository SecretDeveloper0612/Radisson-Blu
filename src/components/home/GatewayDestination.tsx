"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  Car,
  ChevronLeft,
  ChevronRight,
  Plane,
  Building2,
  Mountain,
  Trees,
  Landmark,
  Waves,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

interface ExcursionItem {
  id: string;
  name: string;
  category: string;
  distance: string;
  driveTime: string;
  description: string;
  image: string;
  typeIcon: "airport" | "business" | "mountain" | "nature" | "spiritual" | "lake";
}

const destinations: ExcursionItem[] = [
  {
    id: "nainital",
    name: "Nainital Lake & Hill Station",
    category: "Iconic Hill Getaway",
    distance: "74 km",
    driveTime: "approx. 2 hr 10 min",
    description:
      "Emerald crescent-shaped lake surrounded by seven verdant peaks, scenic viewpoints, Tibetan bazaars, and colonial-era heritage walking paths.",
    image: "/attractions/nainital.webp",
    typeIcon: "mountain",
  },
  {
    id: "kainchi",
    name: "Kainchi Dham (Neem Karoli Baba Ashram)",
    category: "Spiritual Hill Sanctuary",
    distance: "83 km",
    driveTime: "approx. 2 hr 45 min",
    description:
      "World-revered Himalayan ashram of Neem Karoli Baba nestled in a serene pine valley, attracting spiritual seekers, world leaders, and pilgrims worldwide.",
    image: "/hotel-photos/kainchi-dham.jpg",
    typeIcon: "spiritual",
  },
  {
    id: "nanakmatta",
    name: "Gurudwara Nanakmatta Sahib & Dam",
    category: "Historic Spiritual Pilgrimage",
    distance: "46 km",
    driveTime: "approx. 1 hr 10 min",
    description:
      "Sacred historic Sikh pilgrimage site associated with Guru Nanak Dev Ji, featuring an expansive serene sarovar, majestic white marble architecture, and nearby reservoir.",
    image:
      "https://cdn.tripuntold.com/media/photos/location/2018/10/30/aaff80a9-ca1c-4fd0-bf65-4bc6e8aca3a3.jpg",
    typeIcon: "spiritual",
  },
  {
    id: "bhimtal",
    name: "Bhimtal Lake & Island Sanctuary",
    category: "Scenic Lake & Water Retreat",
    distance: "64 km",
    driveTime: "approx. 2 hr",
    description:
      "Picturesque mountain lake featuring an iconic central island aquarium, Victorian masonry dam, tranquil boating waters, and peaceful forested trails.",
    image: "/hotel-photos/bhimtal-lake.jpg",
    typeIcon: "lake",
  },
  {
    id: "corbett",
    name: "Jim Corbett National Park (Ramnagar)",
    category: "Wildlife & Safari Sanctuary",
    distance: "108 km",
    driveTime: "approx. 2 hr 45 min",
    description:
      "India's oldest national park, home to the majestic Bengal tiger, wild Asian elephants, and hundreds of bird species amidst dense sal forests.",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1200&q=80",
    typeIcon: "nature",
  },
  {
    id: "sattal",
    name: "Sattal (Seven Lakes)",
    category: "Pre-Wedding Photoshoot Spot",
    distance: "68 km",
    driveTime: "approx. 2 hr 10 min",
    description:
      "Seven interconnected freshwater lakes framed by dense oak and pine forests—an idyllic, tranquil canvas for romantic pre-wedding portraits.",
    image: "/hotel-photos/bhimtal-lake.jpg",
    typeIcon: "lake",
  },
  {
    id: "naukuchiatal",
    name: "Naukuchiatal (Nine-Cornered Lake)",
    category: "Scenic Lakeside Backdrop",
    distance: "71 km",
    driveTime: "approx. 2 hr 15 min",
    description:
      "Misty mountain waters, wooden boat piers, and blooming lotus coves creating timeless golden-hour frames for couples.",
    image: "/attractions/nainital.webp",
    typeIcon: "mountain",
  },
  {
    id: "pantnagar-garden",
    name: "Pantnagar Botanical Gardens",
    category: "Lush Heritage Photoshoot",
    distance: "14 km",
    driveTime: "approx. 20 min",
    description:
      "Expansive tree-lined boulevards, manicured lawns, and serene green avenues perfect for classic outdoor couple shoots just minutes away.",
    image: "/RBLU PHOTOS/Hotel outside Pics/Lawn and Pool.jpg",
    typeIcon: "nature",
  },
];

export function GatewayDestination() {
  const [activeItem, setActiveItem] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (sliderRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

      const cardWidth = 350;
      const newActive = Math.round(scrollLeft / cardWidth);
      setActiveItem(Math.min(Math.max(newActive, 0), destinations.length - 1));
    }
  };

  useEffect(() => {
    const el = sliderRef.current;
    if (el) {
      checkScroll();
      el.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
      return () => {
        el.removeEventListener("scroll", checkScroll);
        window.removeEventListener("resize", checkScroll);
      };
    }
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = sliderRef.current.clientWidth * 0.75;
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const getIcon = (type: ExcursionItem["typeIcon"]) => {
    switch (type) {
      case "mountain":
        return <Mountain className="w-3.5 h-3.5 text-[#C6A568]" />;
      case "spiritual":
        return <Landmark className="w-3.5 h-3.5 text-[#C6A568]" />;
      case "lake":
        return <Waves className="w-3.5 h-3.5 text-[#C6A568]" />;
      case "nature":
        return <Trees className="w-3.5 h-3.5 text-[#C6A568]" />;
      case "business":
        return <Building2 className="w-3.5 h-3.5 text-[#C6A568]" />;
      case "airport":
        return <Plane className="w-3.5 h-3.5 text-[#C6A568]" />;
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-[#FAF8F5] text-[#0E0D35] relative overflow-hidden border-t border-[#E8E8F0]">
      <Container className="relative z-10">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#AA8B54] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#AA8B54]" />
                PRE-WEDDING PHOTOSHOOT &amp; PRIME LOCATION
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#0E0D35]">
                A picture-perfect destination for your love story.
              </h2>
              <p className="text-sm sm:text-base text-[#5A5A68] font-light leading-relaxed">
                Set against the scenic surroundings of Nainital Road, Rudrapur, Radisson Blu offers an elegant and picturesque setting for pre-wedding photoshoots. With beautiful backdrops, stylish architecture, and a touch of luxury, create timeless memories and capture every special moment of your journey together.
              </p>
            </div>

            {/* Slider Navigation Controls */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono text-[#77766D] mr-1 hidden sm:inline">
                0{activeItem + 1} / 0{destinations.length}
              </span>
              <button
                type="button"
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                aria-label="Previous destination"
                className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  canScrollLeft
                    ? "border-[#0E0D35]/20 bg-white text-[#0E0D35] hover:bg-[#0E0D35] hover:text-white hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
                    : "border-[#E8E8F0] bg-white/60 text-[#5A5A68]/30 cursor-not-allowed"
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                aria-label="Next destination"
                className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-300 ${
                  canScrollRight
                    ? "border-[#0E0D35]/20 bg-white text-[#0E0D35] hover:bg-[#0E0D35] hover:text-white hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
                    : "border-[#E8E8F0] bg-white/60 text-[#5A5A68]/30 cursor-not-allowed"
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Full-Bleed Editorial Poster Card Slider */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {destinations.map((dest, idx) => (
              <div
                key={dest.id}
                onMouseEnter={() => setActiveItem(idx)}
                className="group relative w-[82vw] sm:w-[330px] lg:w-[350px] h-[440px] sm:h-[460px] shrink-0 snap-start rounded-2xl overflow-hidden bg-neutral-950 shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-between border border-black/10"
              >
                {/* Full-Bleed Background Photo */}
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 640px) 82vw, 350px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Cinematic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/25 pointer-events-none" />

                {/* Top Floating Bar: Index + Distance */}
                <div className="relative z-10 p-5 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white text-[10px] font-mono tracking-wider">
                    {getIcon(dest.typeIcon)}
                    <span>0{idx + 1}</span>
                  </div>

                  <div className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#0E0D35] text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
                    <MapPin className="w-3 h-3 text-[#AA8B54]" />
                    <span>{dest.distance}</span>
                  </div>
                </div>

                {/* Bottom Glassmorphic Content Panel */}
                <div className="relative z-10 p-5 sm:p-6 space-y-3">
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A568] font-semibold block">
                      {dest.category}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-white leading-snug group-hover:text-[#C6A568] transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-white/80 font-light line-clamp-3 leading-relaxed">
                      {dest.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-white/85">
                    <span className="flex items-center gap-1.5 font-light">
                      <Car className="w-3.5 h-3.5 text-[#C6A568]" />
                      {dest.driveTime}
                    </span>
                    <Link
                      href={`/contact?enquiryType=Excursions&destination=${encodeURIComponent(dest.name)}`}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#C6A568] hover:bg-[#d6b77d] text-[#0E0D35] text-[11px] font-semibold uppercase tracking-wider transition-all group-hover:scale-105"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Progress Dots */}
          <div className="flex items-center justify-center gap-2 pt-3">
            {destinations.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (sliderRef.current) {
                    const card = sliderRef.current.children[i] as HTMLElement;
                    if (card) {
                      card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
                    }
                  }
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeItem === i
                    ? "w-8 bg-[#C6A568]"
                    : "w-2 bg-[#0E0D35]/15 hover:bg-[#AA8B54]/60"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default GatewayDestination;
