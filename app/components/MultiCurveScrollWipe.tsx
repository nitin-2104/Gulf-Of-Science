"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type WaterCurveScrollWipeProps = {
  children: ReactNode;
};

function buildWaterWavePath(
  progress: number,
  startY: number,
  riseDistance: number,
  ampScale: number,
  phase: number,
  viewHeight = 460
): string {
  const width = 1440;
  const steps = 40;
  const currentBaseY = startY - progress * riseDistance;
  const points: string[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = t * width;

    // Bottom-left se surge + left-to-right water ripples
    const leftSurge = (1 - t) * (65 - progress * 45);
    const ripple1 =
      Math.sin(t * Math.PI * 4 + phase + progress * 2.5) * 18 * ampScale;
    const ripple2 =
      Math.cos(t * Math.PI * 7 - phase * 0.8 + progress * 3.4) * 9 * ampScale;
    const ripple3 =
      Math.sin(t * Math.PI * 11 + progress * 4.2) * 4 * ampScale;

    const y = Math.max(
      14,
      Math.min(
        viewHeight - 10,
        currentBaseY + leftSurge + ripple1 + ripple2 + ripple3
      )
    );

    points.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }

  return `${points.join(" ")} L ${width} ${viewHeight} L 0 ${viewHeight} Z`;
}

export default function WaterCurveScrollWipe({
  children,
}: WaterCurveScrollWipeProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateScrollProgress = () => {
      const el = hostRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      const start = vh * 0.95;
      const end = vh * 0.15;
      const raw = (start - rect.top) / (start - end);
      setProgress(Math.max(0, Math.min(1, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollProgress);
    };

    updateScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const backWave = buildWaterWavePath(progress, 260, 220, 1.25, 0.5, 460);
  const midWave = buildWaterWavePath(progress, 295, 235, 1.0, 1.9, 460);
  const frontWave = buildWaterWavePath(progress, 325, 250, 0.85, 3.2, 460);

  return (
    <div ref={hostRef} className="water-flow-wrapper">
      <svg
        className="water-flow-svg"
        viewBox="0 0 1440 460"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Layer 1: Soft gold-tinted back water wave */}
        <path d={backWave} fill="rgba(213, 177, 123, 0.22)" />

        {/* Layer 2: Mid navy ripple wave */}
        <path d={midWave} fill="#20384b" />

        {/* Layer 3: Main #172d40 water wave */}
        <path d={frontWave} fill="#172d40" />
      </svg>

      {/* ScienceScrollSection stays undisturbed */}
      <div className="water-flow-section">{children}</div>
    </div>
  );
}