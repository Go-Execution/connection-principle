"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  Images,
  MagnifyingGlassPlus,
  X,
  CaretLeft,
  CaretRight,
  ArrowUpRight,
} from "@phosphor-icons/react";
import Link from "next/link";

export type GalleryCategory =
  | "All"
  | "Times Square & Media"
  | "Portraits & Stage"
  | "Legacy & Credentials"
  | "Meditation & Luxury Travel"
  | "Books & Crystal Queen";

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  src: string;
  alt: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Times Square & Media (4)
  {
    id: "times-square-book-portrait",
    title: "Nasdaq Tower Book & Chess Showcase",
    category: "Times Square & Media",
    src: "/images/times-square-book-portrait.webp",
    alt: "Times Square Nasdaq digital tower displaying Carla Wilson, MSW, her crystal chess set, and Heal Your Thoughts. Change Your Life. book",
    caption: "Times Square Nasdaq feature pairing Carla Wilson's portrait, crystal chess pieces, and It's Your Move book edition.",
  },
  {
    id: "times-square-keynote-nasdaq",
    title: "Nasdaq Keynote Speaker Billboard",
    category: "Times Square & Media",
    src: "/images/times-square-keynote-nasdaq.webp",
    alt: "Times Square Nasdaq tower featuring Carla Wilson speaking with headset microphone: Heal Your Thoughts. Change Your Life. It's Your Move.",
    caption: "Nasdaq curved tower display highlighting Carla Wilson as Performance Coach, Speaker, Author, and Guided Meditation Facilitator.",
  },
  {
    id: "times-square-queen-nasdaq",
    title: "Nasdaq Crystal Queen Dual Billboard",
    category: "Times Square & Media",
    src: "/images/times-square-queen-nasdaq.webp",
    alt: "Times Square Nasdaq tower showcasing the golden Queen chess piece alongside Carla Wilson's side billboard portrait",
    caption: "Dual Times Square billboard presence featuring the illuminated Queen piece and author portrait.",
  },
  {
    id: "times-square-corner-queen",
    title: "Times Square Corner Tower Feature",
    category: "Times Square & Media",
    src: "/images/times-square-corner-queen.webp",
    alt: "Times Square corner billboard featuring the golden Queen chess piece: Heal Your Thoughts. Change Your Life. It's Your Move.",
    caption: "From Survival to Self-Mastery: Live Life Unapologetically on the iconic Times Square corner screen.",
  },
  {
    id: "nyc-state-of-mind",
    title: "New York Is a State of Mind (YOUR MOVE Campaign)",
    category: "Times Square & Media",
    src: "/images/carla-nyc-state-of-mind.webp",
    alt: "Carla Wilson standing on a golden Manhattan street with the Empire State Building behind her: New York is more than a destination, it's a state of mind.",
    caption: "Spring 2027 YOUR MOVE New York campaign visual pairing Manhattan presence with Carla's signature editorial style.",
  },

  // Portraits & Stage
  {
    id: "studio-headshot-gold",
    title: "Carla Wilson, MSW Executive Studio Portrait",
    category: "Portraits & Stage",
    src: "/images/carla-studio-headshot-gold.webp",
    alt: "Executive studio portrait of Carla Wilson, MSW wearing a tailored black blazer with gold buttons and a metallic gold wrap blouse",
    caption: "Signature studio headshot representing three decades of clinical authority, authorship, and speaking.",
  },
  {
    id: "coach-carla-studio-desk",
    title: "Your Move with Coach Carla Studio",
    category: "Portraits & Stage",
    src: "/images/carla-coach-studio-desk.webp",
    alt: "Carla Wilson seated in her Your Move with Coach Carla studio with Emotional Intelligence Is My Superpower art, books, and crystal Queen",
    caption: "Independent studio portrait reflecting Carla's clinical authority, Emotional Intelligence platform, and Daily Move Journal.",
  },
  {
    id: "right-doors-crystal-queen",
    title: "The Right Doors (Spring 2027 Vision)",
    category: "Portraits & Stage",
    src: "/images/carla-right-doors-queen.webp",
    alt: "Carla Wilson walking through grand black and gold double doors beside an illuminated crystal Queen chess piece",
    caption: "The right doors won't open for you until you're the version of yourself that's supposed to walk through them.",
  },
  {
    id: "crystal-queen-standing-clean",
    title: "Crystal Queen Editorial Portrait",
    category: "Portraits & Stage",
    src: "/images/carla-crystal-queen-standing.webp",
    alt: "Carla Wilson standing beside an illuminated faceted crystal Queen chess piece in black tailored blazer and gold silk top",
    caption: "Clean, text-free executive standing portrait beside the signature crystal Queen chess piece.",
  },
  {
    id: "ei-passport-transformation",
    title: "Emotional Intelligence: Your Passport to Transformation",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-ei-passport.webp",
    alt: "Carla Wilson holding a black and gold embossed passport titled Emotional Intelligence: Your Passport to Transformation with diamonds in hand",
    caption: "Signature visual for luxury cruise enrichment and global emotional intelligence speaking engagements.",
  },
  {
    id: "your-move-master-the-room",
    title: "Master Your Mind. Then Master The Room.",
    category: "Books & Crystal Queen",
    src: "/images/your-move-master-the-room.webp",
    alt: "YOUR MOVE signature graphic: Master Your Mind. Then Master The Room. Signed Carla",
    caption: "Signature YOUR MOVE campaign artwork celebrating clarity, poise, and decisive leadership.",
  },
  {
    id: "washtenaw-sheriff-podium-banner",
    title: "Washtenaw County Sheriff Leadership & Service",
    category: "Legacy & Credentials",
    src: "/images/washtenaw-sheriff-podium-banner.webp",
    alt: "Washtenaw County Sheriff podium, mission statement, Michigan patch, and official star seal",
    caption: "Honoring 25 years of sworn service with the Washtenaw County Sheriff's Office (1991 to 2016).",
  },
  {
    id: "washtenaw-sheriff-patch",
    title: "Washtenaw County Sheriff Official Patch",
    category: "Legacy & Credentials",
    src: "/images/washtenaw-sheriff-patch.webp",
    alt: "Official black and gold embroidered Washtenaw County Sheriff Michigan patch",
    caption: "Official Washtenaw County Sheriff Michigan patch representing a quarter-century of frontline public service.",
  },
  {
    id: "heal-thoughts-keynote",
    title: "Heal Your Thoughts. Change Your Life.",
    category: "Portraits & Stage",
    src: "/images/carla-heal-thoughts-keynote.webp",
    alt: "Carla Wilson, MSW keynote portrait with wireless stage microphone: Heal Your Thoughts. Change Your Life. It's Your Move.",
    caption: "Signature keynote visual highlighting emotional intelligence, speaking, authorship, and guided meditation.",
  },
  {
    id: "standing-crystal-queen",
    title: "Change the Game with Emotional Intelligence",
    category: "Portraits & Stage",
    src: "/images/hero-carla-standing-full.webp",
    alt: "Carla Wilson, MSW standing in a black tailored suit on a marble chessboard floor beside a giant faceted crystal Queen chess piece",
    caption: "Full-length standing editorial portrait beside the faceted crystal Queen chess piece.",
  },
  {
    id: "stage-mic-throne",
    title: "Stage Headset Keynote & Crystal Queen",
    category: "Portraits & Stage",
    src: "/images/carla-stage-mic-throne.webp",
    alt: "Carla Wilson, MSW seated in a gold-trimmed armchair with wireless headset microphone beside an illuminated crystal Queen",
    caption: "Clean text-free portrait equipped with wireless stage headset for luxury cruise and theater engagements.",
  },
  {
    id: "virtual-office-studio",
    title: "Carla Wilson's Virtual Office",
    category: "Portraits & Stage",
    src: "/images/carla-virtual-office.webp",
    alt: "Carla Wilson's virtual office featuring a glass and gold desk, Beyond Survival magazine portrait, and Alone Focused Strategic plaque",
    caption: "Alone. Focused. Strategic. Virtual studio workspace for remote media commentary, briefings, and workshops.",
  },
  {
    id: "farewell-next-move",
    title: "Here's to Your Next Move (Farewell Toast)",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-farewell-next-move.webp",
    alt: "Carla Wilson raising a champagne toast in turquoise beside her Your Move book and crystal Queen chess piece",
    caption: "Here's to your next move and every dream ahead. Signature closing toast from Your Move with Coach Carla.",
  },
  {
    id: "paris-editorial-portrait",
    title: "Parisian Window Editorial Portrait",
    category: "Portraits & Stage",
    src: "/images/carla-paris-portrait.webp",
    alt: "Carla Wilson, MSW seated in an emerald blazer and champagne satin blouse by a Paris balcony overlooking the Eiffel Tower",
    caption: "Clean, text-free international lifestyle and speaker portrait.",
  },
  {
    id: "lobby-closeup-portrait",
    title: "Chandelier Lobby Portrait",
    category: "Portraits & Stage",
    src: "/images/carla-portrait-lobby.webp",
    alt: "Close-up studio portrait of Carla Wilson, MSW wearing a black gold-button blazer and gold wrap blouse",
    caption: "Executive press and media desk portrait in signature black and gold.",
  },
  {
    id: "carla-in-residence-cruise",
    title: "Carla Wilson in Residence (Luxury Cruise Deck)",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-in-residence-cruise.webp",
    alt: "Carla Wilson leaning beside a giant faceted crystal Queen chess piece on a luxury ocean deck at sunset: YOUR Move, Take the Next Step Toward the Life You Want.",
    caption: "Signature visual for cruise enrichment, international speaking, and the Carla Wilson in Residence program.",
  },
  {
    id: "carla-in-residence-flyer",
    title: "International Speaking & Guest Enrichment One-Sheet",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-in-residence-flyer.webp",
    alt: "Carla Wilson, MSW International Speaking & Guest Enrichment executive flyer introducing Carla Wilson in Residence",
    caption: "Executive overview highlighting luxury cruise enrichment, wellness retreats, and guest residencies.",
  },
  {
    id: "cruise-lounge-speaking",
    title: "Your Move with Coach Carla (Luxury Cruise Lounge)",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-cruise-lounge-speaking.webp",
    alt: "Coach Carla speaking with a microphone inside a luxury cruise ship observation lounge overlooking the ocean beside a Your Move with Coach Carla screen and crystal Queen",
    caption: "Live luxury cruise enrichment speaking on Emotional Intelligence, Resilience, Purpose, and Well-Being.",
  },
  {
    id: "tuscany-winery-speaking",
    title: "Tenuta di Bella Vita Toscana (Winery Gathering)",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-tuscany-winery-speaking.webp",
    alt: "Coach Carla speaking with a microphone at a Tuscan winery overlooking golden hills beside Good Wine, Good Food, Beautiful Life, Your Move signage",
    caption: "International guest experience uniting storytelling, emotional intelligence, and luxury vineyard hospitality.",
  },
  {
    id: "vineyard-wellness-circle",
    title: "Vineyard Sunset Wellness & Meditation Circle",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-vineyard-wellness-circle.webp",
    alt: "Coach Carla leading an outdoor sunset vineyard meditation circle surrounded by candles, red roses, and Transformational Luxury Wellness Through Emotional Intelligence signage",
    caption: "Nourishment for the Soul: sunset guided meditation and emotional maturity retreat in a vineyard setting.",
  },
  {
    id: "paris-salon-toast",
    title: "Parisian Salon & Fireside Gathering",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-paris-salon-toast.webp",
    alt: "Coach Carla toasting red wine with guests in a Parisian luxury salon overlooking the Eiffel Tower at golden hour",
    caption: "Intimate international salon conversations designed to complement extraordinary destinations.",
  },
  {
    id: "world-map-standing",
    title: "Transformation Through Awareness (Global Map)",
    category: "Portraits & Stage",
    src: "/images/carla-standing-world-map.webp",
    alt: "Carla Wilson, MSW standing in a teal suit in front of an illuminated global map for Emotional Intelligence",
    caption: "Global speaking and luxury voyage readiness across continents and oceans.",
  },

  // Legacy & Credentials (8)
  {
    id: "sheriff-shadowbox",
    title: "Washtenaw County Sheriff Retirement Shadowbox",
    category: "Legacy & Credentials",
    src: "/images/carla-sheriff-shadowbox.webp",
    alt: "Carla Wilson, MSW holding her framed Washtenaw County Sheriff Corporal retirement shadowbox from 1991 to 2016",
    caption: "Twenty-five years of sworn service as Corporal (10-21-91 thru 10-1-16), featuring her badges and book What If I'm Right?",
  },
  {
    id: "hardenian-certificate",
    title: "Certificate of Hardenian Mastery",
    category: "Legacy & Credentials",
    src: "/images/carla-certificate-full.webp",
    alt: "Carla Wilson, MSW holding her framed Certificate of Hardenian Mastery and Hardenian Academy Society box",
    caption: "Inaugural Cohort graduate with Distinction from the Hardenian Gems Academy.",
  },
  {
    id: "hardenian-academy-feature",
    title: "Why Did Greg Harden's Academy Invest in Carla Wilson?",
    category: "Legacy & Credentials",
    src: "/images/hardenian-academy-feature.webp",
    alt: "Updated Hardenian Gems Academy feature uniting Greg Harden with Carla Wilson, A Legacy of Excellence champion roster, scannable QR code, and Carla Bragg Wilson contact information",
    caption: "1.2K+ hits on Facebook in 72 hours. Updated with A Legacy of Excellence directly beneath the committee quote, scannable QR code, and Carla Bragg Wilson contact details.",
  },
  {
    id: "hardenian-legacy-supporters",
    title: "Official Signature Legacy Supporters",
    category: "Legacy & Credentials",
    src: "/images/hardenian-legacy-supporters.webp",
    alt: "Official signature Legacy Supporters of the Hardenian Gem Speaker Certification and Licensing Program: Tom Brady, Michael Phelps, Warde Manuel, Desmond Howard",
    caption: "Signed legacy endorsements from Tom Brady, Michael Phelps, Warde Manuel, and Desmond Howard.",
  },
  {
    id: "hardenian-inaugural-class-box",
    title: "Inaugural G-Certified Class & Honor Box",
    category: "Legacy & Credentials",
    src: "/images/hardenian-inaugural-class-box.webp",
    alt: "Hardenian Gems Academy Inaugural G-Certified Class box containing Certificate of Speaker Certification and G-Certified pin",
    caption: "Inaugural G-Certified Class: Speaker Certification commitment to truth, work, and continuing the Hardenian legacy.",
  },
  {
    id: "hardenian-become-g-certified",
    title: "Become G-Certified Speaker Licensing",
    category: "Legacy & Credentials",
    src: "/images/hardenian-become-g-certified.webp",
    alt: "Hardenian Gems Academy crest: Become G-Certified speaker certification and licensing experience",
    caption: "Speaker certification and licensing experience designed to develop the person behind the voice.",
  },
  {
    id: "g-certified-card",
    title: "G-Certified | Hardenian Gems Academy Card",
    category: "Legacy & Credentials",
    src: "/images/hardenian-g-certified-card.webp",
    alt: "G-Certified Hardenian Gems Academy Legacy of Excellence card with Admissions Review Committee quote and contact information",
    caption: "Admissions Review Committee endorsement and Legacy of Excellence champion roster.",
  },
  {
    id: "performance-coach-queen",
    title: "Strengthening the Person Behind the Performance",
    category: "Legacy & Credentials",
    src: "/images/carla-performance-coach.webp",
    alt: "Carla Wilson, MSW standing beside a glowing crystal Queen chess piece: Performance Coach and Emotional Intelligence Strategist",
    caption: "Performance Coach & Emotional Intelligence Strategist portrait honoring the Hardenian coaching philosophy.",
  },

  // Meditation & Luxury Travel (6)
  {
    id: "guided-meditation-facilitator",
    title: "Guided Meditation Facilitator",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-guided-meditation-card.webp",
    alt: "Carla Wilson, MSW: Guided Meditation Facilitator and Emotional Intelligence Strategist, Find your center. Move with intention.",
    caption: "Find your center. Move with intention. Core practice centerpiece for guided stillness rooms.",
  },
  {
    id: "paris-guided-meditation-dream-bigger",
    title: "Guided Meditation: I Teach People How to Dream Bigger",
    category: "Meditation & Luxury Travel",
    src: "/images/paris-guided-meditation-dream-bigger.webp",
    alt: "Carla seated on Paris balcony overlooking illuminated Eiffel Tower beside Your Move and Dream Bigger books and crystal Queen",
    caption: "Pairing guided meditation stillness with bold personal vision beside Your Move and Dream Bigger volumes.",
  },
  {
    id: "retreat-collage",
    title: "Luxury Wellness, Retreats & Stage Moments",
    category: "Meditation & Luxury Travel",
    src: "/images/carla-retreat-collage.webp",
    alt: "Four-panel collage showing Carla Wilson leading guided meditation at sunset in Santorini, keynote stage, and group workshops",
    caption: "My Circle Reflects My Growth: guided meditation salons, destination retreats, and live stages.",
  },
  {
    id: "paris-balcony-sunset-toast",
    title: "Paris Sunset Balcony Celebration",
    category: "Meditation & Luxury Travel",
    src: "/images/paris-balcony-sunset-toast.webp",
    alt: "Woman in sun hat and black-and-white resort wrap toasting sunset overlooking the Eiffel Tower",
    caption: "Clean, text-free luxury lifestyle scene celebrating freedom, renewal, and horizon moments.",
  },
  {
    id: "paris-dreams-meet-reality",
    title: "This Is Where Dreams Meet Reality",
    category: "Meditation & Luxury Travel",
    src: "/images/paris-dreams-meet-reality.webp",
    alt: "Morning espresso overlooking the Eiffel Tower at sunrise reading This is where dreams meet reality",
    caption: "Luxury morning reflection visual pairing calm presence with intentional living.",
  },
  {
    id: "paris-started-with-dream",
    title: "It All Started With a Dream",
    category: "Meditation & Luxury Travel",
    src: "/images/paris-started-with-dream.webp",
    alt: "Twilight Paris balcony overlooking the Eiffel Tower reading It All Started with a Dream",
    caption: "International voyage and retreat inspiration from Paris twilight.",
  },

  // Books & Crystal Queen (6)
  {
    id: "heal-your-thoughts-cover",
    title: "Heal Your Thoughts. Change Your Life. (Official Cover)",
    category: "Books & Crystal Queen",
    src: "/images/cover-heal-your-thoughts.webp",
    alt: "Official cover of Heal Your Thoughts. Change Your Life.: From Survival to Self-Mastery by Carla Wilson, MSW",
    caption: "From Survival to Self-Mastery: Master Emotional Intelligence, Live Life Unapologetically. It's Your Move.",
  },
  {
    id: "your-move-suite-table",
    title: "The Your Move Signature Collection",
    category: "Books & Crystal Queen",
    src: "/images/your-move-suite-full.webp",
    alt: "Coach Carla standing behind a display of the Your Move book, journal, coloring guide, Mastery Pen trio, and Travel Essentials",
    caption: "Complete Your Move visual concept: hardcover book, guided journal, coloring reflection guide, Mastery Pen, and travel markers.",
  },
  {
    id: "self-mastery-cover",
    title: "Self-Mastery: Beyond Survival",
    category: "Books & Crystal Queen",
    src: "/images/carla-self-mastery-cover.webp",
    alt: "Editorial magazine cover featuring Carla Wilson, MSW standing beside the crystal Queen piece: Self-Mastery and Emotional Intelligence",
    caption: "Celebrate Yourself: Self-Awareness, Self-Regulation, Empathy, Relationship Management, and Purpose.",
  },
  {
    id: "beyond-survival-shelf",
    title: "Beyond Survival: The Confidence Edit",
    category: "Books & Crystal Queen",
    src: "/images/beyond-survival-shelf.webp",
    alt: "Illuminated gold shelf display showing framed Emotional Intelligence Beyond Survival cover, Your Move medallion, and The Daily Reset Journal",
    caption: "Power isn't control. Power is choice. Alone, focused, strategic.",
  },
  {
    id: "ei-director-collage",
    title: "Emotional Intelligence: Speaker | Author | Coach",
    category: "Books & Crystal Queen",
    src: "/images/carla-ei-director-collage.webp",
    alt: "Carla Wilson seated in a director's chair surrounded by story frames, Strategy Over Emotion mug, and Your Move seal",
    caption: "Reinvention is not a moment, it is a movement. Storyboard collage celebrating purpose and legacy.",
  },
  {
    id: "crystal-queen-quote",
    title: "She Remembered Who She Was",
    category: "Books & Crystal Queen",
    src: "/images/crystal-queen-game-changed.webp",
    alt: "Faceted crystal Queen chess piece on a black and white marble chessboard reading She Remembered Who She Was and the Game Changed",
    caption: "The signature Crystal Queen visual emblem at the heart of Connection Principle.",
  },
];

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Times Square & Media",
  "Portraits & Stage",
  "Legacy & Credentials",
  "Meditation & Luxury Travel",
  "Books & Crystal Queen",
];

