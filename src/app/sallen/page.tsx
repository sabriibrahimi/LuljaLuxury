"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SallenPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const hallImages = [
    { src: "/LuljaLuxury/images/1.jpg", alt: "Salla Lulja Luxury" },
    { src: "/LuljaLuxury/images/2.jpg", alt: "Salla – Pamje 2" },
    { src: "/LuljaLuxury/images/3.jpg", alt: "Salla – Pamje 3" },
    { src: "/LuljaLuxury/images/4.jpg", alt: "Salla – Dekorimi" },
  ];

  return (
    <>
      <Navbar />

      <main className="bg-cream-light min-h-screen">
        {/* Hero Header */}
        <div className="relative pt-32 pb-24 px-6 text-center overflow-hidden bg-cream">
          {/* Subtle background pattern */}
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)",
            }}
          />

          <div
            className={`relative z-10 transition-all duration-1000 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            {/* Back link */}
            <div className="mb-8">
              <Link
                href="/kryefaqja"
                className="inline-flex items-center gap-2 text-light-text hover:text-gold transition-colors duration-300"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "10px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                <span>←</span>
                Kthehuni
              </Link>
            </div>

            {/* Top ornament */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/50" />
              <span className="text-gold/70 text-sm">◆</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/50" />
            </div>

            <p
              className="text-gold/70 mb-4"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
              }}
            >
              Lulja Luxury
            </p>

            <h1
              className="text-dark-text mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(3rem, 8vw, 6rem)",
                fontWeight: 300,
                letterSpacing: "0.12em",
                lineHeight: 1.1,
              }}
            >
              Salla
            </h1>

            <div className="gold-divider-long mb-6" />

            <p
              className="text-light-text max-w-2xl mx-auto leading-relaxed"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                fontStyle: "italic",
                letterSpacing: "0.04em",
                lineHeight: 1.9,
              }}
            >
              Zbuloni elegancën dhe madhështinë e sallës sonë — një hapësirë e
              krijuar për të bërë çdo moment të veçantë dhe të paharrueshëm.
              Çdo kend i sallës pasqyron luksin dhe kujdesin tonë ndaj detajit.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Primary featured image */}
          <div
            className={`mb-6 transition-all duration-1000 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <div
              className="gallery-item relative overflow-hidden"
              style={{
                height: "clamp(300px, 50vw, 600px)",
                border: "1px solid rgba(201,168,76,0.15)",
                boxShadow: "0 20px 80px rgba(0,0,0,0.08), 0 4px 20px rgba(201,168,76,0.08)",
              }}
            >
              {/* Corner accents */}
              <span className="absolute top-4 left-4 w-8 h-8 border-t border-l border-gold/40 z-10" />
              <span className="absolute top-4 right-4 w-8 h-8 border-t border-r border-gold/40 z-10" />
              <span className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-gold/40 z-10" />
              <span className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-gold/40 z-10" />

              <Image
                src="/LuljaLuxury/images/1.jpg"
                alt="Salla Lulja Luxury – Pamja Kryesore"
                fill
                className="object-cover"
                priority
              />

              {/* Caption overlay */}
              <div
                className="absolute bottom-0 left-0 right-0 py-8 px-10"
                style={{
                  background:
                    "linear-gradient(to top, rgba(44,36,22,0.65) 0%, transparent 100%)",
                }}
              >
                <p
                  className="text-white/80"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    fontWeight: 300,
                  }}
                >
                  Salla Kryesore
                </p>
              </div>
            </div>
          </div>

          {/* 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {hallImages.slice(1, 3).map((img, index) => (
              <div
                key={img.src}
                className={`gallery-item relative overflow-hidden transition-all duration-1000 ${
                  mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  height: "320px",
                  border: "1px solid rgba(201,168,76,0.12)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
                  transitionDelay: `${(index + 1) * 200}ms`,
                }}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" />

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-400"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(44,36,22,0.4) 0%, transparent 60%)",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Last image - full width */}
          <div
            className={`mb-6 transition-all duration-1000 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            <div
              className="gallery-item relative overflow-hidden"
              style={{
                height: "360px",
                border: "1px solid rgba(201,168,76,0.12)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
              }}
            >
              <Image
                src="/LuljaLuxury/images/4.jpg"
                alt="Salla Lulja Luxury – Detajet"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Video showcase */}
          <div
            className={`transition-all duration-1000 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: "800ms" }}
          >
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/40" />
                <span
                  className="text-gold/60 text-xs tracking-widest uppercase"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Video
                </span>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/40" />
              </div>
            </div>

            <div
              className="gallery-item overflow-hidden"
              style={{
                height: "480px",
                border: "1px solid rgba(201,168,76,0.15)",
                boxShadow: "0 20px 80px rgba(0,0,0,0.08), 0 4px 20px rgba(201,168,76,0.08)",
              }}
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                controls
                className="w-full h-full object-cover"
              >
                <source src="/LuljaLuxury/videos/1.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div
          className={`py-16 px-6 text-center bg-cream transition-all duration-1000 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "1000ms" }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/40" />
            <span className="text-gold/60 text-sm">◆</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/40" />
          </div>

          <p
            className="text-medium-text mb-8"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.3rem",
              fontStyle: "italic",
              letterSpacing: "0.04em",
            }}
          >
            Rezervoni sallën tuaj të ëndrës sot
          </p>

          <Link
            href="/kryefaqja#kontakti"
            style={{
              padding: "16px 50px",
              border: "1px solid rgba(201, 168, 76, 0.5)",
              background: "transparent",
              cursor: "pointer",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              fontSize: "10px",
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: "#8B7355",
              textDecoration: "none",
              display: "inline-block",
              transition: "all 0.4s ease",
            }}
            className="hover:bg-gold/10 hover:text-gold hover:border-gold/70 transition-all duration-400"
          >
            Na Kontaktoni
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
