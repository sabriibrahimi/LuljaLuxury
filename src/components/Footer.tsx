"use client";

import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#f1e6d7] text-medium-text">
      <div className="h-px bg-gradient-to-r from-transparent via-gold-light/80 to-transparent" />
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,250,242,0.6),transparent_35%,rgba(223,194,125,0.18))]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-14 text-center sm:py-16">
        <div className="mb-8">
          <p className="luxury-kicker mb-3 text-gold-light/80">Lulja Luxury</p>
          <h2 className="font-display text-[2.65rem] leading-none text-dark-text sm:text-6xl">
            Elegancë për çdo festë
          </h2>
        </div>

        <div className="mb-8 flex items-center justify-center gap-4">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold/40" />
          <span className="ornament-dot" />
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold/40" />
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-x-7 gap-y-4">
          {[
            { href: "/kryefaqja", label: "Akomodimi" },
            { href: "/momentet", label: "Momentet" },
            { href: "/kontakti", label: "Kontakti" },
            { href: "/sallen", label: "Salla" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-xs font-medium uppercase text-medium-text/70 transition-colors duration-300 hover:text-gold-dark"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="mb-8 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

        <p className="font-body text-xs text-medium-text/55">
          &copy; {year} Lulja Luxury. Të gjitha të drejtat e rezervuara.
        </p>
      </div>
    </footer>
  );
}
