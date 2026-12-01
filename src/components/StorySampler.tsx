"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  BookOpenText,
  Clock,
  Quotes,
  ArrowUpRight,
  ShoppingBagOpen,
  Sparkle,
  X,
  MagnifyingGlassPlus,
} from "@phosphor-icons/react";
import { SAMPLE_STORIES, PUBLISHED_BOOKS } from "@/data/siteContent";

const TIMES_SQUARE_BILLBOARDS = [
  {
    id: "ts-book-portrait",
    label: "Nasdaq Book & Portrait",
    src: "/images/times-square-book-portrait.webp",
    alt: "Times Square Nasdaq tower displaying Carla Wilson, MSW, her crystal chess board, and Heal Your Thoughts. Change Your Life. book",
  },
  {
    id: "ts-keynote-nasdaq",
    label: "Nasdaq Keynote Visual",
    src: "/images/times-square-keynote-nasdaq.webp",
    alt: "Times Square Nasdaq billboard featuring Carla Wilson speaking with headset microphone: Heal Your Thoughts. Change Your Life. It's Your Move.",
  },
  {
    id: "ts-queen-nasdaq",
    label: "Nasdaq Crystal Queen",
    src: "/images/times-square-queen-nasdaq.webp",
    alt: "Times Square Nasdaq digital tower displaying the golden Queen chess piece and Carla Wilson's side billboard portrait",
  },
  {
    id: "ts-corner-queen",
    label: "Times Square Corner Tower",
    src: "/images/times-square-corner-queen.webp",
    alt: "Times Square corner billboard featuring the golden Queen chess piece: Heal Your Thoughts. Change Your Life. It's Your Move.",
  },
  {
    id: "ts-nyc-state-of-mind",
    label: "NYC State of Mind",
    src: "/images/carla-nyc-state-of-mind.webp",
    alt: "Carla Wilson on a golden Manhattan street with the Empire State Building behind her: New York is more than a destination, it's a state of mind. YOUR MOVE.",
  },
];

