"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/kryefaqja#akomodimi", label: "AKOMODIMI DHE SHËRBIMI" },
    { href: "/kryefaqja#momentet", label: "MOMENTET" },
    { href: "/kryefaqja#kontakti", label: "NA KONTAKTONI" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-cream/98 navbar-blur shadow-luxury"
        : "bg-cream/95 navbar-blur shadow-sm"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-28 lg:h-36">
          {/* Logo */}
          <Link href="/kryefaqja" className="group flex items-center">
            {/* Mobile logo */}
            <Image
              src="/LuljaLuxury/images/logo.png"
              alt="Lulja Luxury Logo"
              width={200}
              height={140}
              className="block lg:hidden"
              style={{ objectFit: "contain", height: "120px", width: "auto" }}
              priority
            />
            {/* Desktop logo */}
            <Image
              src="/LuljaLuxury/images/logo.png"
              alt="Lulja Luxury Logo"
              width={260}
              height={180}
              className="hidden lg:block"
              style={{ objectFit: "contain", height: "200px", width: "auto" }}
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="elegant-link text-medium-text hover:text-gold transition-colors duration-300"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "13px",
                  letterSpacing: "0.15em",
                  fontWeight: 400,
                  textDecoration: "none",
                  textTransform: "uppercase",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 text-dark-text"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span
              className={`block w-6 h-px bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""
                }`}
            />
            <span
              className={`block w-6 h-px bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""
                }`}
            />
            <span
              className={`block w-6 h-px bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${menuOpen ? "max-h-80 pb-6" : "max-h-0"
            }`}
        >
          <div className="flex flex-col gap-5 pt-4 border-t border-gold/20">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-medium-text hover:text-gold transition-colors duration-300"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "13px",
                  letterSpacing: "0.2em",
                  textDecoration: "none",
                  textTransform: "uppercase",
                }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
