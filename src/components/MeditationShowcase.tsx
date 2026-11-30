import React from "react";
import { Sparkle, UsersThree } from "@phosphor-icons/react/dist/ssr";
import { MeditationSanctuary } from "@/components/MeditationSanctuary";
import { Reveal } from "@/components/Reveal";

export function MeditationShowcase() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <Reveal className="lg:col-span-6 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/35 bg-[#101014] px-4 py-1.5 text-xs font-medium text-[#DFBE6F]">
          <Sparkle size={14} weight="fill" className="text-[#C9A44C]" />
          <span>Primary Passion: Guided Meditation, Retreats & Group Facilitation</span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F5F2EB]">
          Where Collective Stillness Replaces Burnout.
        </h2>

        <p className="text-base sm:text-lg text-[#A6A39B] leading-relaxed max-w-[58ch]">
          After more than three decades supporting individuals through high-stakes change, Carla Wilson centers her work where transformation runs deepest: live guided meditation, immersive lectures, restorative workshops, and group facilitation.
        </p>

        <div className="space-y-4 pt-1">
          <div className="crystal-card rounded-2xl p-5 flex items-start gap-4">
            <div className="mt-0.5 rounded-xl bg-[#C9A44C]/15 p-2.5 text-[#C9A44C]">
              <Sparkle size={20} />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#F5F2EB]">
                Guided Meditation Sanctuaries
              </h3>
              <p className="mt-1 text-sm text-[#A6A39B] leading-relaxed">
                Accessible, grounded breath and emotional regulation sessions that quiet mental noise for audiences of twenty to two thousand.
              </p>
            </div>
          </div>

          <div className="crystal-card rounded-2xl p-5 flex items-start gap-4">
            <div className="mt-0.5 rounded-xl bg-[#C9A44C]/15 p-2.5 text-[#C9A44C]">
              <UsersThree size={20} />
            </div>
            <div>
              <h3 className="text-base font-semibold text-[#F5F2EB]">
                Workshops, Lectures & Group Facilitation
              </h3>
              <p className="mt-1 text-sm text-[#A6A39B] leading-relaxed">
                Interactive group architecture built around emotional intelligence, personal accountability, and real-life application rather than isolated one-on-one coaching.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Card Meditation & Retreat Visual Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="crystal-card overflow-hidden rounded-2xl p-2">
            <img
              src="/images/carla-guided-meditation-card.webp"
              alt="Carla Wilson, MSW: Guided Meditation Facilitator and Emotional Intelligence Strategist"
              className="aspect-[3/4] w-full rounded-xl object-cover object-top"
            />
          </div>
          <div className="crystal-card overflow-hidden rounded-2xl p-2">
            <img
              src="/images/paris-guided-meditation-dream-bigger.webp"
              alt="Guided Meditation: I teach people how to Dream Bigger featuring Your Move book and crystal Queen on Paris balcony"
              className="aspect-[3/4] w-full rounded-xl object-cover object-center"
            />
          </div>
          <div className="crystal-card overflow-hidden rounded-2xl p-2 flex flex-col justify-between">
            <img
              src="/images/retreat-santorini-meditation.webp"
              alt="Carla Wilson leading an outdoor sunset guided meditation retreat"
              className="aspect-square w-full rounded-xl object-cover"
            />
            <div className="p-2.5 space-y-0.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C9A44C]">
                Retreats
              </span>
              <p className="font-display text-sm font-semibold text-[#F5F2EB] leading-snug">
                Dream Bigger. Move With Intention.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.12} className="lg:col-span-6">
        <MeditationSanctuary />
      </Reveal>
    </div>
  );
}
