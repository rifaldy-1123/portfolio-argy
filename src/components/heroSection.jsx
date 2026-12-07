import React from "react";
import { Sparkles, Play } from "lucide-react";
import { HERO_HIGHLIGHTS } from "../data/portfolioData";
import TrebleClefWatermark from "./TrebleClefWatermark";

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-82px)] flex items-center overflow-hidden">
      {/* Kunci G besar dimiringkan ke kanan 30 derajat */}
      <TrebleClefWatermark className="z-0 absolute -right-10 sm:right-4 md:right-14 top-1/2 -translate-y-1/2 h-[640px] sm:h-[780px] lg:h-[860px] rotate-[30deg]" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-14 md:py-20">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-7">
            <div className="animate-fade-up inline-flex items-center gap-2 border-b border-[#d4af6a]/50 pb-2 text-xs uppercase tracking-[0.26em] text-[#e5c37d]">
              <Sparkles className="h-3.5 w-3.5" />
              Classical &amp; Ethnic Fusion · Music Educator
            </div>

            <h1 className="animate-fade-up delay-150 font-classical text-5xl sm:text-6xl md:text-7xl font-semibold leading-[1.02] text-[#fbf7ee]">
              Argy Akbar{" "}
              <span className="block italic font-normal text-[#e5c37d] mt-1">
                Firgiansyah, S.Pd.
              </span>
            </h1>

            <p className="animate-fade-up delay-300 max-w-xl text-base sm:text-lg leading-relaxed text-[#dfd6c3]/80">
              Menghadirkan dialog antara presisi repertoar klasik dan kehangatan
              nuansa etnik dalam pertunjukan panggung, penulisan aransemen,
              serta pengajaran musik.
            </p>

            <div className="animate-fade-up delay-300 flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#karya"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#e2bf78] via-[#d4af6a] to-[#c49b52] px-7 py-3.5 text-sm font-semibold text-[#09110e] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_rgba(212,175,106,0.75)]"
              >
                <Play className="h-4 w-4 fill-current" />
                Dengarkan &amp; Lihat Karya
              </a>

              <a
                href="#kontak"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4af6a]/35 bg-[#09110e]/70 px-6 py-3.5 text-sm font-medium text-[#f4efe6] backdrop-blur-xs transition-colors hover:border-[#e5c37d] hover:bg-[#11241c]"
              >
                Jadwalkan Pertunjukan / Les
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-[#d4af6a]/15 pt-7 max-w-xl">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.label}>
                  <p className="font-classical text-2xl sm:text-3xl font-semibold text-[#e5c37d]">
                    {item.label}
                  </p>
                  <p className="text-xs text-[#cbb892]/75 mt-1">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="animate-float-slow relative w-full max-w-[370px]">
              <div className="overflow-hidden rounded-t-[11rem] rounded-b-[1.75rem] border border-[#d4af6a]/45 bg-[#102019]/95 p-2.5 shadow-2xl">
                <div className="overflow-hidden rounded-t-[10.4rem] rounded-b-[1.25rem]">
                  <img
                    src="/Argy-DP.jpeg"
                    alt="Argy Akbar Firgiansyah, S.Pd."
                    className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="px-4 py-4 text-center">
                  <p className="font-classical text-xl text-[#fbf7ee]">
                    Argy Akbar Firgiansyah, S.Pd.
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#e5c37d]/85 mt-0.5">
                    Musisi &amp; Pendidik Musik
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
