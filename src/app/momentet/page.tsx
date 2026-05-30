"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export default function MomentetPage() {
  const momentetRef = useInView(0.05);

  return (
    <>
      <Navbar />

      <main className="page-shell min-h-screen overflow-hidden pt-24 sm:pt-28">
        <section id="momentet" className="content-layer px-4 py-14 sm:px-6 sm:py-20">
          <div
            ref={momentetRef.ref}
            className={`mx-auto mb-12 max-w-3xl text-center transition-all duration-700 sm:mb-16 ${
              momentetRef.inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="luxury-kicker mb-3">Galeria</p>
            <h1 className="luxury-title text-[clamp(2.8rem,14vw,5.4rem)]">
              Momentet
            </h1>
            <div className="gold-divider-long my-6" />
            <p className="luxury-copy mx-auto max-w-2xl">
              Çdo moment i veçantë meriton të ruhet. Bukuria e Lulja Luxury
              reflektohet në çdo fotografi dhe video.
            </p>
          </div>

          <div className="mx-auto max-w-6xl">
            <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {["/LuljaLuxury/images/2.jpg", "/LuljaLuxury/images/3.jpg"].map((src, i) => (
                <div
                  key={src}
                  className="gallery-item h-[420px] border border-gold/20 shadow-[0_18px_60px_rgba(22,18,13,0.1)] sm:h-[560px]"
                >
                  <Image
                    src={src}
                    alt={`Moment ${i + 2}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>

            <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="gallery-item h-[330px] border border-gold/20 shadow-[0_18px_60px_rgba(22,18,13,0.1)] md:col-span-2 sm:h-[390px]">
                <Image
                  src="/LuljaLuxury/images/4.jpg"
                  alt="Moment 4"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 66vw"
                />
              </div>
              <div className="gallery-item h-[330px] border border-gold/20 shadow-[0_18px_60px_rgba(22,18,13,0.1)] sm:h-[390px]">
                <video autoPlay muted loop playsInline className="h-full w-full object-cover">
                  <source src="/LuljaLuxury/videos/2.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            <div className="gallery-item h-[380px] border border-gold/25 shadow-[0_28px_90px_rgba(22,18,13,0.15)] sm:h-[520px]">
              <video autoPlay muted loop playsInline className="h-full w-full object-cover">
                <source src="/LuljaLuxury/videos/3.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
