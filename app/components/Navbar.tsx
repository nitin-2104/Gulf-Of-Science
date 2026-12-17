"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <Link href="/" className="brand">
        <Image
          src="/images/logo/gulf-logo1.png"
          alt="Gulf of Science logo"
          width={60}
          height={60}
          className="brand-logo"
        />
        <span>
          GULF OF SCIENCE
          <small>EXPLORE • LEARN</small>
        </span>
      </Link>

      <nav className="nav-links">
        <a href="#classes">Classes</a>
        <a href="#about">About Us</a>
        <a href="#resources">Resources</a>
      </nav>

      <a href="#classes" className="nav-button">
        Get Started <span>↗</span>
      </a>
    </header>
  );
}