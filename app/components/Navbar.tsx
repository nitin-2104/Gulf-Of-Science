"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        setMobileMenuOpen(false);
      }
    };

    handleScroll();
    handleResize();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [mobileMenuOpen]);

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

      {/* Sirf Desktop par dikhega; Mobile par bilkul hide */}
      {!isMobile && (
        <nav className="nav-links">
          <a href="#classes">Classes</a>
          <a href="#about">About Us</a>
          <a href="#resources">Resources</a>
        </nav>
      )}

      {/* Get Started Button + Mobile Square Box */}
      <div className="nav-cta-group" ref={menuRef}>
        <a
          href="#classes"
          className="nav-button"
          onClick={(e) => {
            if (isMobile) {
              e.preventDefault();
              setMobileMenuOpen((prev) => !prev);
            }
          }}
        >
          Get Started <span>↗</span>
        </a>

        {isMobile && mobileMenuOpen && (
          <div className="mobile-square-menu" role="menu">
            <a href="#classes" onClick={() => setMobileMenuOpen(false)}>
              Classes
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>
              About Us
            </a>
            <a href="#resources" onClick={() => setMobileMenuOpen(false)}>
              Resources
            </a>
          </div>
        )}
      </div>
    </header>
  );
}