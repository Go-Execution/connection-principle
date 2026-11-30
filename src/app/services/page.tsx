import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/PageHeader";
import { MeditationShowcase } from "@/components/MeditationShowcase";
import { CruiseShowcase } from "@/components/CruiseShowcase";
import { TourShowcase } from "@/components/TourShowcase";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services & Tour | Guided Meditation, Luxury Cruises & Keynotes",
  description:
    "Explore Carla Wilson's primary offerings: Guided Meditation Sanctuaries, Luxury Cruise Ship Enrichment programs, yacht deck speaking address, workshops, and The Tour highlight reels.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          eyebrow="Offerings • Guided Meditation • Cruise Enrichment • The Tour"
          title="Guided Meditation, Luxury Voyages"
          highlight="& Group Transformation."
          description="Carla Wilson focuses on what creates deepest collective transformation: guided meditation circles, luxury cruise enrichment series, interactive workshops, lectures, and national tour appearances."
        />

        <section id="meditation" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <MeditationShowcase />
          </div>
        </section>

        <section
          id="cruise"
          className="border-y border-[#F5F2EB]/[0.08] bg-[#101014]/60 py-20 lg:py-28"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <CruiseShowcase />
          </div>
        </section>

        <section id="tour" className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <Reveal>
              <TourShowcase />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
