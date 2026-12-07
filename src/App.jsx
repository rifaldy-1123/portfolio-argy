import React, { useState } from "react";
import Navbar from "./components/navbar";
import HeroSection from "./components/heroSection";
import AboutSection from "./components/aboutSection";
import RepertoireSection from "./components/repertoireSection";
import GallerySection from "./components/gallerySection";
import ServicesSection from "./components/servicesSection";
import RevealOnScroll from "./components/RevealOnScroll";
import ContactSection from "./components/contactSection";
import VideoRouletteSection from "./components/videoRouletteSection";
import Footer from "./components/Footer";
import {
  REPERTOIRES,
  SERVICES,
  GALLERY_ITEMS,
  VIDEO_REEL_ITEMS,
} from "./data/portfolioData";

export default function App() {
  const [activeTrackId, setActiveTrackId] = useState(REPERTOIRES[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeTrack =
    REPERTOIRES.find((item) => item.id === activeTrackId) || REPERTOIRES[0];

  const handleToggleTrack = (id) => {
    if (activeTrackId === id) {
      setIsPlaying((prev) => !prev);
    } else {
      setActiveTrackId(id);
      setIsPlaying(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#09110e] text-[#f4efe6] selection:bg-[#d4af6a]/30 selection:text-[#f8e7c2] relative overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="animate-pulse-gold absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-[#183b2e]/50 blur-[130px]" />
        <div className="animate-pulse-gold delay-300 absolute top-[45%] -right-24 h-[340px] w-[340px] rounded-full bg-[#d4af6a]/12 blur-[120px]" />
      </div>

      <Navbar />

      <main>
        <HeroSection />

        <RevealOnScroll variant="up">
          <AboutSection />
        </RevealOnScroll>

        <RevealOnScroll variant="left" delay={70}>
          <RepertoireSection
            repertoires={REPERTOIRES}
            activeTrack={activeTrack}
            isPlaying={isPlaying}
            onToggleTrack={handleToggleTrack}
          />
        </RevealOnScroll>

        <RevealOnScroll variant="right" delay={70}>
          <GallerySection items={GALLERY_ITEMS} />
        </RevealOnScroll>

        <RevealOnScroll>
          <VideoRouletteSection items={VIDEO_REEL_ITEMS} />
        </RevealOnScroll>
        <RevealOnScroll variant="up" delay={70}>
          <ServicesSection services={SERVICES} />
        </RevealOnScroll>
        <RevealOnScroll variant="up" delay={70}>
          <ContactSection
            submitted={submitted}
            onSubmit={handleSubmit}
            onReset={() => setSubmitted(false)}
          />
        </RevealOnScroll>
      </main>

      <Footer />
    </div>
  );
}
