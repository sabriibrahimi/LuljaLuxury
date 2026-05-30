"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/kryefaqja", label: "Akomodimi" },
    { href: "/momentet", label: "Momentet" },
    { href: "/kontakti", label: "Kontakti" },
  ];

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled || menuOpen
          ? "border-gold/30 bg-cream-light/94 shadow-[0_16px_50px_rgba(82,65,37,0.12)] navbar-blur"
          : "border-gold/15 bg-cream-light/84 navbar-blur"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-[86px] items-center justify-between lg:h-[108px]">
          <Link
            href="/kryefaqja"
            className="group flex min-w-0 items-center"
            aria-label="Lulja Luxury"
          >
            <Image
              src="/LuljaLuxury/images/logo-nav.png"
              alt="Lulja Luxury Logo"
              width={360}
              height={204}
              className="h-[74px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.015] lg:h-[92px]"
              priority
            />
          </Link>

          <div className="hidden items-center gap-12 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="elegant-link font-luxury text-[15px] font-normal text-medium-text transition-colors duration-300 hover:text-gold-dark"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            className="flex h-11 w-11 items-center justify-center border border-gold/35 text-medium-text transition-colors duration-300 hover:border-gold hover:text-gold-dark lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Menu"
          >
            <span className="relative block h-5 w-6">
              <span
                className={`absolute left-0 top-0 h-px w-6 bg-current transition-all duration-300 ${
                  menuOpen ? "top-2 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-2 h-px w-6 bg-current transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-4 h-px w-6 bg-current transition-all duration-300 ${
                  menuOpen ? "top-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        <div
          className={`overflow-hidden transition-all duration-500 lg:hidden ${
            menuOpen ? "max-h-96 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col border-t border-gold/20 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-luxury border-b border-gold/10 py-4 text-[17px] text-medium-text transition-colors duration-300 hover:text-gold-dark"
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
