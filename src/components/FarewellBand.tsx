import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkle } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";

export function FarewellBand() {
  return (
    <section
      aria-label="Closing invitation"
      className="border-t border-[#F5F2EB]/[0.08] bg-[#101014]/70 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="crystal-card-gold overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/45 bg-[#08080A]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#DFBE6F]">
                <Sparkle size={14} weight="fill" className="text-[#C9A44C]" />
                <span>Your Move With Coach Carla</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-[#F5F2EB]">
                Here&apos;s to Your Next Move,
                <span className="block italic font-medium text-[#DFBE6F] leading-[1.14] pb-1">
                  and Every Dream Ahead.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-[#A6A39B] leading-relaxed max-w-[56ch]">
                Whether welcoming guests aboard a world cruise, stepping onto a national broadcast set, or guiding a room into stillness, the life you prayed for begins the moment you choose clarity on purpose.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/contact"
                  data-agent="farewell-book-cta"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C9A44C] px-7 py-3.5 text-sm font-semibold text-[#08080A] transition-all hover:bg-[#DFBE6F] hover:scale-[1.01] active:scale-[0.98]"
                >
                  <span>Reserve Your Date With Carla</span>
                  <ArrowUpRight size={16} weight="bold" />
                </Link>
                <Link
                  href="/gallery"
                  data-agent="farewell-gallery-cta"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F5F2EB]/16 bg-[#08080A]/80 px-6 py-3.5 text-sm font-semibold text-[#F5F2EB] hover:border-[#C9A44C]/55 transition-all"
                >
                  <span>Explore Complete Photo Gallery</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-[#C9A44C]/40 bg-[#08080A] p-2 shadow-2xl">
                <img
                  src="/images/carla-farewell-next-move.webp"
                  alt="Carla Wilson raising a champagne toast beside her turquoise Your Move book and crystal Queen chess piece: Here's to your next move and every dream ahead"
                  className="aspect-[9/14] w-full rounded-2xl object-cover object-center"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
