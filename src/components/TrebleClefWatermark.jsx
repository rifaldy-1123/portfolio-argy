import React from "react";

export default function TrebleClefWatermark({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none animate-float-slow ${className}`}
    >
      <svg
        viewBox="0 0 260 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto drop-shadow-[0_0_32px_rgba(212,175,106,0.14)]"
      >
        <defs>
          <linearGradient
            id="fullScreenClefGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#f5dca4" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#d4af6a" stopOpacity="0.20" />
            <stop offset="100%" stopColor="#9c7938" stopOpacity="0.07" />
          </linearGradient>
        </defs>

        {/* Batang utama & kait bawah kunci G */}
        <path
          d="M148 42C124 68 118 110 130 166L164 424C168 458 146 488 114 494C84 500 60 478 60 448C60 423 80 405 104 405C127 405 143 422 143 445C143 459 136 470 125 475"
          stroke="url(#fullScreenClefGrad)"
          strokeWidth="9.5"
          strokeLinecap="round"
        />

        {/* Lingkaran perut kunci G */}
        <path
          d="M130 166C182 194 208 235 200 280C192 326 142 356 94 348C51 340 27 301 35 256C44 204 101 172 154 198C192 216 210 255 201 295C192 337 150 366 107 362"
          stroke="url(#fullScreenClefGrad)"
          strokeWidth="9.5"
          strokeLinecap="round"
        />

        {/* Lengkungan puncak atas */}
        <path
          d="M148 42C168 65 171 98 154 128C140 152 132 173 135 200"
          stroke="url(#fullScreenClefGrad)"
          strokeWidth="8"
          strokeLinecap="round"
        />

        {/* Titik aksen di pangkal bawah */}
        <circle cx="103" cy="447" r="8" fill="url(#fullScreenClefGrad)" />
      </svg>
    </div>
  );
}
