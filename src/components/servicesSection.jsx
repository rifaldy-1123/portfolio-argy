import React from "react";

export default function ServicesSection({ services }) {
  return (
    <section
      id="layanan"
      className="border-t border-[#d4af6a]/15 bg-[#0c1713]/75 py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs uppercase tracking-[0.22em] text-[#e5c37d]">
            Kolaborasi &amp; Pengajaran
          </p>
          <h2 className="font-classical text-4xl sm:text-5xl font-semibold text-[#fbf7ee] mt-1.5">
            Layanan Profesional
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-[#d4af6a]/20 bg-[#0e1b16] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#e5c37d]/60 hover:shadow-[0_18px_36px_-18px_rgba(212,175,106,0.35)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d4af6a]/30 bg-[#142921] text-[#e5c37d] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#cbb892]/70">
                    {service.badge}
                  </span>
                </div>

                <h3 className="font-classical text-2xl font-semibold text-[#fbf7ee]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#dfd6c3]/80">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
