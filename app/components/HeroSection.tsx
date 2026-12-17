"use client";

import Image from "next/image";

type HeroSectionProps = {
  displayText: string;
};

export default function HeroSection({ displayText }: HeroSectionProps) {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="eyebrow">
          <span className="eyebrow-dot" />
          YOUR JOURNEY INTO SCIENCE STARTS HERE
        </div>

        <h1>
          Discover the
          <br />
          Science Behind
          <br />
          <span className="hero-animated-word">{displayText}</span>
        </h1>

        <p className="hero-description">
          Learning science should be an adventure. Explore simple explanations,
          interesting discoveries, chapter-wise notes and interactive learning
          resources.
        </p>

        <div className="hero-actions">
          <a href="#classes" className="primary-button">
            Explore Learning <span>↗</span>
          </a>

          <a
            href="https://www.youtube.com/@GULFOFSCIENCE-k7y"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            Watch on YouTube <span>▷</span>
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />

        {/* Floating Label 1 */}
        <div className="floating-note note-top note-one">
          <span>✦</span> CURIOUS MINDS
        </div>

        <Image
          src="/images/character/group.png"
          alt="Gulf of Science student character"
          width={750}
          height={850}
          priority
          className="hero-character"
        />

        {/* Floating Label 2 */}
        <div className="floating-note note-top note-two">
          <span>✦</span> STAY CURIOUS
        </div>

        {/* Floating Label 3 */}
        <div className="floating-note note-bottom note-three">
          <span>✦</span> BE INQUISITIVE
        </div>

        {/* Floating Label 4 */}
        <div className="floating-note note-bottom note-four">
          <span>✦</span> STAY INSPIRED
        </div>

        {/* Floating Label 5 */}
        <div className="floating-note note-top note-five">
          <span>✦</span> THINK BIG
        </div>
      </div>

      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <span>↓</span>
      </div>
    </section>
  );
}