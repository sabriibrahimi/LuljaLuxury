"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/LuljaLuxury/videos/1.mp4" type="video/mp4" />
      </video>

      {/* Elegant Multi-layer Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

      {/* Subtle gold vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        {/* Top ornament */}
        <div
          className={`transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "200ms" }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-300/60" />
            <span
              className="text-amber-300/80 text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}
            >
              TRADITË
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-300/60" />
          </div>
        </div>

        {/* Main Logo-style Title */}
        <div
          className={`transition-all duration-1200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          {/* LULJA — plain white, uppercase, wide spacing */}
          <h1
            className="text-white mb-1"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.8rem, 8vw, 7rem)",
              fontWeight: 400,
              letterSpacing: "0.35em",
              lineHeight: 1,
              textTransform: "uppercase",
              textShadow: "0 2px 40px rgba(0,0,0,0.6)",
            }}
          >
            Lulja
          </h1>

          {/* LUXURY — metallic gold gradient, uppercase, matching logo style */}
          <h1
            className="mb-8"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.8rem, 8vw, 7rem)",
              fontWeight: 400,
              letterSpacing: "0.35em",
              lineHeight: 1,
              textTransform: "uppercase",
              background: "linear-gradient(135deg, #c8a84b 0%, #e8d08a 35%, #f5e6a3 50%, #e8d08a 65%, #c8a84b 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
              filter: "drop-shadow(0 2px 12px rgba(201,168,76,0.5))",
            }}
          >
            Luxury
          </h1>
        </div>

        {/* Gold divider */}
        <div
          className={`flex items-center gap-3 mb-8 transition-all duration-1000 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "700ms" }}
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-amber-400/70" />
          <span className="text-amber-400/90 text-lg">◆</span>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-amber-400/70" />
        </div>

        {/* Subtitle */}
        <div
          className={`transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "900ms" }}
        >
          <p
            className="text-white/70 mb-14"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1rem, 3vw, 1.5rem)",
              fontWeight: 300,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            Sallë Luksoze &amp; Evente Premium
          </p>
        </div>

        {/* Vazhdoni Button */}
        <div
          className={`transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ transitionDelay: "1100ms" }}
        >
          <button
            onClick={() => router.push("/kryefaqja")}
            className="group relative overflow-hidden"
            style={{
              padding: "18px 60px",
              border: "1px solid rgba(212, 175, 106, 0.6)",
              background: "transparent",
              cursor: "pointer",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              fontSize: "11px",
              fontFamily: "'Lato', sans-serif",
              fontWeight: 400,
              color: "#EDD899",
              transition: "all 0.5s ease",
            }}
          >
            {/* Button shimmer fill */}
            <span
              className="absolute inset-0 transition-transform duration-500 -translate-x-full group-hover:translate-x-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(201,168,76,0.15), rgba(212,175,106,0.25), rgba(201,168,76,0.15))",
              }}
            />
            {/* Corner accents */}
            <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-amber-400/60 -translate-x-px -translate-y-px" />
            <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-amber-400/60 translate-x-px -translate-y-px" />
            <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-amber-400/60 -translate-x-px translate-y-px" />
            <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-amber-400/60 translate-x-px translate-y-px" />

            <span className="relative z-10 group-hover:text-amber-100 transition-colors duration-300">
              Vazhdoni
            </span>
          </button>

          {/* Scroll hint */}
          <div className="mt-16 flex flex-col items-center gap-2 opacity-40">
            <div
              className="text-white/60 text-xs tracking-widest"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}
            >
            </div>
            <div className="w-px h-10 bg-gradient-to-b from-amber-400/40 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </main>
  );
}
