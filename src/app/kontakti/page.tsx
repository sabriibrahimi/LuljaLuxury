"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPhone, FaTiktok } from "react-icons/fa";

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

export default function KontaktiPage() {
  const [formData, setFormData] = useState({
    emri: "",
    email: "",
    telefon: "",
    mesazhi: "",
  });
  const [formSent, setFormSent] = useState(false);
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

      <main className="page-shell min-h-screen overflow-hidden pt-24 sm:pt-28">
        <section id="kontakti" className="content-layer px-5 py-14 sm:px-6 sm:py-20">
          <div
            ref={kontaktiRef.ref}
            className={`mx-auto mb-12 max-w-3xl text-center transition-all duration-700 sm:mb-16 ${
              kontaktiRef.inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="luxury-kicker mb-3">Rreth nesh</p>
            <h1 className="luxury-title text-[clamp(2.65rem,13vw,5.2rem)]">
              Na Kontaktoni
            </h1>
            <div className="gold-divider-long my-6" />
            <p className="luxury-copy mx-auto max-w-xl">
              Jemi këtu për t&apos;ju ndihmuar të planifikoni momentin tuaj të
              ëndrrës.
            </p>
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="luxury-card px-5 py-8 sm:px-8 sm:py-10">
              <h2 className="font-display mb-8 text-3xl font-normal text-dark-text sm:text-4xl">
                Dërgoni një mesazh
              </h2>

              {formSent && (
                <div className="mb-6 border border-gold/40 bg-gold/10 px-5 py-4 text-center font-display text-lg italic text-gold-dark">
                  Mesazhi juaj u dërgua me sukses.
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="luxury-kicker mb-2 block text-medium-text">
                    Emri
                  </label>
                  <input
                    type="text"
                    value={formData.emri}
                    onChange={(e) => setFormData({ ...formData, emri: e.target.value })}
                    className="luxury-input w-full px-4 py-4 font-display text-lg"
                    placeholder="Emri juaj i plotë"
                    required
                  />
                </div>

                <div>
                  <label className="luxury-kicker mb-2 block text-medium-text">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="luxury-input w-full px-4 py-4 font-display text-lg"
                    placeholder="emri@shembull.com"
                    required
                  />
                </div>

                <div>
                  <label className="luxury-kicker mb-2 block text-medium-text">
                    Numri i telefonit
                  </label>
                  <input
                    type="tel"
                    value={formData.telefon}
                    onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                    className="luxury-input w-full px-4 py-4 font-display text-lg"
                    placeholder="+389 xx xxx xxx"
                  />
                </div>

                <div>
                  <label className="luxury-kicker mb-2 block text-medium-text">
                    Mesazhi
                  </label>
                  <textarea
                    value={formData.mesazhi}
                    onChange={(e) => setFormData({ ...formData, mesazhi: e.target.value })}
                    className="luxury-input w-full resize-none px-4 py-4 font-display text-lg"
                    placeholder="Shkruani mesazhin tuaj..."
                    rows={5}
                    required
                  />
                </div>

                <button type="submit" className="luxury-button mt-2">
                  Dërgoni
                </button>
              </form>
            </div>

            <div className="flex flex-col gap-6">
              <div className="luxury-card px-6 py-8 sm:px-8">
                <p className="luxury-kicker mb-4 text-gold-light">Telefon</p>
                <a
                  href="tel:+38972735665"
                  className="font-display flex items-center gap-3 text-2xl text-dark-text transition-colors duration-300 hover:text-gold-dark sm:text-3xl"
                >
                  <FaPhone size={17} className="shrink-0 text-gold-light" />
                  +389 72 735 665
                </a>
              </div>

              <div className="luxury-card px-6 py-8 sm:px-8">
                <p className="luxury-kicker mb-5 text-medium-text">Na ndiqni</p>
                <div className="flex gap-4">
                  {socialLinks.map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-12 w-12 items-center justify-center border border-gold/30 bg-cream-light text-medium-text transition-all duration-300 hover:border-gold hover:bg-gold-pale hover:text-gold-dark"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="luxury-card px-6 py-8 sm:px-8">
                <p className="luxury-kicker mb-4 text-medium-text">Vendndodhja</p>
                <a
                  href="https://maps.app.goo.gl/thXr8Kn6C9zb1Mpc6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-medium-text transition-colors duration-300 hover:text-gold-dark"
                >
                  <FaMapMarkerAlt size={18} className="mt-1 shrink-0 text-gold" />
                  <span className="font-display text-xl leading-8">
                    Gjeni vendndodhjen tonë
                    <br />
                    <span className="font-body text-sm font-medium uppercase text-gold-dark group-hover:text-wine">
                      Shikoni në Google Maps
                    </span>
                  </span>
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
