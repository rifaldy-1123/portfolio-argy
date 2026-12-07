import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-[#d4af6a]/15 py-8 text-center text-xs text-[#cbb892]/70">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Argy Akbar Firgiansyah, S.Pd.</p>
        <p className="font-classical italic text-sm text-[#e5c37d]/85">
          Classical Music · Simple &amp; Elegant
        </p>
      </div>
    </footer>
  );
}
