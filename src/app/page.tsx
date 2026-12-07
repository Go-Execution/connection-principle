import React from "react";
import {
  ArrowUpRight,
  Play,
  Quotes,
  SealCheck,
  ShieldStar,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CrystalDiamondRule } from "@/components/CrystalQueenMark";
import { EarlyHardenFeature } from "@/components/EarlyHardenFeature";
import { MeditationShowcase } from "@/components/MeditationShowcase";
import { CruiseShowcase } from "@/components/CruiseShowcase";
import { GuestExperiencesShowcase } from "@/components/GuestExperiencesShowcase";
import { LegacyMediaPlayer } from "@/components/LegacyMediaPlayer";
import { TourShowcase } from "@/components/TourShowcase";
import { StorySampler } from "@/components/StorySampler";
import { BookingConcierge } from "@/components/BookingConcierge";
import { FarewellBand } from "@/components/FarewellBand";
import { SocialLinks } from "@/components/SocialLinks";
import { Reveal } from "@/components/Reveal";
import {
  CREDENTIAL_METRICS,
  LEGACY_CHAMPIONS,
  SELF_MASTERY_PILLARS,
  YOUR_MOVE_PLATFORM,
} from "@/data/siteContent";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="top" className="relative">
        {/* =========================================================
            SECTION 1: ASYMMETRIC ATELIER HERO
           ========================================================= */}
        <section
          aria-label="Introduction"
          className="relative min-h-[100dvh] pt-24 pb-16 lg:pb-24 flex items-center"
        >
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Independent Identity & YOUR MOVE Spring 2027 */}
              <div className="lg:col-span-7 space-y-8">
                {/* 1. Eyebrow (#1 of 3 max on entire page) */}
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#C9A44C]">
                  Connection Principle • Carla Wilson, MSW • Spring 2027 YOUR MOVE
                </p>

                {/* 2. Headline */}
                <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-semibold tracking-tight leading-[1.04] text-[#F5F2EB]">
                  Still the Mind.
                  <span className="block italic font-medium text-[#DFBE6F] leading-[1.12] pb-1">
                    Command Your Move.
                  </span>
                </h1>

                {/* 3. Subtext */}
                <p className="max-w-[54ch] text-lg sm:text-xl text-[#A6A39B] leading-relaxed">
                  Guided meditation, luxury cruise enrichment, and emotional intelligence keynotes shaped by thirty years of independent clinical mastery and frontline service.
                </p>

                {/* 4. CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#booking"
                    data-agent="hero-primary-cta"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#C9A44C] px-7 py-4 text-sm font-semibold text-[#08080A] shadow-[0_14px_36px_-8px_rgba(201,164,76,0.5)] transition-all duration-200 hover:bg-[#DFBE6F] hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A]"
                  >
                    <span>Book Cruise &amp; Stage Dates</span>
                    <ArrowUpRight size={17} weight="bold" />
                  </a>

                  <a
                    href="#cruise"
                    data-agent="hero-secondary-cta"
                    className="inline-flex items-center gap-2.5 rounded-full border border-[#F5F2EB]/16 bg-[#101014] px-6 py-4 text-sm font-semibold text-[#F5F2EB] transition-all duration-200 hover:border-[#C9A44C]/55 hover:bg-[#17171D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A]"
                  >
                    <Play size={15} weight="fill" className="text-[#C9A44C]" />
                    <span>Explore 6 YOUR MOVE Topics</span>
                  </a>
                </div>

                {/* Social Handles */}
                <div className="pt-1">
                  <SocialLinks variant="hero" />
                </div>
              </div>

              {/* Right Column: Keynote Portrait */}
              <div className="lg:col-span-5">
                <div className="relative mx-auto max-w-[430px] lg:ml-auto lg:mr-0">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-[32px] bg-gradient-to-b from-[#C9A44C]/25 via-transparent to-[#C9A44C]/10 blur-xl"
                  />
                  <div className="relative crystal-card-gold overflow-hidden rounded-[28px] p-2">
                    <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[22px] bg-[#08080A]">
                      <img
                        src="/images/carla-heal-thoughts-keynote.webp"
                        alt="Carla Wilson, MSW keynote portrait: Heal Your Thoughts. Change Your Life. Turn life experience into self-awareness, purpose and action. It's Your Move."
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 2: ARCHITECTURAL CREDENTIAL LEDGER
           ========================================================= */}
        <section
          id="credentials"
          aria-label="Credentials and institutional standing"
          className="border-y border-[#F5F2EB]/[0.08] bg-[#101014]/75 py-14"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {CREDENTIAL_METRICS.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.06} className="space-y-2">
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-[#DFBE6F]">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-[#F5F2EB]">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#A6A39B] leading-relaxed">
                    {item.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 3: ABOUT CARLA WILSON, MSW & INDEPENDENT IDENTITY
            (Positioned BEFORE the Greg Harden connection)
           ========================================================= */}
        <section id="about" className="border-b border-[#F5F2EB]/[0.08] py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Coach Carla Studio + Washtenaw County Sheriff Service */}
              <Reveal className="lg:col-span-5 space-y-5">
                <div className="crystal-card-gold overflow-hidden rounded-3xl p-2">
                  <img
                    src="/images/carla-studio-headshot-gold.webp"
                    alt="Executive studio portrait of Carla Wilson, MSW wearing a tailored black blazer with gold buttons and a metallic gold wrap blouse"
                    className="h-auto w-full block rounded-[22px]"
                  />
                </div>

                {/* Washtenaw County Sheriff Official Banner & Patch */}
                <div className="crystal-card overflow-hidden rounded-2xl p-3 space-y-3">
                  <img
                    src="/images/washtenaw-sheriff-podium-banner.webp"
                    alt="Washtenaw County Sheriff podium, mission statement, Michigan patch, and official star seal"
                    className="w-full rounded-xl object-cover"
                  />
                  <div className="flex items-center gap-4 px-2 pb-1">
                    <img
                      src="/images/washtenaw-sheriff-patch.webp"
                      alt="Official Washtenaw County Sheriff Michigan embroidered patch"
                      className="h-16 w-14 shrink-0 rounded-lg object-contain bg-[#08080A] p-1 border border-[#C9A44C]/35"
                    />
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE6F]">
                        <ShieldStar size={15} weight="fill" className="text-[#C9A44C]" />
                        <span>Washtenaw County Sheriff Corporal (Ret.)</span>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] text-[#F5F2EB]">
                        10-21-1991 thru 10-01-2016 • 25 Years Sworn Service
                      </p>
                      <p className="mt-1 text-xs text-[#A6A39B] leading-relaxed">
                        A quarter-century on the front lines of corrections, accountability, re-entry, and guided stillness long before stepping onto national stages.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Retirement Shadowbox Card */}
                <div className="crystal-card rounded-2xl p-5 flex items-center gap-4">
                  <img
                    src="/images/carla-sheriff-shadowbox.webp"
                    alt="Carla Wilson, MSW holding her Washtenaw County Sheriff Corporal retirement shadowbox"
                    className="h-20 w-20 shrink-0 rounded-xl object-cover border border-[#C9A44C]/40"
                  />
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE6F]">
                      <SealCheck size={16} weight="fill" className="text-[#C9A44C]" />
                      <span>Master of Social Work (MSW) &amp; Author</span>
                    </div>
                    <p className="mt-1 text-xs text-[#A6A39B] leading-relaxed">
                      Published as Carla Wilson, MSW and Carla Bragg Wilson, preserving her Corporal badges and first book{" "}
                      <em className="text-[#F5F2EB]">What If I&apos;m Right?</em>
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Right Column: Independent Story, 5 Pillars & Spring 2027 Vision */}
              <Reveal delay={0.1} className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C9A44C]">
                    Independent Identity • 30+ Years Before Any Spotlight
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F5F2EB]">
                    Thirty Years Guiding People Beyond Survival Into Self-Mastery.
                  </h2>
                  <p className="text-base sm:text-lg text-[#A6A39B] leading-relaxed max-w-[62ch]">
                    Carla Wilson, MSW (also published as Carla Bragg Wilson) brings clinical depth forged inside real-world pressure. Across twenty-five years as a Corporal with the Washtenaw County Sheriff&apos;s Office and over thirty years in social work, re-entry, and personal transformation, she pioneered guided meditation and emotional intelligence where people needed calm and truth most.
                  </p>
                  <p className="text-base text-[#A6A39B] leading-relaxed max-w-[62ch]">
                    Her work reflects the totality of her own lived experience, clinical expertise, and vision: uniting her website, forthcoming book, professional photography, speaking platform, media appearances, and New York Times Square showcase into one cohesive movement.
                  </p>
                  <p className="font-display text-2xl italic leading-[1.2] pb-1 text-[#DFBE6F]">
                    &ldquo;Know Better. Do Better. Live Better. The single person we truly control is ourselves.&rdquo;
                  </p>
                </div>

                <CrystalDiamondRule />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SELF_MASTERY_PILLARS.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="crystal-card rounded-2xl p-5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xl font-semibold text-[#F5F2EB]">
                          {pillar.name}
                        </span>
                        <span className="font-mono text-xs text-[#C9A44C]">
                          {pillar.index}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#A6A39B] leading-relaxed">
                        {pillar.line}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Coach Carla Studio Companion Card */}
                <div className="crystal-card overflow-hidden rounded-2xl p-3">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <img
                      src="/images/carla-coach-studio-desk.webp"
                      alt="Carla Wilson seated in her Your Move with Coach Carla studio surrounded by her books, journal, and crystal Queen chess piece"
                      className="sm:col-span-5 h-52 w-full rounded-xl object-cover object-top"
                    />
                    <div className="sm:col-span-7 pr-3 space-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A44C]">
                        Your Move with Coach Carla
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#F5F2EB]">
                        Emotional Intelligence Is My Superpower.
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A6A39B] leading-relaxed">
                        Uniting three decades of clinical social work, published books, and the Daily Move Journal to help people choose intention over reaction.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Spring 2027 Cohesive Campaign Spotlight ("The Right Doors") */}
            <Reveal className="crystal-card-gold overflow-hidden rounded-3xl p-4 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6">
                  <img
                    src="/images/carla-right-doors-queen.webp"
                    alt="Carla Wilson walking through grand black and gold doors beside the illuminated crystal Queen chess piece: The right doors won't open for you until you're the version of yourself that's supposed to walk through them."
                    className="w-full rounded-2xl object-cover border border-[#C9A44C]/30"
                  />
                </div>
                <div className="lg:col-span-6 space-y-4 px-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/40 bg-[#08080A]/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#DFBE6F]">
                    <Sparkle size={14} weight="fill" className="text-[#C9A44C]" />
                    <span>Official Introduction • Spring 2027</span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB] leading-tight">
                    Excellence, Alignment &amp; Strategic Timing Over Speed.
                  </h3>
                  <p className="text-sm sm:text-base text-[#A6A39B] leading-relaxed">
                    {YOUR_MOVE_PLATFORM.timingStatement}
                  </p>
                  <p className="text-sm text-[#F5F2EB]/85 leading-relaxed">
                    {YOUR_MOVE_PLATFORM.campaignVision}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* =========================================================
            SECTION 4: YOUR MOVE SPEAKING PLATFORM & LUXURY CRUISE ENRICHMENT
            (6 Signature Topics: 3 Cruise/Hospitality + 3 Corporate)
           ========================================================= */}
        <section
          id="cruise"
          className="border-b border-[#F5F2EB]/[0.08] bg-[#101014]/60 py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <CruiseShowcase />
          </div>
        </section>

        {/* =========================================================
            SECTION 4.5: INTERNATIONAL GUEST EXPERIENCES (RESORTS, WINERIES & RETREATS)
           ========================================================= */}
        <section
          id="guest-experiences"
          className="border-b border-[#F5F2EB]/[0.08] py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <GuestExperiencesShowcase />
          </div>
        </section>

        {/* =========================================================
            SECTION 5: GUIDED MEDITATION & GROUP FACILITATION SANCTUARY
           ========================================================= */}
        <section id="meditation" className="border-b border-[#F5F2EB]/[0.08] bg-[#101014]/45 py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <MeditationShowcase />
          </div>
        </section>

        {/* =========================================================
            SECTION 6: THE HARDENIAN CHAPTER & PROFESSIONAL EVOLUTION
            (Positioned AFTER Carla's independent identity & YOUR MOVE)
           ========================================================= */}
        <section id="legacy" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-20">
            <Reveal>
              <EarlyHardenFeature />
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pt-8 border-t border-[#F5F2EB]/[0.08]">
              {/* Left Narrative & Professional Evolution */}
              <Reveal className="lg:col-span-5 space-y-6">
                {/* Eyebrow #2 of 3 max on entire page */}
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C9A44C]">
                  Professional Evolution • Hardenian Gems Academy &amp; GSHA
                </p>

                <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F5F2EB]">
                  An Honored Chapter in an Independent Journey.
                </h2>

                <p className="text-base text-[#A6A39B] leading-relaxed">
                  The Greg Harden connection is an important part of Carla&apos;s professional evolution alongside three decades of her own clinical and public-service leadership. Graduating{" "}
                  <strong className="text-[#F5F2EB] font-semibold">
                    with Distinction
                  </strong>{" "}
                  in the Inaugural Cohort of the Hardenian Gems Academy and stepping into the late Greg Harden&apos;s personal business role at{" "}
                  <strong className="text-[#F5F2EB] font-semibold">
                    GSHA Quality Services
                  </strong>{" "}
                  expanded the work she was already leading.
                </p>

                <p className="text-base text-[#A6A39B] leading-relaxed">
                  Through this mentorship, Carla studied the high-performance coaching philosophy developed in elite athletic environments and translates those universal principles of truth, accountability, and self-management into everyday leadership and healing.
                </p>

                {/* Authentic Academy Committee Quote */}
                <blockquote className="crystal-card-gold rounded-2xl p-6 space-y-3">
                  <Quotes size={22} weight="fill" className="text-[#C9A44C]" />
                  <p className="font-display text-xl italic leading-[1.28] pb-1 text-[#F5F2EB]">
                    &ldquo;Rather than creating a platform, this certification is expected to amplify and expand the impact you are already making in the lives of others.&rdquo;
                  </p>
                  <footer className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9A44C]">
                    Hardenian Gems Academy Admissions Review Committee
                  </footer>
                </blockquote>

                {/* Historical Context Roster */}
                <div className="pt-2 space-y-2.5">
                  <p className="text-xs font-semibold text-[#F5F2EB]">
                    Historical Context of the Hardenian Coaching Environment:
                  </p>
                  <div className="divide-y divide-[#F5F2EB]/[0.08] rounded-2xl border border-[#F5F2EB]/[0.08] bg-[#101014] px-5">
                    {LEGACY_CHAMPIONS.map((person) => (
                      <div
                        key={person.name}
                        className="py-3 flex items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#F5F2EB]">
                            {person.name}
                          </p>
                          <p className="text-xs text-[#A6A39B]">{person.note}</p>
                        </div>
                        <span className="shrink-0 text-right font-mono text-[11px] text-[#DFBE6F]">
                          {person.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Right Video Documentary Player & Credential Portraits */}
              <Reveal delay={0.12} className="lg:col-span-7">
                <LegacyMediaPlayer />
              </Reveal>
            </div>
          </div>
        </section>

        {/* =========================================================
            SECTION 7: MOVEMENT REELS, CONFERENCES & COMMUNITY IMPACT
           ========================================================= */}
        <section
          id="tour"
          className="border-y border-[#F5F2EB]/[0.08] bg-[#101014]/65 py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Reveal>
              <TourShowcase />
            </Reveal>
          </div>
        </section>

        {/* =========================================================
            SECTION 8: BOOKS, CHAPTER SAMPLES & NYC TIMES SQUARE CAMPAIGN
           ========================================================= */}
        <section
          id="books"
          className="border-b border-[#F5F2EB]/[0.08] bg-[#101014]/40 py-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Reveal className="max-w-3xl space-y-4 mb-14">
              {/* Eyebrow #3 of 3 max on entire page */}
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C9A44C]">
                Published Works • Chapter Samples • Spring 2027 Times Square Campaign
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F5F2EB]">
                Read Chapter Samples &amp; Purchase Carla Wilson&apos;s Books.
              </h2>
              <p className="text-base sm:text-lg text-[#A6A39B] leading-relaxed">
                Explore published titles by Carla Wilson, MSW (Carla Bragg Wilson) on Amazon, read four chapter excerpts right below, and follow her new manuscript as it anchors the Spring 2027 YOUR MOVE launch and New York Times Square showcase.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <StorySampler />
            </Reveal>
          </div>
        </section>

        {/* =========================================================
            SECTION 9: BROADCAST MEDIA DESK & BOOKING CONCIERGE
           ========================================================= */}
        <section id="booking" className="py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-14">
            <Reveal className="max-w-2xl space-y-4">
              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F5F2EB]">
                Broadcast Media, Cruise Enrichment &amp; Group Bookings.
              </h2>
              <p className="text-base sm:text-lg text-[#A6A39B] leading-relaxed">
                Direct booking desk for luxury cruise enrichment directors, corporate conferences, national broadcast producers, and guided meditation retreats.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <BookingConcierge />
            </Reveal>
          </div>
        </section>

        <FarewellBand />
      </main>

      <Footer />
    </>
  );
}
