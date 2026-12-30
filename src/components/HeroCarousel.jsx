"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ScientistBadge from "@/components/ScientistBadge";

const SLIDE_DURATION_MS = 5200;

const HERO_SCENES = [
  {
    id: "hero-jardin-doypack",
    src: "/media/photos/uso-doypack-250g-jardin.webp",
    alt: "Aplicación real de HydraTerra 250 g en jardín y macetas",
  },
  {
    id: "hero-frutilla-raiz",
    src: "/media/photos/manos-frutilla-gel.webp",
    alt: "Plántula de frutilla protegida en sus raíces con hidrogel vegetal HydraTerra",
  },
  {
    id: "hero-lab-concepcion",
    src: "/media/photos/lab-cientifico-perfil.webp",
    alt: "Dr. Bruno Urbano Cantillana formulando biopolímeros en laboratorio Andes GreenTech",
    scientistBadge: true,
  },
];

export default function HeroCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const swipeStartXRef = useRef(null);

  const total = HERO_SCENES.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = window.setTimeout(goNext, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, goNext]);

  const handlePointerDown = (e) => {
    swipeStartXRef.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (swipeStartXRef.current == null) return;
    const delta = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(delta) > 50) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const scene = HERO_SCENES[activeIndex];

  return (
    <section
      aria-label="Andes GreenTech e HydraTerra"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative min-h-[520px] sm:min-h-[580px] lg:min-h-[630px] flex items-center overflow-clip bg-[#2F742C] select-none py-14 sm:py-20"
    >
      {/* Dynamic Rotating Photographic Backdrop with Smooth Crossfade & Subtle Ken Burns */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={scene.id}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: "easeInOut" },
            scale: { duration: prefersReducedMotion ? 0 : 5.6, ease: "easeOut" },
          }}
          className="absolute inset-0"
        >
          <img
            src={scene.src}
            alt={scene.alt}
            width={1600}
            height={900}
            fetchPriority={activeIndex === 0 ? "high" : "low"}
            loading={activeIndex === 0 ? undefined : "lazy"}
            decoding={activeIndex === 0 ? "sync" : "async"}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />
        </motion.div>
      </AnimatePresence>

      {/* Botanical Green Readability Gradient (keeps photography lively & readable) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#286426]/88 via-[#2F742C]/62 to-[#2F742C]/16 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#286426]/55 via-transparent to-transparent pointer-events-none"
      />

      {/* Fixed Editorial Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-5">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#B7F29E]">
            Andes GreenTech · Premio Avonni 2026
          </p>

          <h1
            id="contenido-principal"
            tabIndex={-1}
            className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-[-0.02em] focus:outline-none"
          >
            Hidrogel vegetal para regar menos, en tu jardín, vivero o campo
          </h1>

          <p className="text-base sm:text-lg text-[#ECF6EF] leading-relaxed prose-measure">
            Absorbe hasta 300 veces su peso en agua junto a las raíces y la
            libera gradualmente. Biomaterial 100% vegetal desarrollado en Chile,
            sin polímeros petroquímicos ni microplásticos.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/hydraterra"
              className="inline-flex items-center justify-center btn-brand-gradient text-white font-semibold text-sm sm:text-base px-7 py-3.5 min-h-12 rounded-md shadow-lg"
            >
              Conocer HydraTerra®
            </Link>
            <Link
              href="#productos"
              className="inline-flex items-center justify-center bg-white/12 hover:bg-white hover:text-[#2F742C] backdrop-blur-xs border border-white/80 text-white font-semibold text-sm sm:text-base px-6 py-3.5 min-h-12 rounded-md transition-colors"
            >
              Comparar formulaciones
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle Scientist Credit Badge only when Lab scene is visible on desktop */}
      {scene.scientistBadge && (
        <div className="hidden md:block absolute bottom-6 right-8 z-20 pointer-events-none">
          <ScientistBadge
            variant="hero"
            role="Fundador & Director Científico · UdeC"
          />
        </div>
      )}
    </section>
  );
}
