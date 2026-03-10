"use client";

import Link from "next/link";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";

const socialLinks = [
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/luljaluxury/?hl=en",
    label: "Instagram",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/p/Lulja-Luxury-100054605942414/",
    label: "Facebook",
  },
  {
    icon: FaTiktok,
    href: "https://www.tiktok.com/@luljaluxury",
    label: "TikTok",
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-dark-text text-cream/80 overflow-hidden">
      {/* Gold top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.4) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(201,168,76,0.4) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 text-center">
        {/* Logo */}
        <div className="mb-8">
          <h2
            className="text-white/90"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "2.5rem",
              fontWeight: 300,
              letterSpacing: "0.15em",
            }}
          >
            Lulja{" "}
            <span
              className="text-gold-light"
              style={{ fontStyle: "italic" }}
            >
              Luxury
            </span>
          </h2>
          <p
            className="text-cream/40 mt-2"
            style={{
              fontFamily: "'Lato', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
            }}
          >
            Elegancë · Luksi · Kujtim
          </p>
        </div>

        {/* Gold divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-gold/40" />
          <span className="text-gold/60 text-sm">◆</span>
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-gold/40" />
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-6 mb-10">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group w-11 h-11 flex items-center justify-center border border-gold/20 rounded-full text-cream/50 hover:text-gold hover:border-gold/60 transition-all duration-400"
              style={{ background: "rgba(201, 168, 76, 0.04)" }}
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        {/* Nav Links */}
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          {[
            { href: "#akomodimi", label: "Akomodimi" },
            { href: "#momentet", label: "Momentet" },
            { href: "#kontakti", label: "Kontakti" },
            { href: "/sallen", label: "Sallën" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-cream/40 hover:text-gold-light transition-colors duration-300"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textDecoration: "none",
                textTransform: "uppercase",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Copyright */}
        <p
          className="text-cream/30"
          style={{
            fontFamily: "'Lato', sans-serif",
            fontSize: "11px",
            letterSpacing: "0.1em",
          }}
        >
          &copy; {year} Lulja Luxury. Të gjitha të drejtat e rezervuara.
        </p>
      </div>
    </footer>
  );
}
