"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

export function FinalCTA() {
  const [showBookingNotice, setShowBookingNotice] = useState(false);

  return (
    <section className="relative py-20 sm:py-28 text-[#0E0D35] overflow-hidden border-t border-[#E8E8F0]">
      {/* Full-Bleed Background Photography */}
      <Image
        src="/RBLU PHOTOS/Hotel outside Pics/Facade with pool.jpg"
        alt="Radisson Blu Hotel Rudrapur"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#0E0D35]/55 backdrop-blur-[2px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-5xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl border border-[#C6A568]/40 shadow-2xl p-8 sm:p-12 lg:p-14 text-center space-y-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#AA8B54] block">
            RESERVATIONS &amp; CELEBRATIONS
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.14] text-[#0E0D35]">
            Make your next celebration memorable.
          </h2>

          <p className="text-sm sm:text-base text-[#5A5A68] font-light leading-relaxed max-w-2xl mx-auto">
            Plan a grand banquet, discover our dining experiences, or find a space for your next gathering in Rudrapur.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button
              variant="primary-gold"
              size="lg"
              className="w-full sm:w-auto px-8 py-4 text-xs uppercase tracking-widest font-semibold"
              onClick={() => {
                if (siteConfig.booking.isConfigured && siteConfig.booking.engineUrl) {
                  window.open(siteConfig.booking.engineUrl, "_blank", "noopener,noreferrer");
                } else {
                  setShowBookingNotice(true);
                }
              }}
            >
              Book Your Banquet
            </Button>

            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs uppercase tracking-widest font-semibold rounded border border-[#0E0D35]/25 text-[#0E0D35] hover:bg-[#0E0D35] hover:text-white transition-all"
            >
              <span>Enquire About an Event</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="pt-4 border-t border-[#E8E8F0] flex flex-wrap items-center justify-center gap-6 text-xs text-[#5A5A68]">
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-[#AA8B54] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#AA8B54]" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <span className="text-[#0E0D35]/20">|</span>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#AA8B54] transition-colors text-[#0E0D35] font-medium"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#AA8B54]" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </Container>

      {/* Booking Notice Fallback Dialog */}
      {showBookingNotice && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in"
        >
          <div className="bg-white border border-[#E8E8F0] text-[#0E0D35] rounded-xl max-w-md w-full p-6 sm:p-7 shadow-2xl relative">
            <h3 className="font-serif text-2xl text-[#0E0D35] mb-2">
              Book Your Banquet
            </h3>
            <p className="text-[#5A5A68] text-xs sm:text-sm leading-relaxed mb-5 font-light">
              Online reservations for Radisson Hotel Rudrapur are being finalized with central reservation systems.
              <br /><br />
              Please contact the front desk team for immediate reservation confirmations:
            </p>
            <div className="space-y-2.5 bg-[#FAF8F5] p-4 rounded-lg border border-[#E8E8F0] mb-6 text-xs sm:text-sm">
              <div className="flex justify-between items-center">
                <span className="text-[#AA8B54]">Telephone:</span>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="text-[#0E0D35] hover:text-[#AA8B54] font-medium"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#AA8B54]">Email:</span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-[#0E0D35] hover:text-[#AA8B54] font-medium"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowBookingNotice(false)}
              className="w-full py-2.5 rounded-lg bg-[#0E0D35] text-white text-xs uppercase tracking-widest font-semibold hover:bg-[#AA8B54] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default FinalCTA;
