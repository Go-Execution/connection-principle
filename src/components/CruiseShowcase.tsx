import React from "react";
import Link from "next/link";
import {
  Compass,
  Check,
  AirplaneTilt,
  ArrowUpRight,
  PlayCircle,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { CRUISE_PROGRAMS } from "@/data/siteContent";

export function CruiseShowcase() {
  return (
    <div>
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C9A44C]">
            <Compass size={16} />
            <span>Turnkey Guest Enrichment for World Voyages & Ocean Crossings</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F5F2EB]">
            Curated for Luxury Cruise Ships & Discerning Voyagers.
          </h2>
          <p className="max-w-[58ch] text-base sm:text-lg text-[#A6A39B] leading-relaxed">
            Stage-ready with wireless headset microphone and zero-WiFi guest workshops designed to anchor ocean crossings, wellness decks, and main-theater sea days.
          </p>

          {/* Compact Cruise Visual Pairing (Stage Mic + Sunset Voyage) */}
          <div className="grid grid-cols-2 gap-4 max-w-md pt-1">
            <div className="crystal-card overflow-hidden rounded-2xl p-1.5">
              <img
                src="/images/carla-stage-mic-throne.webp"
                alt="Carla Wilson seated with wireless stage headset microphone beside the crystal Queen piece"
                className="aspect-[3/4] w-full rounded-xl object-cover object-top"
              />
            </div>
            <div className="crystal-card overflow-hidden rounded-2xl p-1.5">
              <img
                src="/images/paris-balcony-sunset-toast.webp"
                alt="Luxury sunset toast overlooking the Paris skyline"
                className="aspect-[3/4] w-full rounded-xl object-cover object-center"
              />
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/contact"
              data-agent="cruise-syllabus-cta"
              className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/50 bg-[#17171D] px-6 py-3.5 text-sm font-semibold text-[#F5F2EB] transition-all hover:bg-[#C9A44C] hover:text-[#08080A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
            >
              <span>Request Cruise Enrichment Syllabus</span>
              <ArrowUpRight size={16} weight="bold" />
            </Link>
          </div>
        </div>

        {/* Right Column: Luxury Yacht Deck Address Video Player */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[360px] crystal-card-gold rounded-3xl p-3 space-y-3">
            <div className="flex items-center justify-between px-2 pt-1">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A44C]">
                <PlayCircle size={15} weight="fill" />
                <span>At Sea Address</span>
              </span>
              <span className="font-mono text-[10px] text-[#A6A39B]">00:32</span>
            </div>

            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#08080A] border border-[#C9A44C]/30">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/yacht-deck-poster.webp"
                data-agent="cruise-yacht-video"
                className="h-full w-full object-contain bg-[#08080A]"
              >
                <source src="/videos/carla-yacht-deck-speech.mp4" type="video/mp4" />
                Your browser does not support embedded video playback.
              </video>
            </div>

            <div className="px-2 pb-1">
              <p className="font-display text-lg font-semibold text-[#F5F2EB]">
                Standing Tall at Sea: Luxury Vessel Keynote Preview
              </p>
              <p className="mt-0.5 text-xs text-[#A6A39B]">
                &ldquo;Stand tall, be bold, and let the real you shine bright.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 4-Card Sea-Day Program Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CRUISE_PROGRAMS.map((prog, idx) => (
          <Reveal
            key={prog.code}
            delay={idx * 0.06}
            className="crystal-card rounded-3xl p-8 flex flex-col justify-between transition-colors hover:border-[#C9A44C]/40"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A44C]">
                  {prog.code}
                </span>
                <span className="rounded-full border border-[#F5F2EB]/10 bg-[#08080A]/70 px-3 py-1 text-xs text-[#A6A39B]">
                  {prog.format}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#F5F2EB] leading-snug">
                {prog.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#A6A39B] leading-relaxed">
                {prog.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F5F2EB]/[0.07] flex items-center gap-2 text-xs text-[#DFBE6F]">
              <Check size={14} weight="bold" />
              <span>Adaptable for Theater Stages, Observation Lounges & Wellness Decks</span>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Cruise Director Logistics Bar */}
      <Reveal
        delay={0.15}
        className="mt-8 crystal-card-gold rounded-2xl p-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="flex items-start sm:items-center gap-4">
          <div className="rounded-xl bg-[#C9A44C]/20 p-3 text-[#C9A44C]">
            <AirplaneTilt size={22} />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#F5F2EB]">
              Ready-to-Sail Enrichment Logistics for Cruise Directors
            </p>
            <p className="mt-0.5 text-xs sm:text-sm text-[#A6A39B]">
              Multi-topic 3 to 10 sea-day repertoire • Unplugged guest reflection sessions • Single wireless lavalier or handheld mic setup • International travel ready.
            </p>
          </div>
        </div>
        <span className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-[#C9A44C]">
          2026 / 2027 Sailings Open
        </span>
      </Reveal>
    </div>
  );
}
