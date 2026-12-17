"use client";

import Image from "next/image";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MultiCurveScrollWipe from "./components/MultiCurveScrollWipe";
import ScienceScrollSection from "./components/ScienceScrollSection";
import VideoSection from "./components/VideoSection";
import ResourcesRopeSection from "./components/ResourcesRopeSection";
import ClassesSection from "./components/ClassesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import { useEffect, useRef, useState } from "react";

const YOUTUBE = "https://www.youtube.com/@GULFOFSCIENCE-k7y";

// Animated hero words
const animatedWords = [
  "Everything.",
  "Everywhere.",
  "Anywhere.",
  "Anything.",
  "Everyone.",
];


const resources = [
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

const testimonialsRowOne = [
  {
    initial: "P",
    name: "Parth Gupta",
    role: "Class 8 Student",
    rating: "4.9",
    comment:
      "Learning at Gulf of Science has been an amazing experience! The visual explanations make every NCERT chapter crystal clear.",
    altAvatar: false,
  },
  {
    initial: "M",
    name: "Mohd Siraj",
    role: "Class 7 Student",
    rating: "4.8",
    comment:
      "I had a great experience studying here. The chapter notes and video lessons are super easy to follow before exams.",
    altAvatar: true,
  },
  {
    initial: "A",
    name: "Ananya Verma",
    role: "Science Enthusiast",
    rating: "5.0",
    comment:
      "Gulf of Science makes complex physics and chemistry concepts feel like real-world stories instead of boring memorization.",
    altAvatar: false,
  },
  {
    initial: "R",
    name: "Rohan Sharma",
    role: "Class 8 Student",
    rating: "4.7",
    comment:
      "The worksheets and online quizzes helped me boost my science score in just a few weeks. Truly the best study library!",
    altAvatar: true,
  },
];

const testimonialsRowTwo = [
  {
    initial: "P",
    name: "Pragati Nayak",
    role: "Class 7 Student",
    rating: "4.8",
    comment:
      "This platform is not just study material—it sparks real curiosity. Every video leaves me excited to explore the next topic.",
    altAvatar: false,
  },
  {
    initial: "S",
    name: "Samarth Jain",
    role: "Young Explorer",
    rating: "4.9",
    comment:
      "Really an amazing place to learn scientific concepts and everyday facts. Every curious student should check out the PDF library.",
    altAvatar: true,
  },
  {
    initial: "K",
    name: "Kavya Nair",
    role: "Class 8 Student",
    rating: "5.0",
    comment:
      "The step-by-step experiments and clean chapter notes saved me so much revision time during finals. Highly recommended!",
    altAvatar: false,
  },
  {
    initial: "D",
    name: "Devendra Singh",
    role: "Parent & Mentor",
    rating: "4.8",
    comment:
      "Simple language, thoughtful visuals, and structured NCERT practice. It builds genuine scientific thinking in students.",
    altAvatar: true,
  },
];

// WAVE LINES (animated canvas, used above the footer wordmark)
const WAVE_COLORS = ["#5b8cff", "#4fe3c8", "#d5b17b", "#f5f0e7"];

type WaveProps = {
  colors?: string[];
  lines?: number;
  amplitude?: number;
  centerY?: number;
  className?: string;
};

function WaveLines({
  colors = WAVE_COLORS,
  lines = 6,
  amplitude = 0.16,
  centerY = 0.5,
  className = "",
}: WaveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let t = 0;

    const mouse = { x: 0.5, y: 0.5, ax: 0.5, ay: 0.5 };

    const cfg = Array.from({ length: lines }, (_, i) => ({
      freq: 1.1 + i * 0.35,
      phase: i * 1.7,
      speed: 0.45 + (i % 3) * 0.18,
      amp: 0.55 + (i / lines) * 0.45,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      mouse.ax += (mouse.x - mouse.ax) * 0.06;
      mouse.ay += (mouse.y - mouse.ay) * 0.06;

      const cy = h * centerY;
      const strength = 0.55 + Math.abs(mouse.ay - 0.5) * 1.6;
      const centre = 0.5 + (mouse.ax - 0.5) * 0.25;
      const width = 0.2;

      const grad = ctx.createLinearGradient(0, 0, w, 0);
      colors.forEach((c, i) =>
        grad.addColorStop(i / Math.max(colors.length - 1, 1), c)
      );

      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      ctx.strokeStyle = grad;

      const steps = Math.max(120, Math.floor(w / 6));

      cfg.forEach((c, li) => {
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const d = (u - centre) / width;
          const env = Math.exp(-d * d);
          const y =
            cy +
            Math.sin(u * Math.PI * 2 * c.freq + c.phase + t * c.speed) *
              env *
              h *
              amplitude *
              c.amp *
              strength;
          const x = u * w;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.globalAlpha = 0.55 + (li / lines) * 0.45;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (visible) {
        t += 0.016;
        draw();
      }
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      mouse.y = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    if (reduce) {
      draw();
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, [colors, lines, amplitude, centerY]);

  return (
    <canvas
      ref={canvasRef}
      className={`wave-canvas ${className}`}
      aria-hidden="true"
    />
  );
}

export default function Home() {
  // HERO TYPEWRITER ANIMATION
  const [wordIndex, setWordIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = animatedWords[wordIndex];

    let delay = isDeleting ? 50 : 100;

    // Pause when the complete word appears
    if (!isDeleting && displayText === currentWord) {
      delay = 1500;
    }

    // Small pause before typing the next word
    if (isDeleting && displayText === "") {
      delay = 300;
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < currentWord.length) {
          setDisplayText(
            currentWord.slice(0, displayText.length + 1)
          );
        } else {
          setIsDeleting(true);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setWordIndex(
            (prev) => (prev + 1) % animatedWords.length
          );
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  // HERO → INTRO 3D SCROLL EFFECT
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stackRef.current;
    if (!el) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    let ticking = false;

    const update = () => {
      const hero = el.querySelector<HTMLElement>(".hero");
      if (!hero) return;

      const start = el.getBoundingClientRect().top + window.scrollY;
      const distance = hero.offsetHeight;
      const p = Math.min(
        Math.max((window.scrollY - start) / distance, 0),
        1
      );

      el.style.setProperty("--p", p.toFixed(3));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  // SHORTS BOX SCROLL MOTION (--shorts-p from 0 to 1)
  const shortsVisualRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = shortsVisualRef.current;
    if (!el) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      el.style.setProperty("--shorts-p", "1");
      return;
    }

    let frameId = 0;

    const updateScrollMotion = () => {
      frameId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const raw = (vh - rect.top) / (vh * 0.85);
      const progress = Math.max(0, Math.min(1, raw));
      el.style.setProperty("--shorts-p", progress.toFixed(4));
    };

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateScrollMotion);
      }
    };

    updateScrollMotion();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // FOOTER CURSOR GLOW
  const markRef = useRef<HTMLDivElement>(null);

  const onMarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = markRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    el.style.setProperty("--glow", "1");
  };

  const onMarkLeave = () => {
    markRef.current?.style.setProperty("--glow", "0");
  };
  /* footer cursor end */

  return (
    <main>
      {/* ...Cursor Sections... */}
        <CustomCursor />
      
      {/* ...Navbar Sections... */}
        <Navbar />
      
      {/* ...Hero Sections... */}
        <HeroSection displayText={displayText} />

      {/* 2. BOTTOM-LEFT MULTI-CURVE WIPE + SCIENCE SCROLL SECTION */}
        <MultiCurveScrollWipe>
            {/* SCIENCE SCROLL EXPERIENCE */}
            <ScienceScrollSection />
        </MultiCurveScrollWipe>

      {/* ...Class Sections... */}
        <ClassesSection teacherSrc="/images/character/teacher.png" />         
          
      {/* ...Resources Sections... */}
        <ResourcesRopeSection resources={resources} characterSrc="/images/character/teacher.png"/>
  

      {/* VIDEO & TESTIMONIALS UNIFIED BAND WITH GLOWING THREAD */}
      <div className="video-testimonials-band">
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

          {/* ...Cursor Sections... */}
            <VideoSection />



          <div className="testimonials-footer-band">
          <TestimonialsSection
            rowOne={testimonialsRowOne}
            rowTwo={testimonialsRowTwo}
          />

            


          {/* FOOTER */}
          <footer className="gf">
            {/* Animated wave lines above the wordmark */}
            <div className="gf-wave">
              <WaveLines amplitude={0.3} />
            </div>

            {/* Giant wordmark: outline + glow that follows the cursor */}
            <div
              className="gf-mark"
              ref={markRef}
              onMouseMove={onMarkMove}
              onMouseLeave={onMarkLeave}
            >
              <span className="gf-word gf-word--outline" aria-hidden="true">
                Gulf of Science
              </span>
              <span className="gf-word gf-word--glow" aria-hidden="true">
                Gulf of Science
              </span>
              <span className="sr-only" style={{ position: "absolute", left: -9999 }}>
                Gulf of Science
              </span>
            </div>

            <div className="gf-body">
              {/* Brand + socials */}
              <div className="gf-brand">
                <a href="" aria-label="Gulf of Science home">
                  <Image
                    src="/images/logo/gulf-logo1.png"
                    alt="Gulf of Science logo"
                    width={64}
                    height={64}
                  />
                </a>

                <div className="gf-social">
                  <a href={YOUTUBE} target="_blank" rel="noreferrer" aria-label="YouTube">
                    <svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>
                  </a>
                  {/* TODO: put your real Instagram link */}
                  <a href="https://www.instagram.com/gulf_of_science?dmpr=MnlvdjYzY3A1bXNr" aria-label="Instagram">
                    <svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7C8.3 24 8.7 24 12 24s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>
                  </a>
                  {/* TODO: put your real X / Twitter link */}
                  <a href="#" aria-label="X">
                    <svg viewBox="0 0 24 24"><path d="M18.9 1.2h3.7l-8 9.2 9.4 12.4h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L.1 1.2h7.6l5.2 6.9 6-6.9zm-1.3 19.4h2L6.5 3.3H4.3l13.3 17.3z"/></svg>
                  </a>
                </div>
              </div>

              {/* Explore */}
              <div className="gf-col">
                <h4>Explore</h4>
                <a href="">Home</a>
                <a href="#classes">Classes</a>
                <a href="#videos">Videos</a>
                <a href="/about">Testimonial</a>
              </div>

              {/* Resources */}
              <div className="gf-col">
                <h4>Resources</h4>
                <a href="/notes">Chapter Notes</a>
                <a href="/resources">PDF Library</a>
                <a href="/worksheets">Worksheets</a>
                <a href="/quizzes">Online Quizzes</a>
              </div>

              {/* Contact */}
              <div className="gf-col">
                <h4>Contact</h4>
                {/* TODO: replace with your real email */}
                <a href="mailto:hello@example.com" className="gf-strong">
                  gulfofscience@gmail.com
                </a>
                <a href={YOUTUBE} target="_blank" rel="noreferrer">
                  YouTube · @GULFOFSCIENCE
                </a>
                <p>Making science simple, one discovery at a time.</p>
              </div>
            </div>

            <div className="gf-bottom">
              <span>© 2026 GULF OF SCIENCE. All rights reserved.</span>
              <span>✳ BUILT FOR CURIOUS MINDS ✳</span>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}