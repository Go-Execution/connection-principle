import React from "react";
import Link from "next/link";
import {
  Compass,
  Check,
  AirplaneTilt,
  ArrowUpRight,
  PlayCircle,
  Briefcase,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { ResidencySpotlight } from "@/components/ResidencySpotlight";
import {
  CRUISE_SIGNATURE_TOPICS,
  CORPORATE_SIGNATURE_TOPICS,
  YOUR_MOVE_PLATFORM,
} from "@/data/siteContent";

export function CruiseShowcase() {
  return (
    <div className="space-y-16">
      {/* Intro: YOUR MOVE Platform + Luxury Cruise & Hospitality Lead */}
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C9A44C]">
            <Compass size={16} />
            <span>{YOUR_MOVE_PLATFORM.eyebrow}</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F5F2EB]">
            YOUR MOVE Signature Speaking &amp; Luxury Cruise Enrichment.
          </h2>
          <p className="max-w-[60ch] text-base sm:text-lg text-[#F5F2EB]/90 leading-relaxed">
            {YOUR_MOVE_PLATFORM.positioning}
          </p>
          <p className="max-w-[60ch] text-sm sm:text-base text-[#A6A39B] leading-relaxed">
            Stage-ready with wireless headset microphone and zero-WiFi guest workshops designed to anchor luxury ocean crossings, wellness decks, corporate conferences, and executive retreats.
          </p>

          {/* Visual Pairing: Luxury Ocean Cruise Voyage & Observation Lounge */}
          <div className="grid grid-cols-2 gap-4 max-w-md pt-1">
            <div className="crystal-card overflow-hidden rounded-2xl p-1.5">
              <img
                src="/images/luxury-cruise-voyage.webp"
                alt="Luxury ocean cruise ship gliding across twilight waters with warm champagne-gold deck illumination"
                className="aspect-[3/4] w-full rounded-xl object-cover object-center"
              />
            </div>
            <div className="crystal-card overflow-hidden rounded-2xl p-1.5">
              <img
                src="/images/luxury-cruise-deck-lounge.webp"
                alt="Luxury cruise ship sunset observation lounge and teak terrace overlooking the calm golden-hour ocean"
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
              <span>Request YOUR MOVE Speaking &amp; Cruise Syllabus</span>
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

      {/* CARLA WILSON IN RESIDENCE: International Speaking & Guest Enrichment Spotlight */}
      <Reveal delay={0.08}>
        <ResidencySpotlight />
      </Reveal>

      {/* TRACK 1: Featured Luxury Cruise & Hospitality Trio */}
      <div className="space-y-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#F5F2EB]/[0.08] pb-5">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C9A44C]">
              <Sparkle size={14} weight="fill" />
              <span>Featured for Luxury Cruise &amp; Hospitality</span>
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB]">
              Voyage, Transition &amp; Restorative Guest Programs
            </h3>
          </div>
          <span className="font-mono text-xs text-[#A6A39B]">
            3 Signature Sea-Day &amp; Retreat Programs
          </span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CRUISE_SIGNATURE_TOPICS.map((topic, idx) => (
            <Reveal
              key={topic.title}
              delay={idx * 0.06}
              className="crystal-card-gold rounded-3xl p-7 flex flex-col justify-between transition-colors hover:border-[#C9A44C]/65"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A44C]">
                    {topic.number}
                  </span>
                  <span className="rounded-full border border-[#C9A44C]/30 bg-[#08080A]/75 px-3 py-1 text-[11px] text-[#DFBE6F]">
                    {topic.format}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-2xl font-semibold text-[#F5F2EB] leading-snug">
                  {topic.title}
                </h4>
                <p className="mt-3 text-sm text-[#A6A39B] leading-relaxed">
                  {topic.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F5F2EB]/[0.08] space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9A44C]">
                  Best For
                </p>
                <p className="text-xs text-[#F5F2EB]/90 flex items-start gap-2">
                  <Check size={14} weight="bold" className="mt-0.5 shrink-0 text-[#DFBE6F]" />
                  <span>{topic.bestFor}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* TRACK 2: Corporate Speaking & Professional Development Anchor Trio */}
      <div className="space-y-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#F5F2EB]/[0.08] pb-5">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C9A44C]">
              <Briefcase size={14} weight="fill" />
              <span>Corporate Speaking &amp; Professional Development</span>
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB]">
              Emotional Intelligence, Leadership &amp; Sustainable Resilience
            </h3>
          </div>
          <span className="font-mono text-xs text-[#A6A39B]">
            3 Organizational &amp; Conference Anchors
          </span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CORPORATE_SIGNATURE_TOPICS.map((topic, idx) => (
            <Reveal
              key={topic.title}
              delay={idx * 0.06}
              className="crystal-card rounded-3xl p-7 flex flex-col justify-between transition-colors hover:border-[#C9A44C]/45"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A44C]">
                    {topic.number}
                  </span>
                  <span className="rounded-full border border-[#F5F2EB]/10 bg-[#08080A]/75 px-3 py-1 text-[11px] text-[#A6A39B]">
                    {topic.format}
                  </span>
                </div>
                <h4 className="mt-4 font-display text-2xl font-semibold text-[#F5F2EB] leading-snug">
                  {topic.title}
                </h4>
                <p className="mt-3 text-sm text-[#A6A39B] leading-relaxed">
                  {topic.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F5F2EB]/[0.08] space-y-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9A44C]">
                  Best For
                </p>
                <p className="text-xs text-[#F5F2EB]/90 flex items-start gap-2">
                  <Check size={14} weight="bold" className="mt-0.5 shrink-0 text-[#DFBE6F]" />
                  <span>{topic.bestFor}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Flexibility Note & Cruise Director Logistics Bar */}
      <Reveal
        delay={0.12}
        className="crystal-card-gold rounded-2xl p-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div className="flex items-start sm:items-center gap-4">
          <div className="rounded-xl bg-[#C9A44C]/20 p-3 text-[#C9A44C]">
            <AirplaneTilt size={22} />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#F5F2EB]">
              Custom-Tailored for Cruise Directors, Conferences &amp; Retreats
            </p>
            <p className="text-xs sm:text-sm text-[#A6A39B] leading-relaxed">
              {YOUR_MOVE_PLATFORM.flexibilityNote}
            </p>
          </div>
        </div>
        <span className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-[#C9A44C]">
          Spring 2027 Launch • Open Booking
        </span>
      </Reveal>
    </div>
  );
}
