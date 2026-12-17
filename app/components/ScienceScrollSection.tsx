
"use client";

import { useEffect, useRef, useState } from "react";

export default function ScienceScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        if (!sectionRef.current) return;

        const rect = sectionRef.current.getBoundingClientRect();
        const distance = rect.height - window.innerHeight;

        const value =
          distance > 0
            ? Math.min(1, Math.max(0, -rect.top / distance))
            : 0;

        setProgress(value);
      });
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    updateScroll();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  // Topic animation: fade in, stay visible, then fade out

const getTopicStyle = (
  start: number,
  fadeOutStart: number,
  end: number
) => {
  const fadeIn = Math.min(1, Math.max(0, (progress - start) / 0.04));
  const fadeOut = Math.min(1, Math.max(0, (end - progress) / 0.04));

  const opacity = fadeIn * fadeOut;
<section className="hero"></section>
  const movement = (1 - fadeIn) * 35;

  return {
    opacity,
    width: "320px",
    transform: `translate3d(0, calc(-50% + ${movement}px), 0)`,
    pointerEvents: "none" as const,
  };
};

const physicsStyle = getTopicStyle(0.05, 0.20, 0.27);
const chemistryStyle = getTopicStyle(0.27, 0.42, 0.52);
const biologyStyle = getTopicStyle(0.52, 0.67, 0.77);
const astronomyStyle = getTopicStyle(0.77, 1.00, 1.01);

  // Scroll counter
  const activeTopic =
    progress < 0.27 ? 0 :
    progress < 0.52 ? 1 :
    progress < 0.77 ? 2 : 3;

  return (
    <section className="science-scroll-section" ref={sectionRef}>
      <div className="science-scroll-sticky">

        {/* Heading */}
        <div className="science-scroll-heading">
          <span>✦ THE SCIENCE OF EVERYTHING</span>

          <h2>
            Making science

            <br />
            <em>simple for everyone.</em>
          </h2>

        </div>

        <div className="science-scroll-stage">

          {/* Central moving object */}
          <div
            className="science-big-object"
            style={{
              transform: `translate(-50%, -50%) translate3d(0, ${70 - progress * 60}px, 0) rotate(${progress * 220}deg) scale(${0.78 + progress * 0.22})`,
            }}
          >
            <div className="science-object-glow" />

            <div className="science-object-core">
              <div className="science-core-light" />
              <div className="science-core-shadow" />
            </div>

            {/* Independently rotating rings */}
            <div
              className="science-object-ring ring-a"
              style={{
                transform: `rotateX(6deg) rotateZ(${progress * 220}deg)`,
              }}
            />

            <div
              className="science-object-ring ring-b"
              style={{
                transform: `rotateY(6deg) rotateZ(${-progress * 540}deg)`,
              }}
            />

            <div
              className="science-object-ring ring-c"
              style={{
                transform: `rotateX(6deg) rotateY(35deg) rotateZ(${progress * 600}deg)`,
              }}
            />

            <span className="science-object-dot dot-a" />
            <span className="science-object-dot dot-b" />
            <span className="science-object-dot dot-c" />
          </div>

          {/* 01 - PHYSICS */}
          <div
            className="science-topic topic-left"
            style={physicsStyle}
          >
            <span>01 / SPARK</span>
            <strong>Ignite Curiosity</strong>
            <small>Motion • Forces • Matter</small>
          </div>

          {/* 02 - CHEMISTRY */}
          <div
            className="science-topic topic-right"
            style={chemistryStyle}
          >
            <span>02 / DISCOVER</span>
            <strong>Experiment</strong>
            <small>Atoms • Molecules • Reactions</small>
          </div>

          {/* 03 - BIOLOGY */}
          <div
            className="science-topic topic-left-bottom"
            style={biologyStyle}
          >
            <span>03 / GROW</span>
            <strong>Explore Life</strong>
            <small>Cells • Organisms • Nature</small>
          </div>

          {/* 04 - ASTRONOMY */}
          <div
            className="science-topic topic-right-bottom"
            style={astronomyStyle}
          >
            <span>04 / REACH</span>
            <strong>Beyond the Stars</strong>
            <small>Stars • Planets • Galaxies</small>
          </div>

          {/* Counter */}
          <div className="science-scroll-counter">
            <strong>0{activeTopic + 1}</strong>
            <span> / 04</span>
          </div>

        </div>

        {/* Bottom navigation */}
        <div className="science-scroll-bottom">
          <span>OBSERVE</span>
          <span className="science-bottom-line" />
          <span>QUESTION</span>
          <span className="science-bottom-line" />
          <span>DISCOVER ↓</span>
        </div>

      </div>
    </section>
  );
}
