import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Grid3X3, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const galleryPhotos = [
  {
    src: "/RBLU PHOTOS/Hotel outside Pics/Facade with pool.jpg",
    alt: "Radisson Blu Rudrapur Facade & Poolside",
    label: "Exterior & Poolside",
  },
  {
    src: "/hotel-photos/celebrations-events-poolside.jpg",
    alt: "Poolside Celebrations & Events",
    label: "Pool Lawn",
  },
  {
    src: "/hotel-photos/grand-stage-decor.jpg",
    alt: "Grand Stage & Floral Decor",
    label: "Grand Stage & Decor",
  },
  {
    src: "/hotel-photos/birthday-celebration-hall.jpg",
    alt: "Birthday & Social Celebrations",
    label: "Birthday & Socials",
  },
  {
    src: "/sapphire-wedding/0J8A8211.JPG",
    alt: "Sapphire Ballroom Wedding",
    label: "Sapphire Ballroom",
  },
  {
    src: "/hotel-photos/swimming-pool.jpg",
    alt: "Swimming Pool & Recreation",
    label: "Wellness & Pool",
  },
];

export function GalleryPreviewSection() {
  return (
    <section className="py-14 sm:py-20 bg-white text-[#0E0D35] border-t border-[#E8E8F0]">
      <Container>
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-6">
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#AA8B54] block">
                VISUAL SHOWCASE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight text-[#0E0D35]">
                Moments &amp; spaces in focus.
              </h2>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0E0D35] hover:bg-[#C6A568] text-white hover:text-[#0E0D35] text-xs font-semibold uppercase tracking-widest transition-all duration-300 hover:scale-105 shrink-0 shadow-sm"
            >
              <Grid3X3 className="w-4 h-4" />
              <span>Show All Photos</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryPhotos.map((photo, idx) => (
            <Reveal key={photo.src} direction="up" delayMs={idx * 80}>
              <Link
                href="/gallery"
                className="group relative block aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-950 border border-[#E8E8F0] shadow-sm hover:shadow-xl transition-all duration-500"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-serif text-base sm:text-lg text-white">
                    {photo.label}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/90 text-[#0E0D35] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-[#C6A568]">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default GalleryPreviewSection;
