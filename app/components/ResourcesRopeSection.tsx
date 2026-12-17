"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";

export type ResourceItem = {
  icon: string;
  title: string;
  description: string;
  link: string;
};

type ResourcesRopeSectionProps = {
  resources?: ResourceItem[];
  characterSrc?: string;
};

type Point = { x: number; y: number };

const DEFAULT_RESOURCES: ResourceItem[] = [
  {
    icon: "01",
    title: "Chapter Notes",
    description: "Easy-to-understand notes for every chapter.",
    link: "/notes",
  },
  {
    icon: "02",
    title: "PDF Library",
    description: "Download study material whenever you need.",
    link: "/resources",
  },
  {
    icon: "03",
    title: "Worksheets",
    description: "Practice questions to strengthen your learning.",
    link: "/worksheets",
  },
  {
    icon: "04",
    title: "Online Quizzes",
    description: "Test your knowledge and improve your scores.",
    link: "/quizzes",
  },
];

function lerp(start: number, end: number, factor: number) {
  return start + (end - start) * factor;
}

export default function ResourcesRopeSection({
  resources = DEFAULT_RESOURCES,
  characterSrc = "/images/character/teacher-pull.png",
}: ResourcesRopeSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const charBoxRef = useRef<HTMLDivElement | null>(null);
  const eyeletRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const mainRopeRef = useRef<SVGPathElement | null>(null);
  const mainDashRef = useRef<SVGPathElement | null>(null);
  const branchRefs = useRef<(SVGPathElement | null)[]>([]);
  const knotGroupRef = useRef<SVGGElement | null>(null);

  const anchorsRef = useRef<{
    width: number;
    height: number;
    hand: Point;
    eyelets: Point[];
  }>({
    width: 1440,
    height: 780,
    hand: { x: 240, y: 580 },
    eyelets: [
      { x: 740, y: 360 },
      { x: 1090, y: 360 },
      { x: 740, y: 610 },
      { x: 1090, y: 610 },
    ],
  });

  const motionStateRef = useRef({
    targetP: 0,
    smoothP: 0,
    rafId: 0,
  });

  const list = resources && resources.length > 0 ? resources : DEFAULT_RESOURCES;

  const measureAnchors = useCallback(() => {
    const sectionEl = sectionRef.current;
    const svgEl = svgRef.current;
    if (!sectionEl || !svgEl) return;

    const secRect = sectionEl.getBoundingClientRect();
    const svgRect = svgEl.getBoundingClientRect();
    if (svgRect.width <= 0 || svgRect.height <= 0) return;

    const width = Math.max(320, Math.round(secRect.width));
    const height = Math.max(320, Math.round(secRect.height));
    svgEl.setAttribute("viewBox", `0 0 ${width} ${height}`);

    let hand = anchorsRef.current.hand;
    if (charBoxRef.current) {
      const cRect = charBoxRef.current.getBoundingClientRect();
      hand = {
        x: cRect.left - svgRect.left + cRect.width * 0.52,
        y: cRect.top - svgRect.top + cRect.height * 0.35,
      };
    }

    const eyelets = [0, 1, 2, 3].map((idx) => {
      const el = eyeletRefs.current[idx];
      if (!el) {
        return {
          x: svgRect.width * (idx % 2 === 0 ? 0.54 : 0.78),
          y: svgRect.height * (idx < 2 ? 0.45 : 0.78),
        };
      }
      const r = el.getBoundingClientRect();
      return {
        x: r.left - svgRect.left + r.width / 2,
        y: r.top - svgRect.top + r.height / 2,
      };
    });

    anchorsRef.current = { width, height, hand, eyelets };
  }, []);

  const renderRopeFrame = useCallback((p: number) => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    sectionEl.style.setProperty("--pull-p", p.toFixed(4));
    sectionEl.dataset.pullActive = p > 0.01 ? "true" : "false";

    const { hand, eyelets } = anchorsRef.current;
    const avgX =
      eyelets.reduce((sum, pt) => sum + pt.x, 0) / Math.max(1, eyelets.length);
    const avgY =
      eyelets.reduce((sum, pt) => sum + pt.y, 0) / Math.max(1, eyelets.length);

    const knotX = hand.x + (avgX - hand.x) * 0.34;
    const knotY = hand.y + (avgY - hand.y) * 0.22;

    const slack = (1 - p) * 92;

    const mainCtrlX = (hand.x + knotX) / 2;
    const mainCtrlY = (hand.y + knotY) / 2 + slack * 0.42;
    const mainD = `M ${hand.x.toFixed(1)},${hand.y.toFixed(
      1
    )} Q ${mainCtrlX.toFixed(1)},${mainCtrlY.toFixed(1)} ${knotX.toFixed(
      1
    )},${knotY.toFixed(1)}`;

    if (mainRopeRef.current) mainRopeRef.current.setAttribute("d", mainD);
    if (mainDashRef.current) mainDashRef.current.setAttribute("d", mainD);

    eyelets.forEach((endPt, idx) => {
      const branchEl = branchRefs.current[idx];
      if (!branchEl) return;

      const isTop = endPt.y < knotY;
      const cp1X = knotX + (endPt.x - knotX) * 0.32;
      const cp1Y = knotY + (isTop ? -24 - slack : 24 + slack);
      const cp2X = knotX + (endPt.x - knotX) * 0.72;
      const cp2Y = endPt.y + (isTop ? -12 - slack * 0.45 : 12 + slack * 0.45);

      const d = `M ${knotX.toFixed(1)},${knotY.toFixed(1)} C ${cp1X.toFixed(
        1
      )},${cp1Y.toFixed(1)} ${cp2X.toFixed(1)},${cp2Y.toFixed(
        1
      )} ${endPt.x.toFixed(1)},${endPt.y.toFixed(1)}`;
      branchEl.setAttribute("d", d);
    });

    if (knotGroupRef.current) {
      knotGroupRef.current.setAttribute(
        "transform",
        `translate(${knotX.toFixed(1)}, ${knotY.toFixed(1)})`
      );
    }
  }, []);

  useEffect(() => {
    const trackEl = trackRef.current;
    const sectionEl = sectionRef.current;
    if (!trackEl || !sectionEl) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    measureAnchors();

    if (reduce) {
      motionStateRef.current.targetP = 1;
      motionStateRef.current.smoothP = 1;
      renderRopeFrame(1);
      return;
    }

    // Starts pulling once user reaches roughly halfway into the section, then completes across the sticky track
    const computeTargetProgress = () => {
      const trackRect = trackEl.getBoundingClientRect();
      const secRect = sectionEl.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollableDistance = Math.max(1, trackRect.height - secRect.height);
      const halfStartOffset = Math.min(
        scrollableDistance * 0.35,
        Math.max(0, vh * 0.5 - secRect.height * 0.35)
      );
      const traveledInsideTrack = -trackRect.top - halfStartOffset;
      const effectiveSpan = Math.max(1, scrollableDistance - halfStartOffset);
      const raw = traveledInsideTrack / effectiveSpan;
      motionStateRef.current.targetP = Math.max(0, Math.min(1, raw));
    };

    const tick = () => {
      const state = motionStateRef.current;
      state.smoothP = lerp(state.smoothP, state.targetP, 0.16);
      if (Math.abs(state.targetP - state.smoothP) < 0.0005) {
        state.smoothP = state.targetP;
      }

      measureAnchors();
      renderRopeFrame(state.smoothP);

      state.rafId = window.requestAnimationFrame(tick);
    };

    const onScrollOrResize = () => {
      computeTargetProgress();
      measureAnchors();
    };

    computeTargetProgress();
    renderRopeFrame(motionStateRef.current.smoothP);
    motionStateRef.current.rafId = window.requestAnimationFrame(tick);

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    const resizeObserver = new ResizeObserver(onScrollOrResize);
    resizeObserver.observe(trackEl);
    resizeObserver.observe(sectionEl);

    return () => {
      if (motionStateRef.current.rafId) {
        window.cancelAnimationFrame(motionStateRef.current.rafId);
      }
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      resizeObserver.disconnect();
    };
  }, [measureAnchors, renderRopeFrame]);

  return (
    <div className="resources-scroll-track" ref={trackRef}>
      <section
        className="resources-section resources-rope-enabled"
        id="resources"
        ref={sectionRef}
        data-pull-active="false"
      >
        {/* Subtle 2nd-Image Style Science & Sparkle Backdrop */}
        <div className="resources-bg-backdrop" aria-hidden="true">
          <svg
            viewBox="0 0 1440 820"
            preserveAspectRatio="none"
            className="resources-bg-svg"
          >
            <defs>
              <radialGradient id="resCardAura" cx="68%" cy="54%" r="36%">
                <stop offset="0%" stopColor="rgba(255, 224, 163, 0.14)" />
                <stop offset="55%" stopColor="rgba(213, 177, 123, 0.05)" />
                <stop offset="100%" stopColor="rgba(19, 38, 55, 0)" />
              </radialGradient>
            </defs>

            {/* Soft Warm Aura Behind Cards & Right Edge */}
            <rect x="0" y="0" width="1440" height="820" fill="url(#resCardAura)" />

            {/* Top-Left & Bottom-Left Subtle Molecular Structures */}
            <g stroke="rgba(165, 198, 224, 0.12)" strokeWidth="1.5" fill="none">
              <circle cx="430" cy="105" r="5" fill="rgba(165, 198, 224, 0.14)" />
              <circle cx="478" cy="82" r="4" />
              <circle cx="505" cy="128" r="7" fill="rgba(165, 198, 224, 0.14)" />
              <line x1="435" y1="103" x2="474" y2="84" />
              <line x1="481" y1="85" x2="500" y2="122" />

              <circle cx="52" cy="595" r="5" />
              <circle cx="96" cy="568" r="4" fill="rgba(165, 198, 224, 0.14)" />
              <circle cx="122" cy="612" r="5" />
              <line x1="57" y1="592" x2="92" y2="570" />
              <line x1="99" y1="571" x2="118" y2="607" />
            </g>

            {/* Top-Right & Bottom-Right Subtle Graph & Wave Lines */}
            <g stroke="rgba(165, 198, 224, 0.13)" strokeWidth="1.4" fill="none">
              <line x1="1120" y1="35" x2="1120" y2="215" />
              <line x1="1120" y1="215" x2="1395" y2="215" />
              <path d="M 1120,175 Q 1190,120 1255,155 T 1390,95" strokeWidth="2" />
              <path d="M 1120,190 Q 1205,155 1275,172 T 1390,145" strokeDasharray="4 4" />

              <line x1="1045" y1="670" x2="1045" y2="785" />
              <line x1="1045" y1="785" x2="1365" y2="785" />
              <path d="M 1045,755 Q 1125,715 1195,745 T 1355,705" strokeWidth="1.8" />
            </g>

            {/* Subtle Golden Sparkles */}
            <g fill="#ffe2a8">
              <circle cx="1315" cy="335" r="2.2" opacity="0.55" />
              <circle cx="1352" cy="382" r="1.6" opacity="0.45" />
              <circle cx="1295" cy="425" r="2" opacity="0.4" />
              <circle cx="885" cy="685" r="1.8" opacity="0.45" />
              <circle cx="932" cy="705" r="2.4" opacity="0.5" />
              <circle cx="1338" cy="595" r="2" opacity="0.45" />
            </g>
          </svg>
        </div>

        {/* Smooth Dynamic Rope SVG Layer */}
        <div className="resources-rope-layer" aria-hidden="true">
          <svg ref={svgRef} className="resources-rope-svg">
            <defs>
              <linearGradient id="resRopeGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#c89d5c" />
                <stop offset="50%" stopColor="#ffe3ad" />
                <stop offset="100%" stopColor="#d5b17b" />
              </linearGradient>

              <filter
                id="resKnotGlow"
                x="-70%"
                y="-70%"
                width="240%"
                height="240%"
              >
                <feGaussianBlur stdDeviation="9" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              ref={mainRopeRef}
              d="M 240,580 Q 340,570 440,560"
              fill="none"
              stroke="url(#resRopeGold)"
              strokeWidth="5.5"
              strokeLinecap="round"
              className="res-rope-main"
            />
            <path
              ref={mainDashRef}
              d="M 240,580 Q 340,570 440,560"
              fill="none"
              stroke="#593f1c"
              strokeWidth="1.8"
              strokeDasharray="6 6"
              opacity="0.65"
            />

            {[0, 1, 2, 3].map((idx) => (
              <path
                key={idx}
                ref={(el) => {
                  branchRefs.current[idx] = el;
                }}
                d="M 440,560 C 560,520 650,420 740,360"
                fill="none"
                stroke="url(#resRopeGold)"
                strokeWidth="3.8"
                strokeLinecap="round"
                className="res-rope-branch"
              />
            ))}

            <g
              ref={knotGroupRef}
              transform="translate(440, 560)"
              filter="url(#resKnotGlow)"
            >
              <circle cx="0" cy="0" r="13" fill="rgba(255, 226, 168, 0.32)" />
              <ellipse
                cx="0"
                cy="0"
                rx="10"
                ry="7.5"
                transform="rotate(-12)"
                fill="#e4c188"
                stroke="#7c5927"
                strokeWidth="1.4"
              />
              <ellipse
                cx="2"
                cy="-1"
                rx="6.5"
                ry="4.5"
                transform="rotate(18)"
                fill="#ffe9be"
              />
            </g>
          </svg>
        </div>

        {/* Left Column: Intro + Standing Character */}
        <div className="resources-left-col">
          <div className="resources-intro">
            <div className="section-kicker">YOUR DIGITAL STUDY LIBRARY</div>

            <h2>
              Knowledge,
              <br />
              <span>at your fingertips.</span>
            </h2>

            <p>
              Everything you need to study smarter. Find notes, download PDFs,
              practice questions and prepare confidently for your exams.
            </p>

            <a href="/notes" className="primary-button">
              Explore Resources <span>↗</span>
            </a>
          </div>

            <div className="resources-character-box" ref={charBoxRef}>
            <Image
                src="/images/character/teacher-pull.png"
                alt="Female teacher pulling resource cards with a rope"
                width={340}
                height={540}
                className="resources-character-img"
            />
            <span className="resources-ground-shadow" aria-hidden="true" />
            </div>        
        </div>

        {/* Right Column: 4 Resource Cards Pulled Together */}
        <div className="resource-grid">
          {list.map((resource, idx) => (
            <a
              href={resource.link}
              className="resource-card"
              key={resource.title}
            >
              <span
                className="resource-eyelet"
                aria-hidden="true"
                ref={(el) => {
                  eyeletRefs.current[idx] = el;
                }}
              />

              <span className="resource-number">{resource.icon}</span>

              <span className="resource-arrow">↗</span>

              <h3>{resource.title}</h3>
              <p>{resource.description}</p>

              <span className="resource-link">EXPLORE MORE →</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}