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
    <main className="relative h-[100svh] w-full overflow-hidden bg-[#3b2d24]">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/LuljaLuxury/videos/1.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(59,45,36,0.5),rgba(59,45,36,0.14)_45%,rgba(59,45,36,0.62))]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(184,138,59,0.16),transparent_45%,rgba(59,45,36,0.22))]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#3b2d24]/70 to-transparent" />

      <div className="relative z-10 flex h-full items-center justify-center px-5 py-10 text-center">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center">
          <div
            className={`transition-all duration-1000 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "160ms" }}
          >
            <div className="mb-7 flex items-center justify-center gap-4">
              <div className="h-px w-14 bg-gradient-to-r from-transparent to-gold-light/70" />
              <span className="luxury-kicker text-gold-light/90">Traditë</span>
              <div className="h-px w-14 bg-gradient-to-l from-transparent to-gold-light/70" />
            </div>
          </div>

          <div
            className={`transition-all duration-1000 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            style={{ transitionDelay: "320ms" }}
          >
            <h1 className="font-luxury whitespace-nowrap text-[clamp(2.25rem,8.6vw,5.7rem)] font-semibold leading-none text-cream drop-shadow-[0_18px_42px_rgba(59,45,36,0.42)]">
              LULJA{" "}
              <span className="bg-[linear-gradient(135deg,#b98235_0%,#d3ad5a_45%,#f2dea2_62%,#b98235_100%)] bg-clip-text text-transparent drop-shadow-[0_8px_24px_rgba(184,138,59,0.22)]">
                LUXURY
              </span>
            </h1>
          </div>

          <div
            className={`my-8 flex items-center gap-3 transition-opacity duration-1000 ${
              mounted ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: "520ms" }}
          >
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold-light/70" />
            <span className="ornament-dot" />
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold-light/70" />
          </div>

          <p
            className={`font-display max-w-[22rem] text-[clamp(1.12rem,5vw,1.55rem)] italic leading-relaxed text-cream/80 transition-all duration-1000 sm:max-w-2xl ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: "680ms" }}
          >
            Sallë luksoze dhe shërbim premium për momentet që mbeten.
          </p>

          <div
            className={`mt-10 transition-all duration-1000 ${
              mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
            }`}
            style={{ transitionDelay: "820ms" }}
          >
            <button
              onClick={() => router.push("/kryefaqja")}
              className="luxury-button min-w-[210px]"
            >
              Vazhdoni
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
