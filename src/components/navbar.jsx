import React, { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#tentang", label: "Tentang" },
  { href: "#karya", label: "Karya & Repertoar" },
  { href: "#galeri", label: "Galeri" },
  { href: "#layanan", label: "Layanan" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#d4af6a]/15 bg-[#09110e]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="group flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af6a]/45 bg-[#10221b] font-classical text-xl font-semibold text-[#e5c37d] transition-transform duration-300 group-hover:scale-105">
            A
          </span>
          <div className="leading-tight">
            <span className="block font-classical text-lg font-semibold tracking-wide text-[#f7f2e7]">
              Argy Akbar F.
            </span>
            <span className="block text-[11px] uppercase tracking-[0.22em] text-[#cbb892]/75">
              Classical &amp; Ethnic Fusion
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-[#e6decb]/80">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#e5c37d] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#kontak"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af6a]/45 bg-[#d4af6a]/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#ebd096] transition-all duration-300 hover:border-[#e5c37d] hover:bg-[#d4af6a] hover:text-[#09110e]"
          >
            Hubungi
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af6a]/30 text-[#e5c37d]"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#d4af6a]/15 bg-[#09110e]/95 px-6 py-4 space-y-3 text-sm">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 text-[#e6decb]/85 hover:text-[#e5c37d]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#kontak"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#d4af6a]/45 bg-[#d4af6a]/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#ebd096]"
          >
            Hubungi
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {/* Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-[#d4af6a]/10">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#b88d43] via-[#e5c37d] to-[#f4dcab] transition-[width] duration-150 ease-out"
        />
      </div>
    </header>
  );
}
