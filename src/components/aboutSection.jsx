import React from "react";

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="border-y border-[#d4af6a]/15 bg-[#0c1713]/75 py-20"
    >
      <div className="mx-auto max-w-6xl px-6 grid gap-10 md:grid-cols-12 items-start">
        <div className="md:col-span-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#e5c37d]">
            Filosofi Bermusik
          </p>
          <h2 className="font-classical text-4xl sm:text-5xl font-semibold text-[#fbf7ee] mt-2 leading-tight">
            Keheningan, Struktur, dan Akar Tradisi
          </h2>
        </div>

        <div className="md:col-span-7 space-y-4 text-[#dfd6c3]/85 leading-relaxed">
          <p>
            Bagi saya, musik bukan sekadar rangkaian nada yang dimainkan dengan
            presisi, melainkan ruang dialog antara disiplin bentuk klasik dan
            kehangatan ekspresi budaya lokal.
          </p>
          <p>
            Dengan latar belakang pendidikan musik, setiap sesi pertunjukan,
            penulisan aransemen, maupun pengajaran dirancang agar terasa jernih,
            bermakna, dan mudah dihayati baik oleh penikmat musik maupun peserta
            didik.
          </p>
        </div>
      </div>
    </section>
  );
}
