"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SproutEyebrow } from "@/components/FloatingCutout";
import ScientistBadge from "@/components/ScientistBadge";

const SLIDE_DURATION_MS = 4800;
const emptySubscribe = () => () => {};

const HERO_SLIDES = [
  {
    id: "hero-jardin-doypack",
    src: "/media/photos/uso-doypack-250g-jardin.webp",
    alt: "Aplicación real de HydraTerra 250 g en jardín y macetas",
    eyebrow: "HydraTerra® · Origen 100% vegetal",
    headline: "Hidrogel vegetal para regar menos, en tu jardín, vivero o campo",
    description:
      "Absorbe hasta 300 veces su peso en agua junto a las raíces y la entrega gradualmente, sin polímeros petroquímicos ni microplásticos.",
    primaryCta: { label: "Conocer HydraTerra®", href: "/hydraterra" },
    secondaryCta: { label: "Ver cómo funciona", href: "#como-funciona" },
  },
  {
    id: "hero-frutilla-raiz",
    src: "/media/photos/manos-frutilla-gel.webp",
    alt: "Plántula de frutilla protegida en sus raíces con hidrogel vegetal HydraTerra",
    eyebrow: "HydraTerra® 250 g y BioShield",
    headline: "Agua disponible junto a la raíz entre cada riego",
    description:
      "Dos formulaciones vegetales según tu escala: HydraTerra® (hasta ~30 días entre riegos) y BioShield (hasta ~70 días de persistencia en sustrato, apto fertirriego).",
    primaryCta: { label: "Comparar formulaciones", href: "#productos" },
    secondaryCta: { label: "Ver evidencia en campo", href: "#evidencia" },
  },
  {
    id: "hero-lab-concepcion",
    src: "/media/photos/lab-cientifico-perfil.webp",
    alt: "Dr. Bruno Urbano Cantillana formulando biopolímeros en laboratorio Andes GreenTech",
    scientistBadge: true,
    eyebrow: "Solicitud PCT/CL2023/050098 · Premio Avonni 2026",
    headline: "Ciencia chilena validada en campo y laboratorio",
    description:
      "Ensayado según ISO 20200 (desintegración en compostaje) y OECD 208 (sin fitotoxicidad en plantas), con validación operacional en 7,80 ha forestales.",
    primaryCta: { label: "Solicitar cotización", href: "#cotizar" },
    secondaryCta: { label: "Sobre nosotros", href: "/nosotros" },
  },
];

export default function HeroCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const swipeStartXRef = useRef(null);

  const total = HERO_SLIDES.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return undefined;
    const timer = window.setTimeout(goNext, SLIDE_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, goNext, isPaused, prefersReducedMotion]);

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

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Destacados Andes GreenTech e HydraTerra"
      aria-roledescription="carousel"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative h-[540px] sm:h-[600px] lg:h-[650px] flex items-center overflow-hidden bg-[#111813] select-none"
    >
      {/* Full-Bleed Photographic Slides with Smooth Crossfade & Ken Burns */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={slide.id}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: "easeInOut" },
            scale: { duration: 5.4, ease: "easeOut" },
          }}
          className="absolute inset-0"
        >
          <img
            src={slide.src}
            alt={slide.alt}
            width={1600}
            height={900}
            fetchPriority={activeIndex === 0 ? "high" : "low"}
            loading={activeIndex === 0 ? undefined : "lazy"}
            decoding={activeIndex === 0 ? "sync" : "async"}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />
        </motion.div>
      </AnimatePresence>

      {/* Directional Left Readability Gradient (keeps right subject vivid & bright like Nature Vista) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-black/78 via-black/48 to-black/10 pointer-events-none"
      />

      {/* Right-Edge Vertical Pagination Dots + Subtle Arrows (Nature Vista 00:04–00:15) */}
      <div className="hidden sm:flex flex-col items-center gap-3 absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Escena anterior"
          className="w-8 h-8 rounded border border-white/35 bg-black/25 hover:bg-[#5BAE38] hover:border-[#5BAE38] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center gap-2 py-2">
          {HERO_SLIDES.map((s, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ir a escena ${idx + 1}: ${s.headline}`}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-xs transition-all cursor-pointer ${
                  isActive
                    ? "w-1.5 h-6 bg-[#5BAE38]"
                    : "w-1.5 h-2.5 bg-white/45 hover:bg-white"
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Escena siguiente"
          className="w-8 h-8 rounded border border-white/35 bg-black/25 hover:bg-[#5BAE38] hover:border-[#5BAE38] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? "Reanudar presentación" : "Pausar presentación"}
          className="w-8 h-8 rounded border border-white/30 bg-black/25 hover:bg-white/20 text-white/85 flex items-center justify-center transition-colors cursor-pointer mt-1"
        >
          {isPaused ? (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Left-Aligned Nature Vista Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >

              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#8CE563]">
                {slide.eyebrow}
              </p>

              <h1
                id="contenido-principal"
                tabIndex={-1}
                className="font-display text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.06] tracking-[-0.02em] focus:outline-none"
              >
                {slide.headline}
              </h1>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                {slide.description}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <Link
                  href={slide.primaryCta.href}
                  className="inline-flex items-center justify-center btn-brand-gradient text-white font-bold text-sm px-7 py-3.5 rounded shadow-lg"
                >
                  {slide.primaryCta.label}
                </Link>
                <Link
                  href={slide.secondaryCta.href}
                  className="inline-flex items-center justify-center bg-transparent hover:bg-white hover:text-neutral-950 border-[1.5px] border-white text-white font-bold text-sm px-7 py-3.5 rounded transition-colors"
                >
                  {slide.secondaryCta.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Optional Scientist Credit Badge on Lab Slide */}
      {slide.scientistBadge && (
        <div className="hidden sm:block absolute bottom-7 right-16 lg:right-24 z-20 pointer-events-none">
          <ScientistBadge
            variant="hero"
            role="Fundador & Director Científico · UdeC"
          />
        </div>
      )}

      {/* Subtle Bottom Autoplay Progress Line */}
      {hasMounted && !isPaused && !prefersReducedMotion && (
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15 z-20">
          <motion.div
            key={activeIndex}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{
              duration: SLIDE_DURATION_MS / 1000,
              ease: "linear",
            }}
            style={{ transformOrigin: "left center" }}
            className="h-full w-full bg-[#5BAE38]"
          />
        </div>
      )}
    </section>
  );
}