export function StorySampler() {
  const [activeStoryId, setActiveStoryId] = useState(SAMPLE_STORIES[0].id);
  const [activeBillboardIdx, setActiveBillboardIdx] = useState(0);
  const [modalBillboard, setModalBillboard] = useState<(typeof TIMES_SQUARE_BILLBOARDS)[number] | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  const currentStory =
    SAMPLE_STORIES.find((s) => s.id === activeStoryId) || SAMPLE_STORIES[0];
  const currentBillboard = TIMES_SQUARE_BILLBOARDS[activeBillboardIdx];

  return (
    <div className="space-y-16">
      {/* 1. Published & Forthcoming Books Grid (How to Purchase + Read Chapter Sample trigger) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {PUBLISHED_BOOKS.map((book) => {
          const isSampleActive = activeStoryId === book.sampleStoryId;
          return (
            <div
              key={book.id}
              className="crystal-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:border-[#C9A44C]/45"
            >
              <div>
                <div className="flex items-start gap-5">
                  <img
                    src={book.coverImage}
                    alt={book.coverAlt}
                    className="h-40 w-28 shrink-0 rounded-xl object-cover border border-[#C9A44C]/35 shadow-lg bg-[#08080A]"
                  />
                  <div className="space-y-2">
                    <span className="inline-block rounded-full border border-[#C9A44C]/35 bg-[#C9A44C]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#DFBE6F]">
                      {book.statusTag}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#F5F2EB] leading-tight">
                      {book.title}
                    </h3>
                    <p className="text-xs font-medium text-[#C9A44C]">
                      {book.subtitle}
                    </p>
                    <p className="font-mono text-[11px] text-[#A6A39B]">
                      {book.creditLine}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm text-[#A6A39B] leading-relaxed">
                  {book.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#F5F2EB]/[0.08] pt-4 text-xs text-[#F5F2EB]/85">
                  {book.highlights.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A44C]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F5F2EB]/[0.08] flex flex-col sm:flex-row gap-2.5">
                <a
                  href={book.purchaseUrl}
                  target={book.isExternalPurchase ? "_blank" : undefined}
                  rel={book.isExternalPurchase ? "noopener noreferrer" : undefined}
                  data-agent={`book-purchase-${book.id}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A44C] px-4 py-2.5 text-xs font-semibold text-[#08080A] transition-all hover:bg-[#DFBE6F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
                >
                  <ShoppingBagOpen size={15} weight="bold" />
                  <span>{book.purchaseCta}</span>
                  <ArrowUpRight size={14} weight="bold" />
                </a>

                <button
                  type="button"
                  data-agent={`book-read-sample-${book.id}`}
                  onClick={() => {
                    setActiveStoryId(book.sampleStoryId);
                    const el = document.getElementById("chapter-reader");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] ${
                    isSampleActive
                      ? "border border-[#C9A44C] bg-[#C9A44C]/15 text-[#DFBE6F]"
                      : "border border-[#F5F2EB]/14 bg-[#08080A]/80 text-[#F5F2EB] hover:border-[#C9A44C]/45"
                  }`}
                >
                  <BookOpenText size={15} />
                  <span>Read Sample</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. NYC Times Square Billboard Showcase Banner (4 Live Visuals) */}
      <div id="times-square" className="crystal-card-gold rounded-3xl p-7 sm:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A44C]/45 bg-[#08080A]/80 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#DFBE6F]">
              <Sparkle size={14} weight="fill" className="text-[#C9A44C]" />
              <span>New York Times Square Spotlight</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB] leading-tight">
              Featured Across New York&apos;s Times Square &amp; Nasdaq Towers
            </h3>
            <p className="text-sm sm:text-base text-[#A6A39B] leading-relaxed">
              &ldquo;Heal Your Thoughts. Change Your Life. It&apos;s Your Move.&rdquo; Preview Carla Wilson&apos;s Times Square billboard campaign visuals right here, with live Times Square motion footage arriving shortly from her book marketing team.
            </p>

            {/* 4 Thumbnail Selectors */}
            <div className="grid grid-cols-4 gap-2.5 pt-1">
              {TIMES_SQUARE_BILLBOARDS.map((bill, idx) => {
                const selected = idx === activeBillboardIdx;
                return (
                  <button
                    key={bill.id}
                    type="button"
                    data-agent={`times-square-thumb-${bill.id}`}
                    onClick={() => setActiveBillboardIdx(idx)}
                    aria-label={`Preview ${bill.label}`}
                    className={`overflow-hidden rounded-xl border p-1 transition-all active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] ${
                      selected
                        ? "border-[#C9A44C] bg-[#C9A44C]/20"
                        : "border-[#F5F2EB]/12 bg-[#08080A]/70 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={bill.src}
                      alt={bill.alt}
                      className="aspect-[4/4.4] w-full rounded-lg object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://a.co/d/0btsX1XG"
                target="_blank"
                rel="noopener noreferrer"
                data-agent="times-square-amazon-cta"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A44C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#08080A] transition-all hover:bg-[#DFBE6F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
              >
                <span>Order What If I&apos;m Right? on Amazon</span>
                <ArrowUpRight size={15} weight="bold" />
              </a>
              <a
                href="/contact"
                data-agent="times-square-press-cta"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5F2EB]/16 bg-[#08080A]/80 px-6 py-3.5 text-xs font-semibold text-[#F5F2EB] transition-all hover:border-[#C9A44C]/50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
              >
                <span>Request Press &amp; Launch Updates</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              data-agent="times-square-enlarge-active"
              onClick={() => setModalBillboard(currentBillboard)}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[#C9A44C]/40 bg-[#08080A] p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
            >
              <img
                src={currentBillboard.src}
                alt={currentBillboard.alt}
                className="aspect-[1189/1323] max-h-[460px] w-full rounded-xl object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#08080A]/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#DFBE6F]">
                <MagnifyingGlassPlus size={14} />
                <span>{currentBillboard.label}</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Interactive 4-Chapter Reader Sampler */}
      <div
        id="chapter-reader"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2"
      >
        {/* Left Selector Column (4 Chapter Samples) */}
        <div
          className="lg:col-span-5 space-y-3"
          role="tablist"
          aria-label="Chapter samples"
        >
          {SAMPLE_STORIES.map((story) => {
            const selected = story.id === activeStoryId;
            return (
              <button
                key={story.id}
                type="button"
                role="tab"
                aria-selected={selected}
                data-agent={`story-tab-${story.id}`}
                onClick={() => setActiveStoryId(story.id)}
                className={`w-full rounded-2xl p-5 text-left transition-all duration-200 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] ${
                  selected
                    ? "crystal-card-gold"
                    : "crystal-card hover:border-[#C9A44C]/35"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9A44C]">
                    {story.number}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A6A39B]">
                    <Clock size={13} />
                    <span>{story.readTime}</span>
                  </span>
                </div>
                <h4 className="mt-2 font-display text-xl font-semibold text-[#F5F2EB]">
                  {story.title}
                </h4>
                <p className="mt-1 text-xs text-[#DFBE6F]">{story.bookTitle}</p>
              </button>
            );
          })}

          {/* Crystal Queen Philosophy Visual Card */}
          <div className="crystal-card overflow-hidden rounded-2xl p-3">
            <div className="grid grid-cols-12 gap-4 items-center">
              <img
                src="/images/crystal-queen-game-changed.webp"
                alt="Crystal Queen chess piece: She Remembered Who She Was and the Game Changed"
                className="col-span-5 aspect-square w-full rounded-xl object-cover border border-[#C9A44C]/30"
              />
              <div className="col-span-7 pr-2 space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A44C]">
                  The Queen Principle
                </span>
                <p className="font-display text-lg font-semibold text-[#F5F2EB] leading-snug">
                  &ldquo;She remembered who she was and the game changed.&rdquo;
                </p>
                <p className="text-xs text-[#A6A39B]">
                  New manuscript in production with Carla&apos;s book publishing team.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Reading Folio */}
        <motion.article
          key={currentStory.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="lg:col-span-7 crystal-card-gold rounded-3xl p-8 sm:p-10 lg:p-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F2EB]/10 pb-6">
            <div className="inline-flex items-center gap-2 text-[#C9A44C]">
              <BookOpenText size={18} />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                {currentStory.number}
              </span>
            </div>
            <span className="font-mono text-xs text-[#A6A39B]">
              {currentStory.setting}
            </span>
          </div>

          <h3 className="mt-6 font-display text-3xl sm:text-4xl font-semibold text-[#F5F2EB] leading-[1.12]">
            {currentStory.title}
          </h3>
          <p className="mt-2 text-sm font-medium text-[#C9A44C]">
            {currentStory.subtitle}
          </p>

          <div className="mt-8 space-y-5 text-base sm:text-lg text-[#F5F2EB]/90 leading-relaxed">
            {currentStory.excerpt.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#C9A44C]"
                    : ""
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#C9A44C]/30 bg-[#08080A]/75 p-6">
            <div className="flex items-center gap-2 text-[#C9A44C]">
              <Quotes size={18} weight="fill" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em]">
                Chapter Reflection Prompt
              </span>
            </div>
            <p className="mt-2 font-display text-xl italic leading-[1.25] pb-1 text-[#F5F2EB]">
              {currentStory.reflectionPrompt}
            </p>
          </div>

          {currentStory.purchaseUrl && (
            <div className="mt-7 pt-6 border-t border-[#F5F2EB]/10 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#A6A39B]">
                Want to read the complete book or order copies for your group?
              </span>
              <a
                href={currentStory.purchaseUrl}
                target={
                  currentStory.purchaseUrl.startsWith("http")
                    ? "_blank"
                    : undefined
                }
                rel={
                  currentStory.purchaseUrl.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                data-agent={`reader-purchase-${currentStory.id}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#C9A44C] px-5 py-2.5 text-xs font-semibold text-[#08080A] transition-all hover:bg-[#DFBE6F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
              >
                <span>{currentStory.purchaseLabel || "How to Purchase"}</span>
                <ArrowUpRight size={14} weight="bold" />
              </a>
            </div>
          )}
        </motion.article>
      </div>

      {/* Times Square Modal */}
      {modalBillboard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalBillboard.label}
          onClick={() => setModalBillboard(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92dvh] max-w-2xl overflow-auto rounded-3xl border border-[#C9A44C]/40 bg-[#17171D] p-4 sm:p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-[#F5F2EB]">
                New York Times Square Billboard: {modalBillboard.label}
              </p>
              <button
                type="button"
                onClick={() => setModalBillboard(null)}
                aria-label="Close Times Square preview"
                className="rounded-full border border-[#F5F2EB]/15 bg-[#101014] p-2 text-[#F5F2EB] hover:border-[#C9A44C]"
              >
                <X size={18} />
              </button>
            </div>
            <img
              src={modalBillboard.src}
              alt={modalBillboard.alt}
              className="mx-auto max-h-[75dvh] w-auto rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
