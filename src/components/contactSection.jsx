import React from "react";
import { MapPin, Mail, ArrowUpRight, CheckCircle2 } from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ContactSection({ submitted, onSubmit, onReset }) {
  return (
    <section id="kontak" className="mx-auto max-w-6xl px-6 py-20 md:py-24">
      <div className="rounded-3xl border border-[#d4af6a]/25 bg-gradient-to-br from-[#10221b] via-[#0c1713] to-[#09110e] p-8 sm:p-12 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#e5c37d]">
            Undangan &amp; Pendaftaran Kelas
          </p>
          <h2 className="font-classical text-4xl sm:text-5xl font-semibold text-[#fbf7ee] leading-tight">
            Mari Berkolaborasi dalam Musik
          </h2>
          <p className="text-sm leading-relaxed text-[#dfd6c3]/80">
            Hubungi untuk jadwal pertunjukan, pesanan aransemen/komposisi, atau
            konsultasi kelas musik privat maupun kelompok (Workshop).
          </p>

          <div className="space-y-3 pt-2 text-sm text-[#e6decb]/85">
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#e5c37d]" />
              <span>argyakbar.music@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-[#e5c37d]" />
              <span>Jawa Barat, Indonesia</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <a
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af6a]/30 bg-[#0d1915] text-[#e5c37d] transition-colors hover:border-[#e5c37d] hover:bg-[#e5c37d] hover:text-[#09110e]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href="mailto:argyakbar.music@gmail.com"
              aria-label="Gmail"
              title="Gmail"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af6a]/30 bg-[#0d1915] text-[#e5c37d] transition-colors hover:border-[#e5c37d] hover:bg-[#e5c37d] hover:text-[#09110e]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-[#e5c37d]/40 bg-[#09110e]/70 p-8 text-center">
              <CheckCircle2 className="h-10 w-10 text-[#e5c37d] mb-3" />
              <h3 className="font-classical text-3xl font-semibold text-[#fbf7ee]">
                Pesan Tercatat
              </h3>
              <p className="mt-2 max-w-md text-sm text-[#dfd6c3]/80">
                Terima kasih telah menghubungi. Pesan Anda sudah diterima di
                halaman pratinjau ini.
              </p>
              <button
                type="button"
                onClick={onReset}
                className="mt-5 rounded-full border border-[#d4af6a]/40 px-5 py-2 text-xs uppercase tracking-[0.16em] text-[#e5c37d] hover:bg-[#d4af6a]/10"
              >
                Kirim Pesan Lain
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#cbb892]/80 mb-1.5">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Nama Anda"
                    className="w-full rounded-xl border border-[#d4af6a]/25 bg-[#09110e]/85 px-4 py-3 text-sm text-[#fbf7ee] placeholder-[#cbb892]/40 outline-none transition-colors focus:border-[#e5c37d]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.15em] text-[#cbb892]/80 mb-1.5">
                    Kebutuhan
                  </label>
                  <select
                    defaultValue="Pertunjukan / Resital"
                    className="w-full rounded-xl border border-[#d4af6a]/25 bg-[#09110e]/85 px-4 py-3 text-sm text-[#fbf7ee] outline-none transition-colors focus:border-[#e5c37d]"
                  >
                    <option>Pertunjukan / Resital</option>
                    <option>Komposisi &amp; Aransemen</option>
                    <option>Kelas / Les Musik Privat</option>
                    <option>Workshop Music</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.15em] text-[#cbb892]/80 mb-1.5">
                  Pesan / Detail Acara
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Ceritakan tanggal acara, konsep musik, atau jadwal kelas yang diinginkan..."
                  className="w-full rounded-xl border border-[#d4af6a]/25 bg-[#09110e]/85 px-4 py-3 text-sm text-[#fbf7ee] placeholder-[#cbb892]/40 outline-none transition-colors focus:border-[#e5c37d]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e2bf78] to-[#c49b52] px-7 py-3.5 text-sm font-semibold text-[#09110e] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(212,175,106,0.65)]"
              >
                Kirim Pertanyaan
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
