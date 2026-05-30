"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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

function MenuCard({
  title,
  price,
  description,
  index,
}: {
  title: string;
  price: string;
  description: string;
  index: number;
}) {
  const { ref, inView } = useInView(0.1);

  return (
    <div
      ref={ref}
      className={`luxury-card px-6 py-9 text-center transition-all duration-700 sm:px-8 ${
        inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <div className="mb-6 flex justify-center">
        <span className="ornament-dot" />
      </div>

      <h3 className="font-display mb-3 text-3xl font-medium text-dark-text">
        {title}
      </h3>

      <div className="gold-divider mb-5" />

      <p className="font-display mb-5 text-2xl italic text-gold-dark">
        {price}
      </p>

      <div className="border-t border-dashed border-gold/25 pt-5">
        <p className="font-display text-[1.06rem] italic leading-8 text-medium-text/80">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function KryefaqjaPage() {
  const heroRef = useInView(0.05);
  const menuRef = useInView(0.05);
  const kamarieretRef = useInView(0.05);

  return (
    <>
      <Navbar />

      <main className="page-shell min-h-screen overflow-hidden">
        <section id="akomodimi" className="content-layer pt-28 sm:pt-32">
          <div
            ref={heroRef.ref}
            className={`mx-auto max-w-3xl px-5 pb-10 pt-4 text-center transition-all duration-1000 sm:pb-14 ${
              heroRef.inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
              <span className="luxury-kicker">Mirë se vini</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
            </div>

            <h1 className="font-luxury whitespace-nowrap text-[clamp(2.05rem,7.4vw,4.05rem)] font-semibold leading-none text-dark-text">
              LULJA{" "}
              <span className="bg-[linear-gradient(135deg,#8a642b,#c99b48_45%,#e6cc88_62%,#9b6d2b)] bg-clip-text text-transparent">
                LUXURY
              </span>
            </h1>

            <div className="gold-divider-long my-7" />
            <p className="luxury-copy mx-auto max-w-xl">
              Një ambient elegant, i ndërtuar për dasma, fejesa dhe evente ku
              çdo detaj duhet të ndihet i veçantë.
            </p>
          </div>

          <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 sm:pb-20">
            <Link href="/sallen" className="group block">
              <div className="gallery-item h-[360px] border border-gold/25 shadow-[0_30px_90px_rgba(22,18,13,0.16)] sm:h-[460px]">
                <span className="absolute left-3 top-3 z-10 h-7 w-7 border-l border-t border-gold-light/60 sm:left-5 sm:top-5" />
                <span className="absolute right-3 top-3 z-10 h-7 w-7 border-r border-t border-gold-light/60 sm:right-5 sm:top-5" />
                <span className="absolute bottom-3 left-3 z-10 h-7 w-7 border-b border-l border-gold-light/60 sm:bottom-5 sm:left-5" />
                <span className="absolute bottom-3 right-3 z-10 h-7 w-7 border-b border-r border-gold-light/60 sm:bottom-5 sm:right-5" />

                <Image
                  src="/LuljaLuxury/images/4.jpg"
                  alt="Salla Lulja Luxury"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "center" }}
                  priority
                />

                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#3b2d24]/70 via-[#3b2d24]/10 to-transparent px-5 py-6 text-center sm:px-8 sm:py-8">
                  <p className="font-display text-2xl text-cream sm:text-4xl">
                    Salla Jonë
                  </p>
                  <p className="font-body mt-2 text-xs font-medium uppercase text-gold-light/90">
                    Kliko për më shumë
                  </p>
                </div>
              </div>
            </Link>
          </div>

          <div className="mx-auto flex max-w-5xl items-center gap-6 px-6 pb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/25" />
            <span className="ornament-dot opacity-60" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/25" />
          </div>

          <div id="menu" className="px-5 py-16 sm:px-6 sm:py-20">
            <div
              ref={menuRef.ref}
              className={`mb-12 text-center transition-all duration-700 sm:mb-16 ${
                menuRef.inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
            >
              <p className="luxury-kicker mb-3">Shërbimi ynë</p>
              <h2 className="luxury-title text-[clamp(2.5rem,12vw,4.5rem)]">Menu</h2>
              <div className="gold-divider-long mt-5" />
            </div>

            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
              <MenuCard
                title="Menuja 1"
                price="20 euro"
                description="Përbërësit dhe detajet do të shtohen së shpejti."
                index={0}
              />
              <MenuCard
                title="Menuja 2"
                price="24 euro dhe 26 euro"
                description="Përbërësit dhe detajet do të shtohen së shpejti."
                index={1}
              />
              <MenuCard
                title="Menuja 3"
                price="35 euro"
                description="Përbërësit dhe detajet do të shtohen së shpejti."
                index={2}
              />
            </div>
          </div>

          <div className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/25" />
            <span className="ornament-dot opacity-60" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/25" />
          </div>

          <div className="bg-[linear-gradient(180deg,rgba(255,250,242,0.9),rgba(234,220,198,0.58))] px-5 py-20 text-dark-text sm:px-6 sm:py-24">
            <div
              ref={kamarieretRef.ref}
              className={`mx-auto max-w-4xl text-center transition-all duration-1000 ${
                kamarieretRef.inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <p className="luxury-kicker mb-4 text-gold-dark">Ekipi ynë</p>

              <h2 className="font-display mb-6 text-[clamp(2.45rem,11vw,4.8rem)] font-normal leading-none text-dark-text">
                Kamarierët
              </h2>

              <div className="gold-divider mb-10" />

              <p className="font-display mx-auto mb-7 max-w-3xl text-[clamp(1.12rem,4.9vw,1.42rem)] leading-9 text-medium-text sm:leading-10">
                Ekipi ynë i kamarierëve është zgjedhja jonë më e çmuar. Çdo
                anëtar i stafit është i trajnuar me standarde të larta
                profesionale, duke ofruar shërbim të kujdesshëm, të qetë dhe
                elegant për çdo mik.
              </p>

              <p className="font-display mx-auto max-w-2xl text-[clamp(1.05rem,4.5vw,1.25rem)] italic leading-8 text-gold-dark/85">
                Besojmë se shërbimi i jashtëzakonshëm nuk është thjesht një
                detyrë. Është pjesë e bukurisë së eventit.
              </p>

              <div className="mt-10 flex items-center justify-center gap-6">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/40" />
                <span className="ornament-dot opacity-80" />
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/40" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
