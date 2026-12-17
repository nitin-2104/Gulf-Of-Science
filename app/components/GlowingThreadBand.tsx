"use client";

import type { ReactNode } from "react";

type GlowingThreadBandProps = {
  children: ReactNode;
  className?: string;
};

export default function GlowingThreadBand({
  children,
  className = "",
}: GlowingThreadBandProps) {
  return (
    <div className={`video-testimonials-band ${className}`.trim()}>
      {/* Background Glowing Thread & Bulbs */}
      <div className="glowing-thread-container" aria-hidden="true">
        <svg
          viewBox="-40 200 550 900"
          preserveAspectRatio="none"
          className="glowing-thread-svg"
        >
          <defs>
            <linearGradient id="threadGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffb84d" stopOpacity="0.35" />
              <stop offset="28%" stopColor="#d5b17b" stopOpacity="0.95" />
              <stop offset="62%" stopColor="#ffe1a8" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#f5f0e7" stopOpacity="0.7" />
            </linearGradient>

            <filter id="glow-heavy" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="7" result="blur1" />
              <feGaussianBlur stdDeviation="15" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="bulb-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Curve Thread: Video Left (-40, 230) -> Video Pass -> Comment Center (480, 660) -> Comment Right (1000, 840) */}
          <path
            d="M -40,230 C 140,210 230,360 320,520 C 385,635 430,660 480,660 C 590,660 760,730 1000,840"
            fill="none"
            stroke="url(#threadGold)"
            strokeWidth="2.5"
            filter="url(#glow-heavy)"
            className="main-thread"
          />

          {/* Dotted Accent Thread following the same curve */}
          <path
            d="M -40,240 C 148,220 238,370 328,530 C 392,645 436,670 486,670 C 596,670 766,740 1000,850"
            fill="none"
            stroke="#fff4dc"
            strokeWidth="1"
            strokeDasharray="4 8"
            opacity="0.55"
          />

          {/* Bulb 1 - Video left to mid curve around (155, 252) */}
          <g transform="translate(155, 252)">
            <g className="hanging-bulb bulb-sway-1">
              <line x1="0" y1="40" x2="0" y2="78" stroke="#d5b17b" strokeWidth="1.2" opacity="0.85" />
              <circle cx="0" cy="76" r="13" fill="rgba(255, 184, 77, 0.3)" filter="url(#bulb-glow)" />
              <circle cx="0" cy="76" r="8" fill="#ffe1a8" />
              <circle cx="0" cy="76" r="2.6" fill="#ffffff" />
            </g>
          </g>

          {/* Bulb 2 - Passing down through Video section around (315, 511) */}
          <g transform="translate(315, 511)">
            <g className="hanging-bulb bulb-sway-2">
              <line x1="0" y1="0" x2="0" y2="26" stroke="#d5b17b" strokeWidth="1.2" opacity="0.85" />
              <circle cx="0" cy="33" r="13" fill="rgba(255, 184, 77, 0.35)" filter="url(#bulb-glow)" />
              <circle cx="0" cy="33" r="7.5" fill="#ffe6b3" />
              <circle cx="0" cy="33" r="2.6" fill="#ffffff" />
            </g>
          </g>

          {/* Bulb 3 - Near Comment Center around (480, 660) */}
          <g transform="translate(480, 660)">
            <g className="hanging-bulb bulb-sway-3">
              <line x1="0" y1="0" x2="0" y2="52" stroke="#d5b17b" strokeWidth="1.2" opacity="0.85" />
              <circle cx="0" cy="60" r="15" fill="rgba(255, 184, 77, 0.3)" filter="url(#bulb-glow)" />
              <path d="M-6,52 L6,52 L4,57 L-4,57 Z" fill="#b38a4c" />
              <circle cx="0" cy="61" r="6.5" fill="#ffe1a8" />
              <circle cx="0" cy="61" r="2.3" fill="#ffffff" />
            </g>
          </g>

          {/* Bulb 4 - Sweeping toward Comment Right around (770, 735) */}
          <g transform="translate(770, 735)">
            <g className="hanging-bulb bulb-sway-4">
              <line x1="0" y1="0" x2="0" y2="58" stroke="#d5b17b" strokeWidth="1.2" opacity="0.85" />
              <circle cx="0" cy="67" r="18" fill="rgba(255, 184, 77, 0.36)" filter="url(#bulb-glow)" />
              <path d="M-6.5,58 L6.5,58 L4.5,64 L-4.5,64 Z" fill="#b38a4c" />
              <circle cx="0" cy="68" r="8" fill="#ffe6b3" />
              <circle cx="0" cy="68" r="2.8" fill="#ffffff" />
            </g>
          </g>
        </svg>
      </div>

      {/* Foreground Sections (Video, Testimonials, Footer, etc.) */}
      {children}
    </div>
  );
}