"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FaInstagram, FaFacebookF, FaTiktok, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

// Hook for scroll-triggered animations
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

// Menu Card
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
      className={`luxury-card rounded-none p-10 transition-all duration-700 text-center ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Gold ornament top */}
      <div className="flex justify-center mb-6">
        <span className="text-gold/60 text-xs tracking-widest">◆</span>
      </div>

      <h3
        className="text-dark-text mb-3"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.6rem",
          fontWeight: 500,
          letterSpacing: "0.08em",
        }}
      >
        {title}
      </h3>

      <div className="gold-divider mb-4" />

      <p
        className="text-gold mb-5"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: "1.3rem",
          fontStyle: "italic",
          letterSpacing: "0.05em",
        }}
      >
        {price}
      </p>

      {/* Ingredients placeholder */}
      <div
        className="border-t border-dashed border-gold/20 pt-5 mt-3"
        style={{
          fontFamily: "'Lato', sans-serif",
          fontSize: "0.82rem",
          color: "#8B7355",
          lineHeight: 1.8,
          letterSpacing: "0.03em",
        }}
      >
        <p className="italic">{description}</p>
      </div>
    </div>
  );
}

// Social links data
const socialLinks = [
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/luljaluxury/?hl=en",
    label: "Instagram",
    color: "hover:text-pink-400",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/p/Lulja-Luxury-100054605942414/",
    label: "Facebook",
    color: "hover:text-blue-400",
  },
  {
    icon: FaTiktok,
    href: "https://www.tiktok.com/@luljaluxury",
    label: "TikTok",
    color: "hover:text-cream",
  },
];

export default function KryefaqjaPage() {
  const [formData, setFormData] = useState({
    emri: "",
    email: "",
    telefon: "",
    mesazhi: "",
  });
  const [formSent, setFormSent] = useState(false);

  const heroRef = useInView(0.05);
  const menuRef = useInView(0.05);
  const kamarieretRef = useInView(0.05);
  const momentetRef = useInView(0.05);
  const kontaktiRef = useInView(0.05);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
    setFormData({ emri: "", email: "", telefon: "", mesazhi: "" });
  };

  return (
    <>
      <Navbar />

      <main className="bg-cream">

        {/* ==============================
            AKOMODIMI DHE SHËRBIMI SECTION
        ============================== */}
        <section id="akomodimi" className="pt-32 pb-0 bg-cream-light">
          {/* Top hero block */}
          <div
            ref={heroRef.ref}
            className={`text-center px-6 py-20 max-w-3xl mx-auto transition-all duration-1000 ${
              heroRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {/* Pre-title ornament */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/50" />
              <span
                className="text-gold/70 text-xs tracking-[0.4em] uppercase"
                style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300 }}
              >
                Mirë se vini
              </span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/50" />
            </div>

            {/* Main brand heading – logo style */}
            <h1
              className="text-dark-text mb-1"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.8rem, 8vw, 6rem)",
                fontWeight: 400,
                letterSpacing: "0.35em",
                lineHeight: 1.05,
                textTransform: "uppercase",
              }}
            >
              Lulja
            </h1>
            <h1
              className="mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.8rem, 8vw, 6rem)",
                fontWeight: 400,
                letterSpacing: "0.35em",
                lineHeight: 1.05,
                textTransform: "uppercase",
                background: "linear-gradient(135deg, #c8a84b 0%, #e8d08a 35%, #f5e6a3 50%, #e8d08a 65%, #c8a84b 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 1px 8px rgba(201,168,76,0.35))",
              }}
            >
              Luxury
            </h1>

            {/* Long gold divider */}
            <div className="gold-divider-long my-6" />
          </div>

          {/* Hall Preview – refined smaller visual section, click to open sallen page */}
          <div className="max-w-4xl mx-auto px-6 pb-20">
            <Link href="/sallen" style={{ display: "block", textDecoration: "none" }}>
            <div
              className="relative overflow-hidden cursor-pointer"
              style={{
                boxShadow: "0 20px 80px rgba(0,0,0,0.1), 0 4px 20px rgba(201,168,76,0.1)",
                border: "1px solid rgba(201,168,76,0.15)",
              }}
            >
              {/* Gold corner accents */}
              <span className="absolute top-3 left-3 w-6 h-6 border-t border-l border-gold/40 z-10" />
              <span className="absolute top-3 right-3 w-6 h-6 border-t border-r border-gold/40 z-10" />
              <span className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-gold/40 z-10" />
              <span className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-gold/40 z-10" />

              <div className="gallery-item" style={{ height: "380px" }}>
                <Image
                  src="/LuljaLuxury/images/1.jpg"
                  alt="Salla Lulja Luxury"
                  fill
                  className="object-cover"
                  style={{ objectPosition: "center" }}
                />
              </div>

              {/* Caption overlay with hover hint */}
              <div
                className="absolute bottom-0 left-0 right-0 py-5 px-8 text-center"
                style={{
                  background:
                    "linear-gradient(to top, rgba(44,36,22,0.75) 0%, transparent 100%)",
                }}
              >
                <p
                  className="text-white/90"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "0.95rem",
                    letterSpacing: "0.25em",
                    textTransform: "uppercase",
                    fontWeight: 300,
                  }}
                >
                  Salla Jonë &nbsp;—&nbsp; Kliko për më shumë ►
                </p>
              </div>
            </div>
            </Link>
          </div>

          {/* Section divider */}
          <div className="flex items-center gap-6 px-6 max-w-5xl mx-auto pb-6">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/20" />
            <span className="text-gold/40 text-xs">◆</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/20" />
          </div>

          {/* ========================
              MENU SECTION
          ======================== */}
          <div id="menu" className="py-20 px-6 bg-cream">
            {/* Section heading */}
            <div
              ref={menuRef.ref}
              className={`text-center mb-16 transition-all duration-800 ${
                menuRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <p
                className="text-gold/70 mb-3"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "10px",
                  letterSpacing: "0.5em",
                  textTransform: "uppercase",
                }}
              >
                Shërbimi ynë
              </p>
              <h2
                className="text-dark-text"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(2.5rem, 6vw, 4rem)",
                  fontWeight: 400,
                  letterSpacing: "0.08em",
                }}
              >
                Menu
              </h2>
              <div className="gold-divider-long mt-4" />
            </div>

            {/* Menu Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <MenuCard
                title="Menuja 1"
                price="20 euro"
                description="Përbërësit dhe detajet do të shtohen së shpejti..."
                index={0}
              />
              <MenuCard
                title="Menuja 2"
                price="24 euro dhe 26 euro"
                description="Përbërësit dhe detajet do të shtohen së shpejti..."
                index={1}
              />
              <MenuCard
                title="Menuja 3"
                price="35 euro"
                description="Përbërësit dhe detajet do të shtohen së shpejti..."
                index={2}
              />
            </div>
          </div>

          {/* Section divider */}
          <div className="flex items-center gap-6 px-6 max-w-5xl mx-auto py-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/20" />
            <span className="text-gold/40 text-xs">◆</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/20" />
          </div>

          {/* ========================
              KAMARIERËT SECTION
          ======================== */}
          <div className="py-20 px-6 bg-champagne/30">
            <div
              ref={kamarieretRef.ref}
              className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
                kamarieretRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              {/* Label */}
              <p
                className="text-gold/70 mb-4"
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "10px",
                  letterSpacing: "0.5em",
                  textTransform: "uppercase",
                }}
              >
                Ekipi ynë
              </p>

              <h2
                className="text-dark-text mb-6"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                  fontWeight: 400,
                  letterSpacing: "0.08em",
                }}
              >
                Kamarierët
              </h2>

              <div className="gold-divider mb-10" />

              {/* Decorative quote mark */}
              <div
                className="text-gold/20 mb-6 leading-none"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "5rem",
                  lineHeight: 0.8,
                }}
              >
                &ldquo;
              </div>

              <p
                className="text-medium-text leading-loose mb-6"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1.05rem, 2.5vw, 1.3rem)",
                  fontWeight: 400,
                  letterSpacing: "0.03em",
                  lineHeight: 2,
                }}
              >
                Ekipi ynë i kamarierëve është zgjedhja jonë më e çmuar. Çdo anëtar i stafit
                është i trajnuar me standarde të larta profesionale, duke ofruar shërbim të
                pakrahasueshëm me buzëqeshje dhe diskrección. Kamarierët tanë kombinojnë
                elegancën me efikasitetin — çdo mik ndjehet i pritur me ngrohtësi të
                vërtetë. Vëmendja ndaj detajeve, sjellja e sjellshme dhe kushtimi ndaj
                çdo momenti special janë vlerat që na dallojnë.
              </p>

              <p
                className="text-medium-text/70"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(1rem, 2vw, 1.2rem)",
                  fontStyle: "italic",
                  letterSpacing: "0.04em",
                  lineHeight: 1.9,
                }}
              >
                Besojmë se shërbimi i jashtëzakonshëm nuk është thjesht një detyrë —
                është art. Dhe çdo event në Lulja Luxury është një vepër arti e plotë.
              </p>

              {/* Bottom ornament */}
              <div className="flex items-center justify-center gap-6 mt-10">
                <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold/30" />
                <span className="text-gold/50 text-sm">◆</span>
                <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold/30" />
              </div>
            </div>
          </div>
        </section>

        {/* ==============================
            MOMENTET SECTION
        ============================== */}
        <section id="momentet" className="py-24 px-6 bg-cream-light">
          <div
            ref={momentetRef.ref}
            className={`text-center mb-16 transition-all duration-800 ${
              momentetRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p
              className="text-gold/70 mb-3"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
              }}
            >
              Galeria
            </p>
            <h2
              className="text-dark-text"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: 400,
                letterSpacing: "0.08em",
              }}
            >
              Momentet
            </h2>
            <div className="gold-divider-long mt-4 mb-4" />
            <p
              className="text-light-text max-w-xl mx-auto"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.1rem",
                fontStyle: "italic",
                letterSpacing: "0.04em",
              }}
            >
              Çdo moment i veçantë meriton të ruhet — bukuria e Lulja Luxury reflektohet
              në çdo fotografi dhe video.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="max-w-6xl mx-auto">
            {/* Top row: 2 images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {["/LuljaLuxury/images/2.jpg", "/LuljaLuxury/images/3.jpg"].map((src, i) => (
                <div
                  key={src}
                  className="gallery-item relative overflow-hidden"
                  style={{
                    height: "380px",
                    border: "1px solid rgba(201,168,76,0.12)",
                    boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
                  }}
                >
                  <Image
                    src={src}
                    alt={`Moment ${i + 2}`}
                    fill
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-400 flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(44,36,22,0.5) 0%, transparent 60%)",
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Second row: 1 large image + 1 video */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div
                className="gallery-item relative overflow-hidden md:col-span-2"
                style={{
                  height: "320px",
                  border: "1px solid rgba(201,168,76,0.12)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
                }}
              >
                <Image
                  src="/LuljaLuxury/images/4.jpg"
                  alt="Moment 4"
                  fill
                  className="object-cover"
                />
              </div>
              <div
                className="gallery-item overflow-hidden"
                style={{
                  height: "320px",
                  border: "1px solid rgba(201,168,76,0.12)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
                }}
              >
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src="/LuljaLuxury/videos/2.mp4" type="video/mp4" />
                </video>
              </div>
            </div>

            {/* Third row: 1 video full width */}
            <div
              className="gallery-item overflow-hidden"
              style={{
                height: "420px",
                border: "1px solid rgba(201,168,76,0.12)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
              }}
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/LuljaLuxury/videos/3.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </section>

        {/* ==============================
            NA KONTAKTONI SECTION
        ============================== */}
        <section id="kontakti" className="py-24 px-6 bg-cream">
          <div
            ref={kontaktiRef.ref}
            className={`text-center mb-16 transition-all duration-800 ${
              kontaktiRef.inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <p
              className="text-gold/70 mb-3"
              style={{
                fontFamily: "'Lato', sans-serif",
                fontSize: "10px",
                letterSpacing: "0.5em",
                textTransform: "uppercase",
              }}
            >
              Rreth nesh
            </p>
            <h2
              className="text-dark-text"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: 400,
                letterSpacing: "0.08em",
              }}
            >
              Na Kontaktoni
            </h2>
            <div className="gold-divider-long mt-4 mb-4" />
            <p
              className="text-light-text max-w-lg mx-auto"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.1rem",
                fontStyle: "italic",
                letterSpacing: "0.04em",
              }}
            >
              Jemi këtu për t&apos;ju ndihmuar të planifikoni momentin tuaj të ëndrës.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

            {/* Contact Form */}
            <div>
              <h3
                className="text-dark-text mb-8"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.8rem",
                  fontWeight: 400,
                  letterSpacing: "0.06em",
                }}
              >
                Dërgoni një mesazh
              </h3>

              {formSent && (
                <div
                  className="mb-6 px-6 py-4 border border-gold/40 text-gold text-center"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1rem",
                    letterSpacing: "0.05em",
                  }}
                >
                  ◆ Mesazhi juaj u dërgua me sukses. ◆
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label
                    className="block mb-2 text-medium-text"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "10px",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                    }}
                  >
                    Emri
                  </label>
                  <input
                    type="text"
                    value={formData.emri}
                    onChange={(e) => setFormData({ ...formData, emri: e.target.value })}
                    className="luxury-input w-full px-5 py-4"
                    placeholder="Emri juaj i plotë"
                    required
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}
                  />
                </div>

                <div>
                  <label
                    className="block mb-2 text-medium-text"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "10px",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                    }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="luxury-input w-full px-5 py-4"
                    placeholder="emri@shembull.com"
                    required
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}
                  />
                </div>

                <div>
                  <label
                    className="block mb-2 text-medium-text"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "10px",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                    }}
                  >
                    Numri i telefonit
                  </label>
                  <input
                    type="tel"
                    value={formData.telefon}
                    onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                    className="luxury-input w-full px-5 py-4"
                    placeholder="+389 xx xxx xxx"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}
                  />
                </div>

                <div>
                  <label
                    className="block mb-2 text-medium-text"
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: "10px",
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                    }}
                  >
                    Mesazhi
                  </label>
                  <textarea
                    value={formData.mesazhi}
                    onChange={(e) => setFormData({ ...formData, mesazhi: e.target.value })}
                    className="luxury-input w-full px-5 py-4 resize-none"
                    placeholder="Shkruani mesazhin tuaj..."
                    rows={5}
                    required
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem" }}
                  />
                </div>

                <button
                  type="submit"
                  className="group relative overflow-hidden mt-2"
                  style={{
                    padding: "18px 40px",
                    background: "linear-gradient(135deg, #C9A84C 0%, #D4AF6A 50%, #C9A84C 100%)",
                    border: "none",
                    cursor: "pointer",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    fontSize: "10px",
                    fontFamily: "'Lato', sans-serif",
                    fontWeight: 400,
                    color: "#FAF7F2",
                    transition: "all 0.4s ease",
                    boxShadow: "0 4px 30px rgba(201,168,76,0.3)",
                  }}
                  onMouseEnter={(e) =>
                    Object.assign((e.target as HTMLElement).style, {
                      boxShadow: "0 8px 40px rgba(201,168,76,0.5)",
                      transform: "translateY(-1px)",
                    })
                  }
                  onMouseLeave={(e) =>
                    Object.assign((e.target as HTMLElement).style, {
                      boxShadow: "0 4px 30px rgba(201,168,76,0.3)",
                      transform: "translateY(0)",
                    })
                  }
                >
                  Dërgoni
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col justify-start gap-10">
              {/* Phone */}
              <div>
                <p
                  className="text-gold/70 mb-4"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "10px",
                    letterSpacing: "0.4em",
                    textTransform: "uppercase",
                  }}
                >
                  Telefon
                </p>
                <a
                  href="tel:+38972735665"
                  className="flex items-center gap-3 text-dark-text hover:text-gold transition-colors duration-300"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.8rem",
                    fontWeight: 400,
                    letterSpacing: "0.06em",
                    textDecoration: "none",
                  }}
                >
                  <FaPhone size={16} className="text-gold/60" />
                  +389 72 735 665
                </a>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-gold/20 to-transparent" />

              {/* Social Media */}
              <div>
                <p
                  className="text-gold/70 mb-5"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "10px",
                    letterSpacing: "0.4em",
                    textTransform: "uppercase",
                  }}
                >
                  Na ndiqni
                </p>
                <div className="flex gap-5">
                  {socialLinks.map(({ icon: Icon, href, label, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`group flex items-center gap-3 text-medium-text ${color} transition-all duration-300`}
                      style={{ textDecoration: "none" }}
                    >
                      <div
                        className="w-12 h-12 flex items-center justify-center border border-gold/20 group-hover:border-gold/50 transition-all duration-300"
                        style={{ background: "rgba(201,168,76,0.04)" }}
                      >
                        <Icon size={16} />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-gold/20 to-transparent" />

              {/* Location */}
              <div>
                <p
                  className="text-gold/70 mb-4"
                  style={{
                    fontFamily: "'Lato', sans-serif",
                    fontSize: "10px",
                    letterSpacing: "0.4em",
                    textTransform: "uppercase",
                  }}
                >
                  Vendndodhja
                </p>
                <a
                  href="https://maps.app.goo.gl/thXr8Kn6C9zb1Mpc6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-medium-text hover:text-gold transition-colors duration-300"
                  style={{ textDecoration: "none" }}
                >
                  <FaMapMarkerAlt size={18} className="text-gold/60 mt-1 flex-shrink-0" />
                  <div>
                    <p
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: "1.2rem",
                        fontWeight: 400,
                        letterSpacing: "0.04em",
                        lineHeight: 1.5,
                      }}
                    >
                      Gjeni vendndodhjen tonë
                      <br />
                      <span
                        className="text-gold group-hover:text-gold-dark transition-colors"
                        style={{ fontSize: "0.85rem", letterSpacing: "0.1em" }}
                      >
                        Shikoni në Google Maps →
                      </span>
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
