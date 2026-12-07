import React, { useEffect, useState } from "react";
import { Camera, X, ZoomIn } from "lucide-react";

export default function GallerySection({ items = [] }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto]);

  return (
    <section id="galeri" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#e5c37d]">
            Dokumentasi Visual
          </p>
          <h2 className="font-classical text-4xl sm:text-5xl font-semibold text-[#fbf7ee] mt-1.5">
            Galeri Karya &amp; Momen
          </h2>
        </div>
        <p className="text-sm text-[#cbb892]/75 max-w-md">
          Klik salah satu foto untuk melihat tampilan lebih besar beserta
          catatan momennya.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#d4af6a]/30 bg-[#0d1915] p-8 text-center text-sm text-[#cbb892]/80">
          Belum ada foto di <code>GALLERY_ITEMS</code>. Tambahkan data foto di{" "}
          <code>src/data/portfolioData.js</code>.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group w-full text-left overflow-hidden rounded-2xl border border-[#d4af6a]/25 bg-[#0d1915] transition-all duration-300 hover:-translate-y-1 hover:border-[#e5c37d]/70 hover:shadow-[0_14px_34px_-14px_rgba(212,175,106,0.35)] focus:outline-none focus:ring-2 focus:ring-[#e5c37d]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#09110e]">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#d4af6a]/40 bg-[#09110e]/85 px-3 py-1 text-[11px] font-medium text-[#e5c37d] opacity-90 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                  Lihat Foto
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#e5c37d]">
                  <Camera className="h-3.5 w-3.5" />
                  {photo.category}
                </div>
                <h3 className="font-classical text-2xl font-semibold text-[#fbf7ee] mt-1.5">
                  {photo.title}
                </h3>
                {photo.caption && (
                  <p className="text-xs sm:text-sm text-[#dfd6c3]/75 mt-1.5 leading-relaxed">
                    {photo.caption}
                  </p>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Modal Pratinjau Foto */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-[#d4af6a]/45 bg-[#0d1915] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af6a]/40 bg-[#09110e]/85 text-[#fbf7ee] transition-colors hover:border-[#e5c37d] hover:text-[#e5c37d]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="max-h-[70vh] w-full overflow-hidden bg-[#09110e] flex items-center justify-center">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 border-t border-[#d4af6a]/15">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#e5c37d]">
                <Camera className="h-3.5 w-3.5" />
                {selectedPhoto.category}
              </div>
              <h3 className="font-classical text-2xl sm:text-3xl font-semibold text-[#fbf7ee] mt-1">
                {selectedPhoto.title}
              </h3>
              {selectedPhoto.caption && (
                <p className="text-sm text-[#dfd6c3]/80 mt-2 leading-relaxed">
                  {selectedPhoto.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
