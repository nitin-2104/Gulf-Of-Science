"use client";

import Link from "next/link";

export type ClassItem = {
  id: string;
  name: string;
  description: string;
  topics: string;
  href?: string;
};

const CLASSES_DATA: ClassItem[] = [
  {
    id: "class-7",
    name: "Class 7",
    description: "Understand the world around you.",
    topics: "NCERT · Concepts · Experiments",
  },
];

type ClassesSectionProps = {
  items?: ClassItem[];
  teacherSrc?: string;
};

function getClassHref(item: ClassItem): string {
  if (item.href) return item.href;
  const slug = item.name
    .toLowerCase()
    .trim()
    .replaceAll("–", "-")
    .replaceAll(/\s+/g, "-")
    .replaceAll(/[^a-z0-9-]/g, "");
  return `/classes/${slug}`;
}

export default function ClassesSection({
  items = CLASSES_DATA,
  teacherSrc = "/images/character/teacher.png",
}: ClassesSectionProps) {
  const list = items.length > 0 ? items : CLASSES_DATA;

  return (
    <section className="classes-section" id="classes">
      {/* Science wave & axis plot background */}
      <svg
        className="classes-science-graph"
        viewBox="0 0 1440 720"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Top-left science plot frame */}
            <line x1="80" y1="60" x2="80" y2="290" className="graph-axis-line" />
            <line x1="80" y1="290" x2="960" y2="290" className="graph-axis-line" />
            <path
              d="M 80 225 C 235 135, 395 135, 550 205 C 705 275, 845 210, 960 110"
              className="graph-wave-solid"
            />
            <path
              d="M 80 255 C 250 185, 410 185, 565 228 C 715 265, 855 228, 960 165"
              className="graph-wave-dashed"
            />
            <circle cx="550" cy="205" r="3.5" className="graph-node-dot" />
            <circle cx="845" cy="182" r="2.5" className="graph-node-dot" />

        {/* Bottom-right damped / harmonic wave plot */}
        <line x1="840" y1="450" x2="840" y2="660" className="graph-axis-line" />
        <line x1="840" y1="660" x2="1360" y2="660" className="graph-axis-line" />
        <path
          d="M 840 605 C 930 535, 1020 535, 1115 585 C 1205 630, 1285 575, 1360 495"
          className="graph-wave-solid"
        />
        <path
          d="M 840 625 C 940 580, 1030 580, 1120 608 C 1210 632, 1290 605, 1360 560"
          className="graph-wave-dashed"
        />
        <circle cx="1115" cy="585" r="3" className="graph-node-dot" />

        {/* Left subtle wave around mentor zone */}
        <path
          d="M 60 520 C 150 455, 240 455, 330 515 C 400 560, 465 530, 520 480"
          className="graph-wave-dashed"
        />
      </svg>

      <div className="section-heading">
        <div>
          <div className="section-kicker">FIND YOUR STARTING POINT</div>
          <h2>
            Explore by <span>Class.</span>
          </h2>
        </div>

      </div>

      <div className="classes-stage">
        <div className="classes-mentor-zone">
          <img
            src={teacherSrc}
            alt="Science teacher holding a pointer stick beside Class 7"
            className="classes-teacher-img"
          />
        </div>

        <div className="class-grid">
          {list.map((item) => (
            <div key={item.id} className="class-card-wrapper">
              <Link href={getClassHref(item)} className="class-card">
                <div className="card-top">
                  <span className="class-atom-icon" aria-hidden="true">
                    ⚛
                  </span>
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <h3>{item.name}</h3>
                <p className="class-desc">{item.description}</p>

                <div className="class-divider" />

                <div className="class-topics">{item.topics}</div>
              </Link>

              {/* Transparent continuously rotating wheel at right-bottom corner */}
              <div className="classes-orbit-badge" aria-hidden="true">
                <svg viewBox="0 0 180 180" className="orbit-ring-svg">
                  <defs>
                    <path
                      id="classOrbitTextPath"
                      d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
                    />
                  </defs>
                  <text className="orbit-ring-text">
                    <textPath href="#classOrbitTextPath" startOffset="0%">
                      SCIENCE FOR CLASS 7 • EXPLORE &amp; DISCOVER • LEARN BY
                      EXPERIMENTS •
                    </textPath>
                  </text>
                </svg>

                <span className="orbit-center-star">✦</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}