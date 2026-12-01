import React from "react";
import Link from "next/link";
import {
  Wine,
  Sparkle,
  PlayCircle,
  ArrowUpRight,
  Quotes,
} from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";

const DESTINATION_EXPERIENCES = [
  {
    tag: "WINERIES & VINEYARDS",
    title: "Vineyard Gatherings & Storytelling",
    caption:
      "Inspirational talks and intimate conversations set amid scenic estates and golden-hour terraces.",
    src: "/images/carla-tuscany-winery-speaking.webp",
    alt: "Coach Carla speaking with a microphone at a Tuscan winery overlooking golden hills beside a barrel sign reading Good Wine, Good Food, Beautiful Life, Your Move",
  },
  {
    tag: "WELLNESS RETREATS",
    title: "Sunrise Meditations & Sacred Circles",
    caption:
      "Transformational luxury wellness through emotional intelligence, guided stillness, and reflection.",
    src: "/images/carla-vineyard-wellness-circle.webp",
    alt: "Coach Carla leading an outdoor sunset vineyard meditation circle surrounded by candles, red roses, and Transformational Luxury Wellness Through Emotional Intelligence signage",
  },
  {
    tag: "INTERNATIONAL RESORTS",
    title: "Fireside & Salon Conversations",
    caption:
      "Warm, meaningful evening gatherings that deepen relationships and complement extraordinary destinations.",
    src: "/images/carla-paris-salon-toast.webp",
    alt: "Coach Carla toasting red wine with guests in a Parisian luxury salon overlooking the Eiffel Tower at sunset",
  },
];

export function GuestExperiencesShowcase() {
  return (
    <div className="space-y-14">
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Exact Guest Experiences Narrative */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/40 bg-[#101014] px-4 py-1.5 text-xs font-mono uppercase tracking-[0.16em] text-[#DFBE6F]">
            <Wine size={15} weight="fill" className="text-[#C9A44C]" />
            <span>International Guest Experiences • Nourishment for the Soul</span>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[#F5F2EB]">
              Guest Experiences:
              <span className="block italic font-medium text-[#DFBE6F] leading-[1.12] pb-1">
                Resorts, Wineries &amp; Retreats.
              </span>
            </h2>
          </div>

          <p className="text-base sm:text-lg text-[#F5F2EB]/90 leading-relaxed max-w-[60ch]">
            Elevating luxury hospitality through transformational guest experiences that nourish the mind, restore the spirit, and inspire personal growth.
          </p>

          <p className="text-sm sm:text-base text-[#A6A39B] leading-relaxed max-w-[60ch]">
            Coach Carla brings together emotional intelligence, guided meditation, inspirational storytelling, and intimate conversations to create meaningful experiences in extraordinary settings.
          </p>

          <p className="text-sm sm:text-base text-[#A6A39B] leading-relaxed max-w-[60ch]">
            From sunrise meditations to fireside conversations and vineyard gatherings, each experience is thoughtfully designed to complement the destination while encouraging guests to reconnect with themselves, deepen their relationships, and embrace life&apos;s possibilities.
          </p>

          <blockquote className="crystal-card-gold rounded-2xl p-6 space-y-2">
            <Quotes size={20} weight="fill" className="text-[#C9A44C]" />
            <p className="font-display text-xl sm:text-2xl italic leading-[1.28] pb-1 text-[#F5F2EB]">
              &ldquo;More than a destination. An experience that stays with you long after you return home.&rdquo;
            </p>
            <footer className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9A44C]">
              <Sparkle size={12} weight="fill" />
              <span>Nourishment for the Soul • International Hospitality</span>
            </footer>
          </blockquote>

          <div className="pt-1">
            <Link
              href="/contact"
              data-agent="guest-experiences-cta"
              className="inline-flex items-center gap-2 rounded-full bg-[#C9A44C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#08080A] transition-all hover:bg-[#DFBE6F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
            >
              <span>Curate a Resort, Winery or Retreat Experience</span>
              <ArrowUpRight size={15} weight="bold" />
            </Link>
          </div>
        </div>

        {/* Right Column: Nourishment for the Soul Video Feature */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <div className="w-full max-w-[360px] crystal-card-gold rounded-3xl p-3 space-y-3">
            <div className="flex items-center justify-between px-2 pt-1">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A44C]">
                <PlayCircle size={15} weight="fill" />
                <span>Nourishment for the Soul</span>
              </span>
              <span className="font-mono text-[10px] text-[#A6A39B]">00:22</span>
            </div>

            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#08080A] border border-[#C9A44C]/30">
              <video
                controls
                playsInline
                preload="metadata"
                poster="/images/nourishment-soul-poster.webp"
                data-agent="guest-experiences-soul-video"
                className="h-full w-full object-contain bg-[#08080A]"
              >
                <source src="/videos/carla-nourishment-soul-reel.mp4" type="video/mp4" />
                Your browser does not support embedded video playback.
              </video>
            </div>

            <div className="px-2 pb-1">
              <p className="font-display text-lg font-semibold text-[#F5F2EB]">
                Emotional Intelligence: Discover Your Diamonds Within
              </p>
              <p className="mt-0.5 text-xs text-[#A6A39B]">
                Restorative stillness and soulful reflection crafted for international retreats and coastal sanctuaries.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 3-Card Destination Experience Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DESTINATION_EXPERIENCES.map((item, idx) => (
          <Reveal
            key={item.title}
            delay={idx * 0.06}
            className="crystal-card overflow-hidden rounded-3xl p-2.5 flex flex-col justify-between transition-colors hover:border-[#C9A44C]/45"
          >
            <div>
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#08080A]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-4 space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A44C]">
                  {item.tag}
                </span>
                <h3 className="font-display text-2xl font-semibold text-[#F5F2EB] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A6A39B] leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
