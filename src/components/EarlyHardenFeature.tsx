"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  TrendUp,
  Quotes,
  ArrowUpRight,
  MagnifyingGlassPlus,
  PlayCircle,
  X,
} from "@phosphor-icons/react";

export function EarlyHardenFeature() {
  const [showVideo, setShowVideo] = useState(false);
  const [enlargePoster, setEnlargePoster] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      {/* Left Column: Official 1.2K+ Hits Hardenian Feature Poster OR Playable Brand Reel */}
      <div className="lg:col-span-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex gap-2">
            <button
              type="button"
              data-agent="early-feature-tab-poster"
              onClick={() => setShowVideo(false)}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] transition-all active:scale-[0.98] ${
                !showVideo
                  ? "bg-[#C9A44C] text-[#08080A] font-semibold"
                  : "border border-[#F5F2EB]/14 bg-[#101014] text-[#A6A39B] hover:border-[#C9A44C]/45"
              }`}
            >
              Featured Story
            </button>
            <button
              type="button"
              data-agent="early-feature-tab-video"
              onClick={() => setShowVideo(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-[0.14em] transition-all active:scale-[0.98] ${
                showVideo
                  ? "bg-[#C9A44C] text-[#08080A] font-semibold"
                  : "border border-[#F5F2EB]/14 bg-[#101014] text-[#A6A39B] hover:border-[#C9A44C]/45"
              }`}
            >
              <PlayCircle size={14} weight="fill" />
              <span>Brand Reel</span>
            </button>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFBE6F]">
            1.2K Hits / 72 Hrs
          </span>
        </div>

        <div className="crystal-card-gold overflow-hidden rounded-3xl p-2.5">
          {!showVideo ? (
            <button
              type="button"
              data-agent="early-feature-enlarge-poster"
              onClick={() => setEnlargePoster(true)}
              className="group block w-full overflow-hidden rounded-2xl bg-[#08080A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src="/images/hardenian-academy-feature.webp"
                  alt="Why Did Greg Harden's Academy Invest in Carla Wilson? Featuring Greg Harden with Carla Wilson, Committee Quote, A Legacy of Excellence featuring Greg Harden, Tom Brady, Michael Phelps, Desmond Howard, Warde Manuel, QR code, and Carla Bragg Wilson contact details"
                  className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.015]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-2 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFBE6F]">
                <span>Hardenian Legacy Feature</span>
                <span className="inline-flex items-center gap-1.5 text-[#C9A44C] group-hover:text-[#DFBE6F]">
                  <MagnifyingGlassPlus size={14} />
                  <span>Zoom Feature</span>
                </span>
              </div>
            </button>
          ) : (
            <div className="relative aspect-[9/16] max-h-[620px] w-full overflow-hidden rounded-2xl bg-[#08080A]">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/carla-self-mastery-cover.webp"
                data-agent="early-feature-brand-video"
                className="h-full w-full object-contain bg-[#08080A]"
              >
                <source src="/videos/carla-brand-showcase-reel.mp4" type="video/mp4" />
                Your browser does not support embedded video playback.
              </video>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Viral Proof & Narrative */}
      <div className="lg:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/45 bg-[#101014] px-4 py-1.5 text-xs font-mono text-[#DFBE6F]">
          <TrendUp size={16} weight="bold" className="text-[#C9A44C]" />
          <span>1.2K+ Hits on Facebook in 72 Hours • Hardenian Gems Academy Feature</span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[#F5F2EB]">
          Why Did Greg Harden&apos;s Academy Invest in Carla Wilson?
          <span className="block italic font-medium text-[#DFBE6F] leading-[1.12] pb-1">
            Because the Work Was Already Happening.
          </span>
        </h2>

        <p className="text-base sm:text-lg text-[#A6A39B] leading-relaxed max-w-[60ch]">
          Before any stage title or media campaign, Carla Wilson spent twenty-five years inside corrections and three decades in clinical social work guiding people from survival into self-mastery. When she graduated with Distinction in the inaugural Hardenian Gems Academy cohort and stepped into the personal business role of the late Greg Harden at GSHA Quality Services, communities responded immediately, driving over 1,200 hits in the first 72 hours.
        </p>

        <blockquote className="crystal-card rounded-2xl p-6 space-y-2.5">
          <Quotes size={20} weight="fill" className="text-[#C9A44C]" />
          <p className="font-display text-xl italic leading-[1.28] pb-1 text-[#F5F2EB]">
            &ldquo;Rather than creating a platform, this certification is expected to amplify and expand the impact you are already making in the lives of others.&rdquo;
          </p>
          <footer className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9A44C]">
            Hardenian Gems Academy Admissions Review Committee
          </footer>
        </blockquote>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div className="crystal-card rounded-2xl p-4 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9A44C]">
              I Facilitate Transformation
            </p>
            <p className="text-sm font-semibold text-[#F5F2EB]">
              See People Beyond Pain • Speak Truth Beyond Fear
            </p>
          </div>
          <div className="crystal-card rounded-2xl p-4 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C9A44C]">
              Core Audience
            </p>
            <p className="text-sm font-semibold text-[#F5F2EB]">
              Whoever Is Ready for Real Conversation &amp; Growth
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/about"
            data-agent="early-feature-about-cta"
            className="inline-flex items-center gap-2 rounded-full bg-[#C9A44C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#08080A] transition-all hover:bg-[#DFBE6F] active:scale-[0.98]"
          >
            <span>Explore Full Hardenian Legacy</span>
            <ArrowUpRight size={15} weight="bold" />
          </Link>
          <a
            href="#legacy"
            className="inline-flex items-center gap-2 rounded-full border border-[#F5F2EB]/16 bg-[#101014] px-6 py-3.5 text-xs font-semibold text-[#F5F2EB] hover:border-[#C9A44C]/50 transition-all"
          >
            <span>Watch 60 Minutes Documentary</span>
          </a>
        </div>
      </div>

      {/* Poster Zoom Modal */}
      {enlargePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Hardenian Gems Academy Feature"
          onClick={() => setEnlargePoster(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] max-w-2xl overflow-auto rounded-3xl border border-[#C9A44C]/40 bg-[#17171D] p-4 sm:p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#F5F2EB]">
                Why Did Greg Harden&apos;s Academy Invest in Carla Wilson? (1.2K+ Facebook Hits in 72 Hours)
              </p>
              <button
                type="button"
                onClick={() => setEnlargePoster(false)}
                aria-label="Close enlarged feature"
                className="rounded-full border border-[#F5F2EB]/15 bg-[#101014] p-2 text-[#F5F2EB] hover:border-[#C9A44C]"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src="/images/hardenian-academy-feature.webp"
              alt="Why Did Greg Harden's Academy Invest in Carla Wilson? Featuring Legacy of Excellence, QR code, and Carla Bragg Wilson contact details"
              className="mx-auto max-h-[76dvh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
