import type { Metadata } from "next";
import Link from "next/link";
import {
  Quotes,
  SealCheck,
  ShieldStar,
  ArrowUpRight,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { CrystalDiamondRule } from "@/components/CrystalQueenMark";
import { EarlyHardenFeature } from "@/components/EarlyHardenFeature";
import { LegacyMediaPlayer } from "@/components/LegacyMediaPlayer";
import { Reveal } from "@/components/Reveal";
import {
  CREDENTIAL_METRICS,
  LEGACY_CHAMPIONS,
  SELF_MASTERY_PILLARS,
  YOUR_MOVE_PLATFORM,
} from "@/data/siteContent";

export const metadata: Metadata = {
  title: "About Carla Wilson, MSW | Independent Vision, 30+ Years Service & Evolution",
  description:
    "Discover the 30-year independent journey of Carla Wilson, MSW (Carla Bragg Wilson): Retired Washtenaw County Sheriff Corporal, founder of Connection Principle and YOUR MOVE (Spring 2027), and Graduate with Distinction from Hardenian Gems Academy.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="About Carla Wilson, MSW • Independent Vision & Evolution"
          title="Thirty Years of Frontline"
          highlight="Truth, Discipline & Healing."
          description="Before any stage title or media spotlight, Carla Wilson spent twenty-five years with the Washtenaw County Sheriff's Office and over three decades in clinical social work guiding people beyond survival into self-mastery."
        />

        {/* Metrics Ledger */}
        <section className="border-b border-[#F5F2EB]/[0.08] bg-[#101014]/75 py-12">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {CREDENTIAL_METRICS.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.05} className="space-y-1.5">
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

        {/* PART 1: Carla's Independent Biography, 25 Years Washtenaw County Sheriff & Spring 2027 Vision */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <Reveal className="lg:col-span-5 space-y-5">
                <div className="crystal-card-gold overflow-hidden rounded-3xl p-2">
                  <img
                    src="/images/carla-studio-headshot-gold.webp"
                    alt="Executive studio portrait of Carla Wilson, MSW wearing a tailored black blazer with gold buttons and a metallic gold wrap blouse"
                    className="h-auto w-full block rounded-[22px]"
                  />
                </div>

                {/* Washtenaw County Sheriff Official Podium Banner & Patch */}
                <div className="crystal-card overflow-hidden rounded-2xl p-3 space-y-3">
                  <img
                    src="/images/washtenaw-sheriff-podium-banner.webp"
                    alt="Washtenaw County Sheriff podium, mission statement, Michigan patch, and official star seal"
                    className="w-full rounded-xl object-cover"
                  />
                  <div className="flex items-center gap-4 px-2 pb-1">
                    <img
                      src="/images/washtenaw-sheriff-patch.webp"
                      alt="Washtenaw County Sheriff Michigan embroidered patch"
                      className="h-16 w-14 shrink-0 rounded-lg object-contain bg-[#08080A] p-1 border border-[#C9A44C]/35"
                    />
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE6F]">
                        <ShieldStar size={16} weight="fill" className="text-[#C9A44C]" />
                        <span>Washtenaw County Sheriff Corporal (Ret.)</span>
                      </div>
                      <p className="mt-0.5 font-mono text-[11px] text-[#F5F2EB]">
                        10-21-1991 thru 10-01-2016 • 25 Years Sworn Service
                      </p>
                      <p className="mt-1 text-xs text-[#A6A39B] leading-relaxed">
                        Pioneered guided meditation and emotional regulation programs inside corrections and re-entry.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="crystal-card rounded-2xl p-5 flex items-center gap-4">
                  <img
                    src="/images/carla-sheriff-shadowbox.webp"
                    alt="Carla Wilson holding her Washtenaw County Sheriff Corporal retirement shadowbox"
                    className="h-20 w-20 shrink-0 rounded-xl object-cover border border-[#C9A44C]/40"
                  />
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFBE6F]">
                      <SealCheck size={16} weight="fill" className="text-[#C9A44C]" />
                      <span>Retirement Honors &amp; Published Author</span>
                    </div>
                    <p className="mt-1 text-xs text-[#A6A39B] leading-relaxed">
                      Official retirement shadowbox preserving her Corporal stripes, badges, and first book{" "}
                      <em className="text-[#F5F2EB]">What If I&apos;m Right?</em>
                    </p>
                  </div>
                </div>

                <div className="crystal-card rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <img
                    src="/images/carla-coach-studio-desk.webp"
                    alt="Carla Wilson seated in her Your Move with Coach Carla studio"
                    className="sm:col-span-5 h-auto w-full rounded-xl block border border-[#C9A44C]/35"
                  />
                  <div className="sm:col-span-7">
                    <p className="text-xs font-semibold text-[#DFBE6F]">
                      Your Move with Coach Carla Studio
                    </p>
                    <p className="mt-1 text-xs text-[#A6A39B] leading-relaxed">
                      Emotional Intelligence strategy, Daily Move reflection, and thirty years of clinical leadership.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-7 space-y-8">
                <div className="space-y-4">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C9A44C]">
                    Independent Foundation • Before the Hardenian Chapter
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB] leading-tight">
                    Founder of Connection Principle &amp; Creator of YOUR MOVE.
                  </h2>
                  <p className="text-base sm:text-lg text-[#A6A39B] leading-relaxed">
                    Carla Wilson, MSW (also published as Carla Bragg Wilson) brings clinical authority forged inside real-world pressure. Across twenty-five years with the Washtenaw County Sheriff&apos;s Office and over thirty years as a Master of Social Work, she discovered that lasting change never comes from fear or control. It begins when people calm the nervous system, examine their thoughts, and reclaim personal accountability.
                  </p>
                  <p className="text-base text-[#A6A39B] leading-relaxed">
                    Today, Carla stands in an independent identity that reflects the totality of her experience, expertise, and vision. Leading toward the official Spring 2027 introduction of YOUR MOVE, she is uniting her website, forthcoming book, professional photography, six signature speaking topics, media appearances, and Times Square showcase into one aligned body of work.
                  </p>
                  <p className="font-display text-2xl italic leading-[1.2] pb-1 text-[#DFBE6F]">
                    &ldquo;Know Better. Do Better. Live Better. The single person we truly control is ourselves.&rdquo;
                  </p>
                </div>

                <CrystalDiamondRule />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SELF_MASTERY_PILLARS.map((pillar) => (
                    <div key={pillar.index} className="crystal-card rounded-2xl p-5 space-y-1.5">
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

                {/* Spring 2027 Vision Card */}
                <div className="crystal-card-gold overflow-hidden rounded-2xl p-3">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <img
                      src="/images/carla-right-doors-queen.webp"
                      alt="Carla Wilson stepping through black and gold doors beside the illuminated crystal Queen chess piece"
                      className="sm:col-span-5 h-48 w-full rounded-xl object-cover"
                    />
                    <div className="sm:col-span-7 pr-3 space-y-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A44C]">
                        <Sparkle size={12} weight="fill" />
                        <span>Spring 2027 Official Introduction</span>
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-[#F5F2EB]">
                        Excellence, Alignment &amp; Strategic Timing.
                      </h3>
                      <p className="text-xs sm:text-sm text-[#A6A39B] leading-relaxed">
                        {YOUR_MOVE_PLATFORM.timingStatement}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* PART 2: The Greg Harden Connection as a Respected Chapter in Her Professional Evolution */}
        <section className="border-t border-[#F5F2EB]/[0.08] bg-[#101014]/60 py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-20">
            <Reveal>
              <EarlyHardenFeature />
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pt-8 border-t border-[#F5F2EB]/[0.08]">
              <Reveal className="lg:col-span-5 space-y-6">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C9A44C]">
                  Professional Evolution • Hardenian Gems Academy &amp; GSHA
                </p>
                <h2 className="font-display text-4xl font-semibold tracking-tight leading-[1.08] text-[#F5F2EB]">
                  An Important Chapter in a Thirty-Year Mission.
                </h2>
                <p className="text-sm sm:text-base text-[#A6A39B] leading-relaxed">
                  While Carla&apos;s voice and clinical foundation stand firmly on their own, her graduation with Distinction in the inaugural Hardenian Gems Academy cohort and her leadership role at GSHA Quality Services remain a deeply respected milestone in her professional evolution.
                </p>
                <blockquote className="crystal-card-gold rounded-2xl p-6 space-y-3">
                  <Quotes size={22} weight="fill" className="text-[#C9A44C]" />
                  <p className="font-display text-xl italic leading-[1.28] pb-1 text-[#F5F2EB]">
                    &ldquo;Rather than creating a platform, this certification is expected to amplify and expand the impact you are already making in the lives of others.&rdquo;
                  </p>
                  <footer className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9A44C]">
                    Hardenian Gems Academy Admissions Review Committee
                  </footer>
                </blockquote>

                <div className="divide-y divide-[#F5F2EB]/[0.08] rounded-2xl border border-[#F5F2EB]/[0.08] bg-[#101014] px-5">
                  {LEGACY_CHAMPIONS.map((person) => (
                    <div key={person.name} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[#F5F2EB]">{person.name}</p>
                        <p className="text-xs text-[#A6A39B]">{person.note}</p>
                      </div>
                      <span className="shrink-0 text-right font-mono text-[11px] text-[#DFBE6F]">
                        {person.role}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C9A44C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#08080A] hover:bg-[#DFBE6F] transition-all"
                  >
                    <span>Explore 6 YOUR MOVE Topics</span>
                    <ArrowUpRight size={14} weight="bold" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F5F2EB]/16 bg-[#08080A]/80 px-6 py-3 text-xs font-semibold text-[#F5F2EB] hover:border-[#C9A44C]/50 transition-all"
                  >
                    <span>Book Carla for Your Organization</span>
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="lg:col-span-7">
                <LegacyMediaPlayer />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
