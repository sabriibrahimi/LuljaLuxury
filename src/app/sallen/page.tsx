"use client";

import { useEffect, useState } from "react";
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
    { src: "/LuljaLuxury/images/2.jpg", alt: "Salla - Pamje 2" },
    { src: "/LuljaLuxury/images/3.jpg", alt: "Salla - Pamje 3" },
    { src: "/LuljaLuxury/images/4.jpg", alt: "Salla - Dekorimi" },
  ];

  return (
    <>
      <Navbar />

      <main className="page-shell min-h-screen overflow-hidden">
        <div className="content-layer px-5 pb-14 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-32">
          <div
            className={`mx-auto max-w-3xl transition-all duration-1000 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="mb-8">
              <Link
                href="/kryefaqja"
                className="font-body inline-flex items-center gap-2 text-xs font-medium uppercase text-light-text transition-colors duration-300 hover:text-gold-dark"
              >
                <span aria-hidden="true">←</span>
                Kthehuni
              </Link>
            </div>

            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold/50" />
              <span className="ornament-dot" />
              <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold/50" />
            </div>

            <p className="luxury-kicker mb-4">Lulja Luxury</p>

            <h1 className="luxury-title text-[clamp(3.3rem,18vw,7.2rem)]">Salla</h1>

            <div className="gold-divider-long my-7" />

            <p className="luxury-copy mx-auto max-w-2xl">
              Zbuloni elegancën dhe madhështinë e sallës sonë, një hapësirë e
              krijuar për ta bërë çdo moment të veçantë dhe të paharrueshëm.
            </p>
          </div>
        </div>

        <div className="content-layer mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          <div
            className={`mb-5 transition-all duration-1000 sm:mb-6 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "220ms" }}
          >
            <div className="gallery-item h-[430px] border border-gold/25 shadow-[0_28px_90px_rgba(22,18,13,0.15)] sm:h-[620px]">
              <span className="absolute left-3 top-3 z-10 h-7 w-7 border-l border-t border-gold-light/60 sm:left-5 sm:top-5" />
              <span className="absolute right-3 top-3 z-10 h-7 w-7 border-r border-t border-gold-light/60 sm:right-5 sm:top-5" />
              <span className="absolute bottom-3 left-3 z-10 h-7 w-7 border-b border-l border-gold-light/60 sm:bottom-5 sm:left-5" />
              <span className="absolute bottom-3 right-3 z-10 h-7 w-7 border-b border-r border-gold-light/60 sm:bottom-5 sm:right-5" />

              <Image
                src="/LuljaLuxury/images/1.jpg"
                alt="Salla Lulja Luxury - Pamja Kryesore"
                fill
                className="object-cover"
                priority
              />

              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#3b2d24]/70 to-transparent px-5 py-7 sm:px-10 sm:py-10">
                <p className="font-display text-2xl text-cream sm:text-4xl">
                  Salla Kryesore
                </p>
              </div>
            </div>
          </div>

          <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2 sm:mb-6 sm:gap-6">
            {hallImages.slice(1, 3).map((img, index) => (
              <div
                key={img.src}
                className={`gallery-item h-[340px] border border-gold/20 shadow-[0_18px_55px_rgba(22,18,13,0.1)] transition-all duration-1000 sm:h-[430px] ${
                  mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                }`}
                style={{ transitionDelay: `${(index + 1) * 180}ms` }}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" />
              </div>
            ))}
          </div>

          <div
            className={`mb-10 transition-all duration-1000 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            <div className="gallery-item h-[330px] border border-gold/20 shadow-[0_18px_55px_rgba(22,18,13,0.1)] sm:h-[440px]">
              <Image
                src="/LuljaLuxury/images/4.jpg"
                alt="Salla Lulja Luxury - Detajet"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div
            className={`transition-all duration-1000 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "760ms" }}
          >
            <div className="mb-8 text-center">
              <div className="mb-4 flex items-center justify-center gap-4">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/40" />
                <span className="luxury-kicker">Video</span>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/40" />
              </div>
            </div>

            <div className="gallery-item h-[360px] border border-gold/25 shadow-[0_28px_90px_rgba(22,18,13,0.15)] sm:h-[560px]">
              <video
                autoPlay
                muted
                loop
                playsInline
                controls
                className="h-full w-full object-cover"
              >
                <source src="/LuljaLuxury/videos/1.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>

        <div
          className={`content-layer bg-champagne/45 px-5 py-14 text-center transition-all duration-1000 sm:px-6 sm:py-20 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "900ms" }}
        >
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/40" />
            <span className="ornament-dot" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/40" />
          </div>

          <p className="font-display mx-auto mb-8 max-w-lg text-2xl italic leading-8 text-medium-text">
            Rezervoni sallën tuaj të ëndrrës sot.
          </p>

          <Link href="/kontakti" className="luxury-button">
            Na Kontaktoni
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
