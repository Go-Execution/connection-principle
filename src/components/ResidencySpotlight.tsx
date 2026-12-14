"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkle,
  ArrowUpRight,
  FileText,
  X,
  MagnifyingGlassPlus,
} from "@phosphor-icons/react";

export function ResidencySpotlight() {
  const [modalImage, setModalImage] = useState<"cruise" | "flyer" | null>(null);

  return (
    <div className="crystal-card-gold rounded-3xl p-5 sm:p-8 lg:p-10 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Featured "Carla Wilson in Residence" Deck Portrait */}
        <div className="lg:col-span-7">
          <button
            type="button"
            data-agent="residency-enlarge-cruise"
            onClick={() => setModalImage("cruise")}
            className="group block w-full overflow-hidden rounded-2xl border border-[#C9A44C]/40 bg-[#08080A] p-2 text-left transition-colors hover:border-[#C9A44C]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
          >
            <div className="overflow-hidden rounded-xl">
              <img
                src="/images/carla-in-residence-cruise.webp"
                alt="Carla Wilson leaning beside a giant faceted crystal Queen chess piece on the aft deck of a luxury ocean ship at sunset: YOUR Move, Take the Next Step Toward the Life You Want."
                className="h-auto w-full block transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </div>
            <div className="flex items-center justify-between gap-2 px-2 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFBE6F]">
              <span>Carla Wilson in Residence</span>
              <span className="inline-flex items-center gap-1.5 text-[#C9A44C] group-hover:text-[#DFBE6F]">
                <MagnifyingGlassPlus size={14} />
                <span>View Full Size</span>
              </span>
            </div>
          </button>
        </div>

        {/* Right Column: International Speaking & Guest Enrichment Program + Executive Brief Trigger */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/45 bg-[#08080A]/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#DFBE6F]">
            <Sparkle size={13} weight="fill" className="text-[#C9A44C]" />
            <span>Carla Wilson in Residence</span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB] leading-[1.08]">
            International Speaking &amp; Guest Enrichment.
          </h3>

          <p className="text-sm sm:text-base text-[#F5F2EB]/90 leading-relaxed">
            Carla is expanding her signature YOUR MOVE platform into international speaking, luxury cruise enrichment, wellness retreats, and executive guest experiences.
          </p>

          <p className="text-xs sm:text-sm text-[#A6A39B] leading-relaxed">
            Through the developing <strong className="text-[#DFBE6F] font-semibold">Carla Wilson in Residence</strong> program, she brings together emotional intelligence, human performance, personal leadership, guided meditation, intimate group conversations, and individualized coaching so guests move beyond survival and make intentional decisions about their next chapter.
          </p>

          {/* Compact Speaker Sheet Preview Bar */}
          <button
            type="button"
            data-agent="residency-open-flyer"
            onClick={() => setModalImage("flyer")}
            className="w-full crystal-card rounded-2xl p-3 flex items-center gap-4 text-left transition-colors hover:border-[#C9A44C]/55 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
          >
            <img
              src="/images/carla-in-residence-flyer.webp"
              alt="Carla Wilson, MSW International Speaking & Guest Enrichment Executive One-Sheet"
              className="h-16 w-14 shrink-0 rounded-lg object-cover object-top border border-[#C9A44C]/35"
            />
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9A44C]">
                Program Overview One-Sheet
              </p>
              <p className="text-sm font-semibold text-[#F5F2EB] truncate">
                View Full Residency &amp; Speaking Flyer
              </p>
              <p className="text-[11px] text-[#A6A39B]">
                Domestic, international, cruises, retreats &amp; residencies
              </p>
            </div>
            <FileText size={20} className="shrink-0 text-[#DFBE6F]" />
          </button>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/contact"
              data-agent="residency-inquire-cta"
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A44C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#08080A] transition-all hover:bg-[#DFBE6F] active:scale-[0.98]"
            >
              <span>Inquire About Residencies</span>
              <ArrowUpRight size={15} weight="bold" />
            </Link>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Deck Image or Executive Flyer */}
      {modalImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            modalImage === "flyer"
              ? "Carla Wilson International Speaking & Guest Enrichment Flyer"
              : "Carla Wilson in Residence Luxury Cruise Deck Portrait"
          }
          onClick={() => setModalImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] max-w-3xl overflow-auto rounded-3xl border border-[#C9A44C]/40 bg-[#17171D] p-4 sm:p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#F5F2EB]">
                {modalImage === "flyer"
                  ? "Carla Wilson, MSW: International Speaking & Guest Enrichment Overview"
                  : "Carla Wilson in Residence: Take the Next Step Toward the Life You Want"}
              </p>
              <button
                type="button"
                onClick={() => setModalImage(null)}
                aria-label="Close enlarged preview"
                className="rounded-full border border-[#F5F2EB]/15 bg-[#101014] p-2 text-[#F5F2EB] hover:border-[#C9A44C]"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={
                modalImage === "flyer"
                  ? "/images/carla-in-residence-flyer.webp"
                  : "/images/carla-in-residence-cruise.webp"
              }
              alt={
                modalImage === "flyer"
                  ? "Carla Wilson, MSW International Speaking and Guest Enrichment promotional flyer"
                  : "Carla Wilson in Residence on a luxury ocean deck beside the crystal Queen chess piece"
              }
              className="mx-auto max-h-[78dvh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
