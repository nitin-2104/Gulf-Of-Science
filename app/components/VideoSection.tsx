"use client";

import { useRef } from "react";
import Image from "next/image";

type ShortItem = {
  id: number;
  title: string;
  views: string;
  image: string;
  href: string;
};

const SHORTS_ITEMS: ShortItem[] = [
  {
    id: 1,
    title: "World of Metals & Non-Metals",
    views: "30K views",
    image: "/images/shorts/site4.jpeg",
    href: "https://www.youtube.com/@GULFOFSCIENCE-k7y/shorts",
  },
  {
    id: 2,
    title: "Adolescence: Begin the Journey",
    views: "27K views",
    image: "/images/shorts/site2.jpeg",
    href: "https://www.youtube.com/@GULFOFSCIENCE-k7y/shorts",
  },
  {
    id: 3,
    title: "Adolescence: Busting the Myths",
    views: "27K views",
    image: "/images/shorts/site3.jpeg",
    href: "https://www.youtube.com/@GULFOFSCIENCE-k7y/shorts",
  },
  {
    id: 4,
    title: "Acids, Bases & Neutrals",
    views: "65K views",
    image: "/images/shorts/site5.jpeg",
    href: "https://www.youtube.com/@GULFOFSCIENCE-k7y/shorts",
  },
];

export default function VideoSection() {
  const shortsVisualRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="video-section" id="videos">
      <div className="video-copy">
        <div className="section-kicker">LEARN THROUGH VISUALS</div>

        <h2>
          Science is
          <br />
          better when
          <br />
          <span>you see it.</span>
        </h2>

        <p>
          Watch educational lessons, explore scientific concepts and learn with
          GULF OF SCIENCE on YouTube.
        </p>

        <a
          href="https://www.youtube.com/@GULFOFSCIENCE-k7y"
          target="_blank"
          rel="noreferrer"
          className="primary-button"
        >
          Visit YouTube Channel <span>↗</span>
        </a>
      </div>

      <div className="video-visual" ref={shortsVisualRef}>
        <div className="shorts-collage">
          {SHORTS_ITEMS.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className={`short-card short-card--${idx + 1}`}
            >
              <div className="short-thumb">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 900px) 45vw, 180px"
                  className="short-img"
                />
                <span className="short-badge">SHORT</span>
                <span className="short-play">▶</span>
              </div>
              <div className="short-meta">
                <span className="short-views">{item.views}</span>
                <h3>{item.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}