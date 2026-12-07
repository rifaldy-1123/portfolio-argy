import React, { useEffect, useRef, useState } from "react";
import { Music, Play, Pause, ArrowUpRight, Disc3 } from "lucide-react";

export default function RepertoireSection({
  repertoires,
  activeTrack,
  isPlaying,
  onToggleTrack,
}) {
  const containerRef = useRef(null);
  const controllerRef = useRef(null);
  const [spotifyPlaying, setSpotifyPlaying] = useState(false);

  const equalizerActive = isPlaying || spotifyPlaying;

  useEffect(() => {
    const uri = activeTrack?.spotifyTrackId
      ? `spotify:track:${activeTrack.spotifyTrackId}`
      : null;

    if (!uri || !containerRef.current) {
      setSpotifyPlaying(false);
      return;
    }

    let cancelled = false;

    const mountEmbed = (IFrameAPI) => {
      if (cancelled || !containerRef.current) return;

      containerRef.current.innerHTML = "";
      setSpotifyPlaying(false);

      IFrameAPI.createController(
        containerRef.current,
        {
          uri,
          width: "100%",
          height: 152,
          theme: "dark",
        },
        (embedController) => {
          if (cancelled) return;
          controllerRef.current = embedController;

          embedController.addListener("playback_update", (e) => {
            if (cancelled) return;
            const data = e?.data;
            if (typeof data?.isPaused === "boolean") {
              setSpotifyPlaying(!data.isPaused);
            }
          });
        },
      );
    };

    if (window.SpotifyIframeApi) {
      mountEmbed(window.SpotifyIframeApi);
    } else {
      const prevCallback = window.onSpotifyIframeApiReady;
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.SpotifyIframeApi = IFrameAPI;
        if (typeof prevCallback === "function") {
          prevCallback(IFrameAPI);
        }
        mountEmbed(IFrameAPI);
      };

      if (!document.querySelector('script[data-spotify-iframe-api="true"]')) {
        const script = document.createElement("script");
        script.src = "https://open.spotify.com/embed/iframe-api/v1";
        script.async = true;
        script.dataset.spotifyIframeApi = "true";
        document.body.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      controllerRef.current = null;
    };
  }, [activeTrack?.id, activeTrack?.spotifyTrackId]);

  const handleLeftCardClick = (trackId) => {
    const wasActive = trackId === activeTrack.id;
    onToggleTrack(trackId);

    if (wasActive && controllerRef.current) {
      controllerRef.current.togglePlay();
    }
  };

  return (
    <section id="karya" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#e5c37d]">
            Kurasi Karya &amp; Aransemen
          </p>
          <h2 className="font-classical text-4xl sm:text-5xl font-semibold text-[#fbf7ee] mt-1.5">
            Repertoar Pilihan
          </h2>
        </div>
        <p className="text-sm text-[#cbb892]/75 max-w-md">
          Klik repertoar atau tombol play pada pemutar Spotify untuk menyalakan
          equalizer dan memutar audio.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-3.5">
          {repertoires.map((track, index) => {
            const active = track.id === activeTrack.id;
            const trackPlaying = active && equalizerActive;

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => handleLeftCardClick(track.id)}
                className={`w-full text-left rounded-2xl border p-5 transition-all duration-300 ${
                  active
                    ? "border-[#e5c37d]/70 bg-gradient-to-r from-[#142a21] to-[#0e1c16] shadow-[0_12px_30px_-14px_rgba(212,175,106,0.35)]"
                    : "border-[#d4af6a]/15 bg-[#0d1814]/80 hover:border-[#d4af6a]/40 hover:bg-[#11211b]"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        active
                          ? "border-[#e5c37d] bg-[#e5c37d] text-[#09110e]"
                          : "border-[#d4af6a]/30 bg-[#09110e] text-[#e5c37d]"
                      }`}
                    >
                      {trackPlaying ? (
                        <Pause className="h-4 w-4 fill-current" />
                      ) : (
                        <Play className="h-4 w-4 fill-current ml-0.5" />
                      )}
                    </span>
                    <div>
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#cbb892]/70">
                        0{index + 1} · {track.tag}
                      </span>
                      <h3 className="font-classical text-2xl font-semibold text-[#fbf7ee]">
                        {track.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#dfd6c3]/75">
                        {track.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#e5c37d] tabular-nums">
                    {track.duration}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-[#d4af6a]/30 bg-[#0d1915] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af6a]/30 bg-[#142921] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#e5c37d]">
                  <Music className="h-3 w-3" />
                  {activeTrack.tag}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#cbb892]/80">
                  <Disc3
                    className={`h-3.5 w-3.5 text-[#e5c37d] ${
                      equalizerActive ? "animate-spin" : ""
                    }`}
                  />
                  Spotify
                </span>
              </div>

              <h3 className="font-classical text-3xl font-semibold text-[#fbf7ee] mt-5">
                {activeTrack.title}
              </h3>
              <p className="text-sm text-[#e5c37d]/90 mt-1">
                {activeTrack.subtitle}
              </p>

              {/* Equalizer bergerak saat play dari kartu kiri maupun dari embed Spotify */}
              <div className="my-5 flex h-12 items-end gap-1.5 rounded-xl border border-[#d4af6a]/15 bg-[#09110e] px-4 py-2">
                {Array.from({ length: 24 }).map((_, idx) => (
                  <span
                    key={idx}
                    style={{
                      height: `${35 + ((idx * 17) % 60)}%`,
                      animationDelay: `${(idx % 8) * 95}ms`,
                    }}
                    className={`flex-1 rounded-full bg-gradient-to-t from-[#b88d43] via-[#d4af6a] to-[#f4dcab] transition-all duration-300 ${
                      equalizerActive
                        ? "animate-equalizer opacity-100"
                        : "opacity-35 scale-y-50"
                    }`}
                  />
                ))}
              </div>

              {/* Target container untuk Spotify iFrame API */}
              {activeTrack?.spotifyTrackId ? (
                <div className="my-4 overflow-hidden rounded-xl border border-[#d4af6a]/20 bg-[#09110e]">
                  <div ref={containerRef} />
                </div>
              ) : (
                <p className="my-4 rounded-xl border border-dashed border-[#d4af6a]/25 bg-[#09110e]/60 p-3 text-xs text-[#cbb892]/75">
                  Tambahkan <code>spotifyTrackId</code> pada data repertoar
                  untuk menampilkan pemutar Spotify.
                </p>
              )}

              <p className="text-sm leading-relaxed text-[#dfd6c3]/80">
                {activeTrack.notes}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#d4af6a]/15 flex items-center justify-between gap-3 text-xs text-[#cbb892]/80">
              {activeTrack.spotifyUrl ? (
                <a
                  href={activeTrack.spotifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#e5c37d] hover:underline"
                >
                  Dengarkan Full di Spotify
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span>Streaming via Spotify</span>
              )}

              <a
                href="#kontak"
                className="inline-flex items-center gap-1 font-medium text-[#e5c37d] hover:underline"
              >
                Minta Partitur / Info
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
