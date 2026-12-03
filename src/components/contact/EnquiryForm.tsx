"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { enquiryFormSchema, EnquiryFormData } from "@/lib/validation";
import { siteConfig } from "@/config/site";

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialVenue = searchParams.get("venue") || "";
  const initialRoom = searchParams.get("room") || "";
  const initialType = (searchParams.get("enquiryType") ||
    (initialRoom ? "Room Booking" : "General Enquiry")) as EnquiryFormData["enquiryType"];

  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      enquiryType: initialType,
      eventDate: "",
      estimatedGuests: "",
      venuePreference: initialVenue || "",
      message: initialVenue
        ? `I am interested in hosting an event at ${initialVenue}. Please provide availability and tariff details.`
        : "",
    },
  });

  const onSubmit = async (data: EnquiryFormData) => {
    setSubmissionStatus("submitting");
    setErrorMessage(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload.error || "Unable to send enquiry.");
      }

      setSubmissionStatus("success");
      reset();
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Unable to send enquiry.");
      setSubmissionStatus("error");
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-10 border border-[#E8E8F0] shadow-xl">
      <div className="mb-8 space-y-2">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#AA8B54]">
          ONLINE ENQUIRY
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#0E0D35] font-normal">
          Plan Your Experience
        </h3>
        <p className="text-xs sm:text-sm text-[#5A5A68] font-light leading-relaxed">
          Submit your dates and event requirements. Our dedicated reservations and banqueting team will review your enquiry promptly.
        </p>
      </div>

      {submissionStatus === "success" ? (
        <div className="bg-white text-[#0E0D35] rounded-xl p-6 sm:p-8 border border-[#E8E8F0] shadow-xl space-y-4 animate-in fade-in">
          <div className="flex items-center gap-3 text-emerald-600">
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <h4 className="font-serif text-xl font-normal text-[#0E0D35]">
              Enquiry Sent Successfully
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-[#5A5A68] font-light leading-relaxed">
            Thank you for reaching out. Your enquiry has been sent to our reservations &amp; banqueting team, and we will get back to you shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmissionStatus("idle")}
            className="text-xs uppercase tracking-widest text-[#C6A568] hover:underline pt-2 block font-medium"
          >
            &larr; Send another enquiry
          </button>
        </div>
      ) : submissionStatus === "error" ? (
        <div className="bg-white text-[#0E0D35] rounded-xl p-6 sm:p-8 border border-red-200 shadow-xl space-y-4 animate-in fade-in">
          <div className="flex items-center gap-3 text-red-600">
            <AlertCircle className="w-6 h-6 shrink-0" />
            <h4 className="font-serif text-xl font-normal text-[#0E0D35]">
              Could Not Send Enquiry
            </h4>
          </div>
          <p className="text-xs sm:text-sm text-[#5A5A68] font-light leading-relaxed">
            {errorMessage || "Something went wrong while sending your enquiry."} Please try again or reach us directly:
          </p>

          <div className="bg-[#FAF8F5] p-4 rounded-lg border border-[#E8E8F0] space-y-2.5 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-[#AA8B54]">Direct Phone:</span>
              <a
                href={`tel:${siteConfig.contact.phone}`}
                className="text-[#0E0D35] hover:text-[#AA8B54] font-medium"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#AA8B54]">Direct Email:</span>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-[#0E0D35] hover:text-[#AA8B54] font-medium"
              >
                {siteConfig.contact.email}
              </a>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#AA8B54]">Instant WhatsApp:</span>
              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#AA8B54] hover:underline flex items-center gap-1 font-medium"
              >
                Message Concierge <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSubmissionStatus("idle")}
            className="text-xs uppercase tracking-widest text-[#C6A568] hover:underline pt-2 block font-medium"
          >
            &larr; Back to form
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label
              htmlFor="fullName"
              className="block text-xs uppercase tracking-wider text-[#0E0D35] font-medium"
            >
              Full Name *
            </label>
            <input
              type="text"
              id="fullName"
              placeholder="e.g. Rahul Sharma"
              {...register("fullName")}
              className="w-full bg-[#FAF8F5] border border-[#E8E8F0] rounded-xl px-4 py-2.5 text-sm text-[#0E0D35] focus:border-[#C6A568] focus:bg-white focus:outline-none transition-colors"
            />
            {errors.fullName && (
              <p className="text-xs text-rose-600 mt-1">{errors.fullName.message}</p>
            )}
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-xs uppercase tracking-wider text-[#0E0D35] font-medium"
              >
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                placeholder="name@example.com"
                {...register("email")}
                className="w-full bg-[#FAF8F5] border border-[#E8E8F0] rounded-xl px-4 py-2.5 text-sm text-[#0E0D35] focus:border-[#C6A568] focus:bg-white focus:outline-none transition-colors"
              />
              {errors.email && (
                <p className="text-xs text-rose-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="phone"
                className="block text-xs uppercase tracking-wider text-[#0E0D35] font-medium"
              >
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                placeholder="+91 98765 43210"
                {...register("phone")}
                className="w-full bg-[#FAF8F5] border border-[#E8E8F0] rounded-xl px-4 py-2.5 text-sm text-[#0E0D35] focus:border-[#C6A568] focus:bg-white focus:outline-none transition-colors"
              />
              {errors.phone && (
                <p className="text-xs text-rose-600 mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Enquiry Type & Venue Preference */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="enquiryType"
                className="block text-xs uppercase tracking-wider text-[#0E0D35] font-medium"
              >
                Enquiry Category *
              </label>
              <select
                id="enquiryType"
                {...register("enquiryType")}
                className="w-full bg-[#FAF8F5] border border-[#E8E8F0] rounded-xl px-4 py-2.5 text-sm text-[#0E0D35] focus:border-[#C6A568] focus:bg-white focus:outline-none transition-colors"
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Room Booking">Room Booking</option>
                <option value="Dining">Dining</option>
                <option value="Meeting">Meeting</option>
                <option value="Banquet or Celebration">Banquet or Celebration</option>
                <option value="Other">Other</option>
              </select>
              {errors.enquiryType && (
                <p className="text-xs text-rose-600 mt-1">{errors.enquiryType.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="venuePreference"
                className="block text-xs uppercase tracking-wider text-[#0E0D35] font-medium"
              >
                Preferred Venue (Optional)
              </label>
              <input
                type="text"
                id="venuePreference"
                placeholder="e.g. Sapphire, Queen's Field, NH 87"
                {...register("venuePreference")}
                className="w-full bg-[#FAF8F5] border border-[#E8E8F0] rounded-xl px-4 py-2.5 text-sm text-[#0E0D35] focus:border-[#C6A568] focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Event Date & Guest Count */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="eventDate"
                className="block text-xs uppercase tracking-wider text-[#0E0D35] font-medium"
              >
                Tentative Date (Optional)
              </label>
              <input
                type="date"
                id="eventDate"
                {...register("eventDate")}
                className="w-full bg-[#FAF8F5] border border-[#E8E8F0] rounded-xl px-4 py-2.5 text-sm text-[#0E0D35] focus:border-[#C6A568] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="estimatedGuests"
                className="block text-xs uppercase tracking-wider text-[#0E0D35] font-medium"
              >
                Estimated Guests (Optional)
              </label>
              <input
                type="text"
                id="estimatedGuests"
                placeholder="e.g. 50 or 250"
                {...register("estimatedGuests")}
                className="w-full bg-[#FAF8F5] border border-[#E8E8F0] rounded-xl px-4 py-2.5 text-sm text-[#0E0D35] focus:border-[#C6A568] focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Message */}
          <div className="space-y-1.5">
            <label
              htmlFor="message"
              className="block text-xs uppercase tracking-wider text-[#0E0D35] font-medium"
            >
              Message / Specific Requirements *
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Tell us more about your occasion, catering preferences, or questions..."
              {...register("message")}
              className="w-full bg-[#FAF8F5] border border-[#E8E8F0] rounded-xl px-4 py-2.5 text-sm text-[#0E0D35] focus:border-[#C6A568] focus:bg-white focus:outline-none transition-colors"
            />
            {errors.message && (
              <p className="text-xs text-rose-600 mt-1">{errors.message.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={submissionStatus === "submitting"}
            className="w-full bg-[#C6A568] hover:bg-[#b59457] text-[#0E0D35] font-semibold py-3.5 px-6 rounded-xl tracking-widest uppercase text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-sm hover:shadow-md hover:scale-[1.01] disabled:opacity-50 cursor-pointer"
          >
            {submissionStatus === "submitting" ? (
              <span>Transmitting...</span>
            ) : (
              <>
                <Send className="w-4 h-4 text-[#0E0D35]" />
                <span>Submit Enquiry</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

export default EnquiryForm;
