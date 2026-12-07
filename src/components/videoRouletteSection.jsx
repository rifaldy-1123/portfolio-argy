import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Film, Play, Sparkles } from "lucide-react";

export default function VideoRouletteSection({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  const safeItems = Array.isArray(items) ? items : [];
  const currentVideo = safeItems[activeIndex] || null;

  useEffect(() => {
    if (activeIndex >= safeItems.length && safeItems.length > 0) {
      setActiveIndex(0);
    }
  }, [safeItems.length, activeIndex]);

  useEffect(() => {
    const container = trackRef.current;
    const activeCard = container?.children?.[activeIndex];
    if (container && activeCard) {
      activeCard.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex]);

  const handlePrev = () => {
    if (safeItems.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? safeItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (safeItems.length === 0) return;
    setActiveIndex((prev) => (prev === safeItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="video-roulette"
      className="mx-auto max-w-6xl px-6 pb-20 pt-4 md:pb-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 border-t border-[#d4af6a]/15 pt-14 md:flex-row md:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#e5c37d]">
            Cuplikan Bergerak
          </p>
          <h2 className="font-classical mt-1.5 text-3xl font-semibold text-[#fbf7ee] sm:text-4xl">
            Video Workshop, Performance, &amp; Sesi Pilihan
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handlePrev}
            disabled={safeItems.length <= 1}
            aria-label="Video sebelumnya"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af6a]/30 bg-[#0d1915] text-[#e5c37d] transition-colors hover:border-[#e5c37d] hover:bg-[#142921] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={safeItems.length <= 1}
            aria-label="Video berikutnya"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af6a]/30 bg-[#0d1915] text-[#e5c37d] transition-colors hover:border-[#e5c37d] hover:bg-[#142921] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!currentVideo ? (
        <div className="rounded-2xl border border-dashed border-[#d4af6a]/30 bg-[#0d1915] p-8 text-center text-sm text-[#cbb892]/80">
          Belum ada video di <code>VIDEO_REEL_ITEMS</code>. Tambahkan data video
          di <code>src/data/portfolioData.js</code>.
        </div>
      ) : (
        <div className="space-y-6">
          {/* Pemutar Video Utama (Portrait-friendly) */}
          <div className="grid items-center gap-6 overflow-hidden rounded-2xl border border-[#d4af6a]/30 bg-[#0d1915] p-4 sm:p-6 lg:grid-cols-12">
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative aspect-[9/16] max-h-[520px] w-full max-w-[300px] overflow-hidden rounded-xl border border-[#d4af6a]/20 bg-[#09110e]">
                {currentVideo.type === "youtube" && currentVideo.youtubeId ? (
                  <iframe
                    key={currentVideo.id}
                    src={`https://www.youtube.com/embed/${currentVideo.youtubeId}?rel=0`}
                    title={currentVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <video
                    key={currentVideo.id}
                    src={currentVideo.src}
                    poster={currentVideo.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-contain bg-[#09110e]"
                  />
                )}
              </div>
            </div>

            <div className="flex h-full flex-col justify-between lg:col-span-7 py-1">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af6a]/30 bg-[#142921] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#e5c37d]">
                    <Film className="h-3 w-3" />
                    {currentVideo.tag || "Video"}
                  </span>
                  <span className="text-xs font-medium text-[#cbb892]/80 tabular-nums">
                    0{activeIndex + 1} / 0{safeItems.length}
                  </span>
                </div>

                <h3 className="font-classical mt-4 text-2xl sm:text-3xl font-semibold text-[#fbf7ee]">
                  {currentVideo.title}
                </h3>
                {currentVideo.subtitle && (
                  <p className="mt-1 text-sm text-[#e5c37d]/90">
                    {currentVideo.subtitle}
                  </p>
                )}
                {currentVideo.description && (
                  <p className="mt-3 text-sm leading-relaxed text-[#dfd6c3]/80">
                    {currentVideo.description}
                  </p>
                )}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#d4af6a]/15 pt-4 text-xs text-[#cbb892]/75">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#e5c37d]" />
                  Pilih kartu portrait di bawah untuk ganti video
                </span>

                <div className="flex items-center gap-1.5">
                  {safeItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Pilih video ${item.title}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-6 bg-[#e5c37d]"
                          : "w-2 bg-[#d4af6a]/30 hover:bg-[#d4af6a]/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Strip Roulette Kartu Portrait */}
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {safeItems.map((video, idx) => {
              const isSelected = idx === activeIndex;
              const thumbSrc =
                video.poster ||
                (video.type === "youtube" && video.youtubeId
                  ? `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`
                  : "");

              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-44 sm:w-48 shrink-0 snap-center text-left overflow-hidden rounded-xl border transition-all duration-300 ${
                    isSelected
                      ? "border-[#e5c37d] bg-[#142921] shadow-[0_10px_28px_-12px_rgba(212,175,106,0.45)]"
                      : "border-[#d4af6a]/20 bg-[#0d1915]/85 opacity-80 hover:border-[#d4af6a]/50 hover:opacity-100"
                  }`}
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#09110e]">
                    {thumbSrc ? (
                      <img
                        src={thumbSrc}
                        alt={video.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center px-2 text-center text-xs text-[#cbb892]/60">
                        Klik untuk putar
                      </div>
                    )}
                    <span
                      className={`absolute left-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full ${
                        isSelected
                          ? "bg-[#e5c37d] text-[#09110e]"
                          : "bg-[#09110e]/85 text-[#e5c37d] border border-[#d4af6a]/35"
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#e5c37d]">
                      0{idx + 1} · {video.tag || "Video"}
                    </p>
                    <p className="font-classical mt-0.5 line-clamp-1 text-base font-semibold text-[#fbf7ee]">
                      {video.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
