import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Users,
  Maximize2,
  Utensils,
  Tv,
  Phone,
  Mail,
  Layers,
  ShieldCheck,
  Compass,
  FileText,
  Accessibility,
  Projector,
  Volume2,
  Sun,
  Mic,
  Gem,
  Crown,
  Calendar,
  Briefcase,
  Cake,
} from "lucide-react";
import { venuesData, sapphireCeremonies, concordOccasions } from "@/data/venues";
import { siteConfig } from "@/config/site";
import VenueGallerySection from "@/components/venues/VenueGallerySection";
import VenueHeroSlideshow from "@/components/venues/VenueHeroSlideshow";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

interface VenuePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return venuesData.map((venue) => ({
    slug: venue.slug,
  }));
}

export default async function VenueDetailPage({ params }: VenuePageProps) {
  const { slug } = await params;
  const venue = venuesData.find((v) => v.slug === slug);

  if (!venue) {
    notFound();
  }

  const relatedVenues = venuesData
    .filter((v) => v.id !== venue.id)
    .slice(0, 3);

  // Group features into organized pillars
  const avFeatures = venue.features.filter((f) =>
    /projection|audio|wi-fi|wifi|screen|camera|sound|acoustic|display/i.test(f)
  );
  const culinaryFeatures = venue.features.filter((f) =>
    /culinary|kitchen|catering|menu|dining|food|chef|patisserie|wine|bar|breakfast|coffee/i.test(
      f
    )
  );
  const guestFeatures = venue.features.filter(
    (f) => !avFeatures.includes(f) && !culinaryFeatures.includes(f)
  );

  // Resolve venue-specific or default amenities
  const defaultAmenities = [
    "Wheelchair-accessible",
    "AV equipment",
    "LED/LCD projector",
    "Sound system",
    "Stage - on request",
  ];

  const amenityConfigMap: Record<
    string,
    { badge: string; icon: React.ComponentType<{ className?: string }> }
  > = {
    "Natural daylight": {
      badge: "Available Feature",
      icon: Sun,
    },
    "Sound system": {
      badge: "Available Feature",
      icon: Volume2,
    },
    "Stage - on request": {
      badge: "Available On Request",
      icon: Layers,
    },
    "Wheelchair-accessible": {
      badge: "Accessible Feature",
      icon: Accessibility,
    },
    "AV equipment": {
      badge: "Available Feature",
      icon: Tv,
    },
    "LED/LCD projector": {
      badge: "Available Feature",
      icon: Projector,
    },
    Microphone: {
      badge: "Available Feature",
      icon: Mic,
    },
  };

  const venueAmenities = (
    venue.amenities && venue.amenities.length > 0
      ? venue.amenities
      : defaultAmenities
  ).map((name) => ({
    name,
    badge: amenityConfigMap[name]?.badge || "Available Feature",
    icon: amenityConfigMap[name]?.icon || Layers,
  }));

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF8F5]">
      {/* Venue Detail Hero with Video or Slideshow */}
      <section className="relative h-[85vh] min-h-[680px] max-h-[920px] flex items-end overflow-hidden bg-neutral-950">
        {venue.heroVideo ? (
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={venue.featuredImage}
              className="w-full h-full object-cover"
            >
              <source src={venue.heroVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          </div>
        ) : (
          <VenueHeroSlideshow
            images={[venue.featuredImage, ...venue.galleryImages]}
            venueName={venue.name}
          />
        )}

        <Container className="relative z-20 pb-16 sm:pb-20 pt-32 sm:pt-40 w-full">
          {/* Breadcrumb Navigation Pill */}
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <Link
              href="/venues"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/45 hover:bg-[#C6A568] hover:text-[#0E0D35] text-[#C6A568] border border-white/20 backdrop-blur-md transition-all text-xs uppercase tracking-widest font-medium shadow-md cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>All Venues</span>
            </Link>
            <span className="text-white/40 text-xs">/</span>
            <span className="text-white/80 text-xs tracking-wider font-light uppercase hidden sm:inline">
              {venue.name}
            </span>
          </div>

          {/* Category Badge & Headline */}
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#C6A568]/20 border border-[#C6A568]/40 text-[#C6A568] text-[11px] font-semibold uppercase tracking-[0.2em] backdrop-blur-sm">
              {venue.category}
            </span>
            {venue.isUpcoming && (
              <span className="text-[10px] font-bold uppercase tracking-widest bg-[#C6A568] text-[#0E0D35] px-3 py-1 rounded-full shadow-lg">
                {venue.statusBadge || "Coming Soon"}
              </span>
            )}
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white font-normal tracking-tight drop-shadow-sm">
            {venue.name}
          </h1>

          <p className="mt-3 text-base sm:text-xl text-[#E4DED2]/95 font-light max-w-2xl leading-relaxed drop-shadow">
            {venue.tagline}
          </p>
        </Container>
      </section>

      {/* Floating Quick Reference Bar (Connecting Hero & Content) */}
      <section className="relative z-30 -mt-10 sm:-mt-12 px-4 sm:px-6 lg:px-8">
        <Container>
          <div className="bg-white text-[#0E0D35] rounded-2xl border border-[#E8E8F0] shadow-xl p-5 sm:p-7 backdrop-blur-xl relative overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E8E8F0] relative z-10">
              {/* Metric 1: Capacity */}
              <div className="flex items-start gap-3.5 pt-0">
                <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E8F0] flex items-center justify-center text-[#AA8B54] shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#AA8B54] font-semibold block">
                    Guest Capacity
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0E0D35] block mt-0.5">
                    {venue.specs.capacity || "Flexible Planning"}
                  </span>
                </div>
              </div>

              {/* Metric 2: Floor Area */}
              <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-8">
                <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E8F0] flex items-center justify-center text-[#AA8B54] shrink-0">
                  <Maximize2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#AA8B54] font-semibold block">
                    Floor Space
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0E0D35] block mt-0.5">
                    {venue.specs.area || "Spacious Layout"}
                  </span>
                </div>
              </div>

              {/* Metric 3: Catering */}
              <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-8">
                <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E8F0] flex items-center justify-center text-[#AA8B54] shrink-0">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#AA8B54] font-semibold block">
                    Culinary Catering
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0E0D35] block mt-0.5 line-clamp-1">
                    {venue.specs.catering || "In-House Multi-Cuisine"}
                  </span>
                </div>
              </div>

              {/* Metric 4: Formats */}
              <div className="flex items-start gap-3.5 pt-4 md:pt-0 md:pl-8">
                <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E8F0] flex items-center justify-center text-[#AA8B54] shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#AA8B54] font-semibold block">
                    Configuration
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#0E0D35] block mt-0.5">
                    {venue.specs.setupStyles
                      ? venue.specs.setupStyles.slice(0, 2).join(" • ")
                      : venue.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Details Section */}
      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Content (8 Cols): Narrative, Gallery, Seating & Highlights */}
            <div className="lg:col-span-8 space-y-12">
              {/* Architectural Narrative / Overview */}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2">
                  <span className="w-6 h-[1px] bg-[#AA8B54]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#AA8B54]">
                    VENUE OVERVIEW
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#0E0D35] font-normal tracking-tight">
                  About {venue.name}
                </h2>
                <p className="text-base sm:text-lg text-[#4B4B59] leading-relaxed font-light pt-1">
                  {venue.fullDescription}
                </p>

                {/* Signature Space Attributes */}
                <div className="pt-3 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white border border-[#E8E8F0] text-xs font-medium text-[#0E0D35] shadow-xs">
                    <span>Radisson Signature Venue</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E8E8F0] text-xs font-medium text-[#0E0D35] shadow-xs">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#AA8B54]" />
                    <span>Dedicated Event Management</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E8E8F0] text-xs font-medium text-[#0E0D35] shadow-xs">
                    <Compass className="w-3.5 h-3.5 text-[#AA8B54]" />
                    <span>Custom Floor Layouts</span>
                  </span>
                </div>
              </div>

              {/* Spaces & Ambiance Gallery */}
              <VenueGallerySection
                venueName={venue.name}
                venueSlug={venue.slug}
                galleryImages={venue.galleryImages}
              />

              {/* Weddings & Celebrations Section (Specific to Sapphire) */}
              {false && venue?.slug === "sapphire" && (
                <div id="ceremonies" className="space-y-6 pt-2 scroll-mt-28">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AA8B54] block mb-1">
                      SIGNATURE CELEBRATIONS
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#0E0D35] font-normal">
                      Weddings & Ceremonies at Sapphire
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A5A68] font-light mt-1 max-w-2xl">
                      From sacred morning rituals to vibrant cocktail soirées and grand nuptials, Sapphire transforms effortlessly for every milestone tradition.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5">
                    {sapphireCeremonies.map((ceremony) => {
                      const anchorId =
                        ceremony.slug === "haldi-ceremony"
                          ? "haldi"
                          : ceremony.slug;

                      const Icon =
                        ceremony.slug === "haldi-ceremony"
                          ? Sun
                          : ceremony.slug === "ring-ceremony"
                          ? Gem
                          : Crown;

                      const themeAccent =
                        ceremony.slug === "haldi-ceremony"
                          ? "border-[#FDE68A]/80 hover:border-[#F59E0B]"
                          : ceremony.slug === "ring-ceremony"
                          ? "border-[#F8D7DA]/80 hover:border-[#AA8B54]"
                          : "border-[#E8D7B8]/80 hover:border-[#AA8B54]";

                      const iconBg =
                        ceremony.slug === "haldi-ceremony"
                          ? "bg-[#FEF9E7] text-[#D97706]"
                          : ceremony.slug === "ring-ceremony"
                          ? "bg-[#FDF4F5] text-[#AA8B54]"
                          : "bg-[#FAF5EB] text-[#AA8B54]";

                      return (
                        <div
                          key={ceremony.id}
                          id={anchorId}
                          className={`p-6 sm:p-7 rounded-2xl bg-white border ${themeAccent} transition-all shadow-sm hover:shadow-md scroll-mt-32 relative overflow-hidden`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-black/5 shadow-xs ${iconBg}`}
                              >
                                <Icon className="w-6 h-6" />
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#AA8B54]">
                                    {ceremony.category}
                                  </span>
                                </div>
                                <h4 className="font-serif text-2xl text-[#0E0D35]">
                                  {ceremony.name}
                                </h4>
                                <p className="text-xs sm:text-sm text-[#4B4B59] font-light leading-relaxed max-w-xl pt-1">
                                  {ceremony.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-col sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E8E8F0]">
                              {ceremony.guestCapacity && (
                                <div className="text-left sm:text-right">
                                  <span className="text-[10px] uppercase tracking-wider text-[#77766D] block">
                                    Guest Capacity
                                  </span>
                                  <span className="text-xs font-semibold text-[#0E0D35]">
                                    {ceremony.guestCapacity}
                                  </span>
                                </div>
                              )}
                              <Button
                                variant="primary-gold"
                                size="sm"
                                href={`/contact?venue=Sapphire&enquiryType=Event%20Planning&event=${encodeURIComponent(
                                  ceremony.name
                                )}`}
                                className="text-[11px] uppercase tracking-wider font-semibold"
                              >
                                Enquire for {ceremony.name.split(" ")[0]} &rarr;
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Versatile Occasions Section (Specific to Concord) */}
              {venue.slug === "concord" && (
                <div id="occasions" className="space-y-6 pt-2 scroll-mt-28">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AA8B54] block mb-1">
                      VERSATILE OCCASIONS
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#0E0D35] font-normal">
                      Meetings & Celebrations at Concord
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5A5A68] font-light mt-1 max-w-2xl">
                      From high-focus corporate conferences and seminar presentations to intimate weddings and jubilant birthday galas.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5">
                    {concordOccasions.map((occasion) => {
                      const Icon =
                        occasion.slug === "business-meetings"
                          ? Briefcase
                          : occasion.slug === "wedding"
                          ? Crown
                          : Cake;

                      const themeAccent =
                        occasion.slug === "business-meetings"
                          ? "border-[#BFDBFE]/80 hover:border-[#2563EB]"
                          : occasion.slug === "wedding"
                          ? "border-[#E8D7B8]/80 hover:border-[#AA8B54]"
                          : "border-[#FBCFE8]/80 hover:border-[#DB2777]";

                      const iconBg =
                        occasion.slug === "business-meetings"
                          ? "bg-[#EFF6FF] text-[#2563EB]"
                          : occasion.slug === "wedding"
                          ? "bg-[#FAF5EB] text-[#AA8B54]"
                          : "bg-[#FDF2F8] text-[#DB2777]";

                      return (
                        <div
                          key={occasion.id}
                          id={occasion.slug}
                          className={`p-6 sm:p-7 rounded-2xl bg-white border ${themeAccent} transition-all shadow-sm hover:shadow-md scroll-mt-32 relative overflow-hidden`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div
                                className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-black/5 shadow-xs ${iconBg}`}
                              >
                                <Icon className="w-6 h-6" />
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#AA8B54]">
                                    {occasion.category}
                                  </span>
                                </div>
                                <h4 className="font-serif text-2xl text-[#0E0D35]">
                                  {occasion.name}
                                </h4>
                                <p className="text-xs sm:text-sm text-[#4B4B59] font-light leading-relaxed max-w-xl pt-1">
                                  {occasion.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex flex-col sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E8E8F0]">
                              {occasion.guestCapacity && (
                                <div className="text-left sm:text-right">
                                  <span className="text-[10px] uppercase tracking-wider text-[#77766D] block">
                                    Capacity
                                  </span>
                                  <span className="text-xs font-semibold text-[#0E0D35]">
                                    {occasion.guestCapacity}
                                  </span>
                                </div>
                              )}
                              <Button
                                variant="primary-gold"
                                size="sm"
                                href={`/contact?venue=Concord&enquiryType=Event%20Planning&event=${encodeURIComponent(
                                  occasion.name
                                )}`}
                                className="text-[11px] uppercase tracking-wider font-semibold"
                              >
                                Enquire for {occasion.name.split(" ")[0]} &rarr;
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Venue Amenities & Event Equipment */}
              <div className="space-y-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AA8B54] block mb-1">
                    VENUE AMENITIES
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0E0D35] font-normal">
                    Amenities & Event Equipment
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5A5A68] font-light mt-1">
                    Comprehensive facilities, modern audiovisual infrastructure, and accessibility features designed for your event.
                  </p>
                </div>

                <div
                  className={`grid gap-3 ${
                    venueAmenities.length === 4
                      ? "grid-cols-2 sm:grid-cols-4"
                      : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                  }`}
                >
                  {venueAmenities.map((item, idx) => {
                    const IconComponent = item.icon;
                    return (
                      <div
                        key={idx}
                        className={`p-4 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#C6A568] transition-all shadow-xs hover:shadow-sm text-center space-y-2 group flex flex-col items-center justify-between min-h-[130px] ${
                          venueAmenities.length === 5 && idx === 4
                            ? "col-span-2 sm:col-span-1"
                            : ""
                        }`}
                      >
                        <div className="w-10 h-10 mx-auto rounded-full bg-[#FAF8F5] group-hover:bg-[#C6A568]/15 border border-[#E8E8F0] group-hover:border-[#C6A568]/30 flex items-center justify-center text-[#AA8B54] transition-colors shrink-0">
                          <IconComponent className="w-4 h-4" />
                        </div>
                        <div className="w-full">
                          <span className="font-medium text-xs sm:text-sm text-[#0E0D35] block leading-snug">
                            {item.name}
                          </span>
                          <span className="text-[10px] text-[#5A5A68] uppercase tracking-wider block mt-1">
                            {item.badge}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Distinctive Highlights */}
              <div className="space-y-5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AA8B54] block mb-1">
                    KEY DISTINCTIONS
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0E0D35] font-normal">
                    What Sets {venue.name} Apart
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {venue.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3.5 p-4 sm:p-5 rounded-xl bg-white border border-[#E8E8F0] hover:border-[#C6A568]/70 hover:shadow-sm transition-all group"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#AA8B54] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <span className="text-xs sm:text-sm text-[#242436] font-light leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Specifications Categorized */}
              <div className="space-y-6">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AA8B54] block mb-1">
                    EVENT SERVICES & SPECS
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0E0D35] font-normal">
                    Technical & Event Services
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Category 1: Audiovisual & Lighting */}
                  <div className="p-5 rounded-xl bg-white border border-[#E8E8F0] space-y-3 shadow-xs">
                    <div className="flex items-center gap-2 text-[#AA8B54] font-medium text-xs uppercase tracking-wider">
                      <Tv className="w-4 h-4" />
                      <span>Audio & Visual</span>
                    </div>
                    <ul className="space-y-2 text-xs text-[#5A5A68] font-light">
                      {(avFeatures.length > 0 ? avFeatures : venue.features.slice(0, 2)).map(
                        (feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#AA8B54] shrink-0 mt-1.5" />
                            <span>{feat}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  {/* Category 2: Culinary & Banqueting */}
                  <div className="p-5 rounded-xl bg-white border border-[#E8E8F0] space-y-3 shadow-xs">
                    <div className="flex items-center gap-2 text-[#AA8B54] font-medium text-xs uppercase tracking-wider">
                      <Utensils className="w-4 h-4" />
                      <span>Banqueting & Dining</span>
                    </div>
                    <ul className="space-y-2 text-xs text-[#5A5A68] font-light">
                      {(culinaryFeatures.length > 0
                        ? culinaryFeatures
                        : venue.features.slice(2, 4)
                      ).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#AA8B54] shrink-0 mt-1.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Category 3: Guest Comfort & Logistics */}
                  <div className="p-5 rounded-xl bg-white border border-[#E8E8F0] space-y-3 shadow-xs">
                    <div className="flex items-center gap-2 text-[#AA8B54] font-medium text-xs uppercase tracking-wider">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Guest Services</span>
                    </div>
                    <ul className="space-y-2 text-xs text-[#5A5A68] font-light">
                      {(guestFeatures.length > 0 ? guestFeatures : venue.features.slice(4)).map(
                        (feat, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#AA8B54] shrink-0 mt-1.5" />
                            <span>{feat}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bespoke Floor Plan Blueprint Card */}
              <div className="rounded-2xl p-6 sm:p-8 bg-white text-[#0E0D35] border border-[#E8E8F0] relative overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
                <div className="space-y-2 max-w-xl relative z-10">
                  <span className="text-[10px] uppercase tracking-widest text-[#AA8B54] font-semibold flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Custom Blueprint & Schematics</span>
                  </span>
                  <h4 className="font-serif text-2xl text-[#0E0D35] font-normal">
                    Need a personalized floor plan?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5A5A68] font-light leading-relaxed">
                    Our event engineers craft bespoke 2D/3D seating layouts tailored to your exact stage specifications, guest counts, and floral themes.
                  </p>
                </div>
                <Button
                  variant="primary-gold"
                  size="sm"
                  href={`/contact?venue=${encodeURIComponent(
                    venue.name + " (Floor Plan Request)"
                  )}`}
                  className="shrink-0 text-xs uppercase tracking-widest font-semibold px-6 py-3 shadow-md hover:scale-105 transition-all relative z-10"
                >
                  Request Layout
                </Button>
              </div>
            </div>

            {/* Right Sidebar (4 Cols): Luxury Event Concierge & Specifications */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="bg-white text-[#0E0D35] rounded-2xl p-6 sm:p-8 border border-[#E8E8F0] shadow-xl space-y-6 relative overflow-hidden">
                {/* Header */}
                <div className="relative z-10">
                  <div className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FAF8F5] border border-[#E8E8F0] text-[#AA8B54] text-[10px] font-bold uppercase tracking-widest mb-2">
                    <span>EVENT CONCIERGE</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#0E0D35] font-normal">
                    Venue Specifications
                  </h3>
                  <p className="text-[11px] text-[#5A5A68] font-light mt-1">
                    Direct Planning & Instant Quotation
                  </p>
                </div>

                {/* Specification Table */}
                <div className="space-y-3.5 text-xs font-light divide-y divide-[#E8E8F0] relative z-10">
                  <div className="pt-2 flex justify-between items-start gap-4">
                    <span className="text-[#5A5A68] font-medium shrink-0">
                      Category:
                    </span>
                    <span className="text-right font-semibold text-[#0E0D35]">
                      {venue.category}
                    </span>
                  </div>

                  <div className="pt-3 flex justify-between items-start gap-4">
                    <span className="text-[#5A5A68] flex items-center gap-1.5 shrink-0 font-medium">
                      <Users className="w-3.5 h-3.5 text-[#AA8B54]" />
                      <span>Capacity:</span>
                    </span>
                    <span className="text-right font-semibold text-[#0E0D35]">
                      {venue.specs.capacity || "Upon request"}
                    </span>
                  </div>

                  <div className="pt-3 flex justify-between items-start gap-4">
                    <span className="text-[#5A5A68] flex items-center gap-1.5 shrink-0 font-medium">
                      <Maximize2 className="w-3.5 h-3.5 text-[#AA8B54]" />
                      <span>Floor Space:</span>
                    </span>
                    <span className="text-right font-semibold text-[#0E0D35]">
                      {venue.specs.area || "Upon request"}
                    </span>
                  </div>

                  <div className="pt-3 flex justify-between items-start gap-4">
                    <span className="text-[#5A5A68] flex items-center gap-1.5 shrink-0 font-medium">
                      <Utensils className="w-3.5 h-3.5 text-[#AA8B54]" />
                      <span>Catering:</span>
                    </span>
                    <span className="text-right font-semibold text-[#0E0D35]">
                      {venue.specs.catering || "In-house culinary banquet"}
                    </span>
                  </div>

                  {venue.specs.setupStyles && (
                    <div className="pt-3 space-y-2">
                      <span className="text-[#5A5A68] flex items-center gap-1.5 font-medium">
                        <Layers className="w-3.5 h-3.5 text-[#AA8B54]" />
                        <span>Setup Formats:</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {venue.specs.setupStyles.map((style, i) => (
                          <span
                            key={i}
                            className="bg-[#FAF8F5] text-[#0E0D35] text-[10px] px-2.5 py-1 rounded-md border border-[#E8E8F0] font-medium"
                          >
                            {style}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* CTA Actions */}
                {venue.isUpcoming ? (
                  <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E8E8F0] text-center space-y-2.5 relative z-10">
                    <div className="inline-flex items-center gap-1.5 text-xs text-[#AA8B54] font-bold uppercase tracking-wider">
                      <AlertCircle className="w-4 h-4" />
                      <span>Currently in Development</span>
                    </div>
                    <p className="text-[11px] text-[#5A5A68] font-light leading-relaxed">
                      This venue is not yet open for general bookings. Expressions of interest for future dates are welcome.
                    </p>
                    <Button
                      variant="primary-gold"
                      size="sm"
                      href={`/contact?venue=${encodeURIComponent(venue.name + " (Upcoming)")}`}
                      className="w-full text-xs uppercase tracking-widest mt-2"
                    >
                      Pre-Register Interest
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3 pt-2 relative z-10">
                    <Button
                      variant="primary-gold"
                      size="lg"
                      href={`/contact?venue=${encodeURIComponent(venue.name)}`}
                      className="w-full text-xs uppercase tracking-widest font-semibold shadow-md hover:shadow-xl transition-all"
                    >
                      Enquire for this Venue
                    </Button>
                    <a
                      href="https://razorpay.me/@rocklandhotelsrudrapurprivate"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-4 px-8 rounded-[6px] bg-[#0E0D35] hover:bg-[#AA8B54] text-white text-xs uppercase tracking-widest font-semibold shadow-md hover:shadow-xl transition-all"
                    >
                      <span>Pay Now</span>
                    </a>
                    <p className="text-[11px] text-[#77766D] text-center font-light">
                      Personalized quote & capacity options within 4 hours
                    </p>
                  </div>
                )}

                {/* Direct Contact Desk */}
                <div className="pt-4 border-t border-[#E8E8F0] space-y-2.5 text-xs relative z-10">
                  <span className="text-[10px] uppercase tracking-widest text-[#AA8B54] font-semibold block">
                    Direct Banquet Desk
                  </span>
                  <div className="flex items-center justify-between text-[#0E0D35]">
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className="flex items-center gap-2 hover:text-[#AA8B54] transition-colors font-medium"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#AA8B54]" />
                      <span>{siteConfig.contact.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="flex items-center gap-2 hover:text-[#AA8B54] transition-colors font-medium"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#AA8B54]" />
                      <span>Email Desk</span>
                    </a>
                  </div>
                </div>

                {/* Trust Signals */}
                <div className="pt-3 border-t border-[#E8E8F0] space-y-1.5 text-[11px] text-[#5A5A68] font-light relative z-10">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A568] shrink-0" />
                    <span>Dedicated Banquet Coordinator assigned</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A568] shrink-0" />
                    <span>Master Chef custom tasting session</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C6A568] shrink-0" />
                    <span>Full AV engineering & power backup</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Venues Section */}
          {relatedVenues.length > 0 && (
            <div className="mt-20 pt-16 border-t border-[#E8E8F0]">
              <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#AA8B54] block mb-1">
                    EXPLORE OTHER SPACES
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#0E0D35] font-normal">
                    More Venues at Radisson Rudrapur
                  </h3>
                </div>
                <Link
                  href="/venues"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#0E0D35] hover:text-[#AA8B54] transition-colors"
                >
                  <span>View All Venues</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedVenues.map((item) => (
                  <Link
                    key={item.id}
                    href={`/venues/${item.slug}`}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#E8E8F0] hover:border-[#C6A568] transition-all shadow-sm hover:shadow-xl flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-neutral-900 overflow-hidden">
                        <Image
                          src={item.featuredImage}
                          alt={item.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-md text-[#C6A568] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-white/15">
                          {item.category}
                        </div>
                      </div>
                      <div className="p-6">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#AA8B54] block mb-1">
                          {item.specs.capacity ? item.specs.capacity.split("/")[0].trim() : "Flexible Capacity"}
                        </span>
                        <h4 className="font-serif text-xl sm:text-2xl text-[#0E0D35] group-hover:text-[#AA8B54] transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-xs text-[#5A5A68] font-light mt-2 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-[#0E0D35] group-hover:text-[#AA8B54] transition-colors border-t border-[#E8E8F0]/70 mt-4">
                      <span className="pt-3">Explore Venue</span>
                      <ArrowRight className="w-4 h-4 pt-3 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