export function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos =
    activeCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === activeCategory);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  return (
    <div className="space-y-10">
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F2EB]/[0.08] pb-6">
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? GALLERY_PHOTOS.length
                : GALLERY_PHOTOS.filter((p) => p.category === cat).length;
            const selected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                data-agent={`gallery-filter-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C] ${
                  selected
                    ? "bg-[#C9A44C] text-[#08080A]"
                    : "border border-[#F5F2EB]/12 bg-[#101014] text-[#A6A39B] hover:border-[#C9A44C]/45 hover:text-[#F5F2EB]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`font-mono text-[10px] ${
                    selected ? "text-[#08080A]/80" : "text-[#C9A44C]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#A6A39B]">
          <Images size={16} className="text-[#C9A44C]" />
          <span>Click any photo to inspect full resolution</span>
        </div>
      </div>

      {/* Masonry Column Grid (Preserves true aspect ratios with zero cropped heads or cut-off headlines) */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filteredPhotos.map((photo, idx) => (
          <figure
            key={photo.id}
            className="break-inside-avoid crystal-card group overflow-hidden rounded-3xl p-2.5 transition-all duration-200 hover:border-[#C9A44C]/45"
          >
            <button
              type="button"
              data-agent={`gallery-photo-${photo.id}`}
              onClick={() => setSelectedIndex(idx)}
              className="relative block w-full overflow-hidden rounded-2xl bg-[#08080A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 inline-flex items-center justify-center rounded-full bg-[#08080A]/80 p-2 text-[#DFBE6F] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              >
                <MagnifyingGlassPlus size={16} />
              </span>
            </button>

            <figcaption className="px-2.5 pt-3.5 pb-2 space-y-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A44C]">
                {photo.category}
              </span>
              <h2 className="font-display text-xl font-semibold text-[#F5F2EB] leading-snug">
                {photo.title}
              </h2>
              <p className="text-xs text-[#A6A39B] leading-relaxed">
                {photo.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Video & Media Companion Strip */}
      <div className="crystal-card-gold rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9A44C]">
            Press Kit &amp; Motion Archives
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F2EB]">
            Need High-Resolution Press Photos or Video Footage?
          </h3>
          <p className="text-sm text-[#A6A39B] leading-relaxed">
            Watch Carla Wilson&apos;s speaking reels and yacht deck address on Services &amp; Tour, inspect the CBS 60 Minutes Greg Harden archive on About, or request broadcast media packets directly.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/services#tour"
            className="inline-flex items-center gap-2 rounded-full border border-[#F5F2EB]/16 bg-[#08080A]/80 px-5 py-3 text-xs font-semibold text-[#F5F2EB] hover:border-[#C9A44C]/50 transition-all"
          >
            <span>Watch Speaking Reels</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#C9A44C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#08080A] hover:bg-[#DFBE6F] transition-all"
          >
            <span>Request Media Packet</span>
            <ArrowUpRight size={14} weight="bold" />
          </Link>
        </div>
      </div>

      {/* Full Lightbox Modal with Prev/Next Navigation */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[94dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#C9A44C]/40 bg-[#101014] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#F5F2EB]/10 px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C9A44C]">
                  {activePhoto.category} • {(selectedIndex ?? 0) + 1} / {filteredPhotos.length}
                </p>
                <p className="truncate font-display text-lg sm:text-xl font-semibold text-[#F5F2EB]">
                  {activePhoto.title}
                </p>
              </div>
              <button
                type="button"
                data-agent="gallery-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="shrink-0 rounded-full border border-[#F5F2EB]/15 bg-[#17171D] p-2 text-[#F5F2EB] hover:border-[#C9A44C] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#08080A] p-4 sm:p-6 flex items-center justify-center">
              <button
                type="button"
                data-agent="gallery-lightbox-prev"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 rounded-full border border-[#F5F2EB]/20 bg-[#101014]/90 p-2.5 text-[#F5F2EB] hover:border-[#C9A44C] hover:text-[#DFBE6F] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
              >
                <CaretLeft size={20} weight="bold" />
              </button>

              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70dvh] w-auto rounded-xl object-contain"
              />

              <button
                type="button"
                data-agent="gallery-lightbox-next"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 rounded-full border border-[#F5F2EB]/20 bg-[#101014]/90 p-2.5 text-[#F5F2EB] hover:border-[#C9A44C] hover:text-[#DFBE6F] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A44C]"
              >
                <CaretRight size={20} weight="bold" />
              </button>
            </div>

            <div className="border-t border-[#F5F2EB]/10 px-6 py-4">
              <p className="text-xs sm:text-sm text-[#A6A39B]">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
