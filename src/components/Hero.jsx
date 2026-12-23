"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SproutEyebrow } from "@/components/FloatingCutout";

const SLIDE_DURATION_MS = 4800;

const HYDRATERRA_HERO_SLIDES = [
  {
    id: "plantula",
    eyebrow: "HydraTerra® · Formato 250 g · Patente PCT",
    headline: "MEJOR DESARROLLO, MAYOR PRODUCTIVIDAD",
    desc: "Biomaterial superabsorbente 100% de origen vegetal que absorbe hasta 300 veces su peso en agua y actúa como un seguro frente al estrés hídrico.",
    src: "/media/photos/udec-manos-frutilla-flor-horizontal.webp",
    alt: "Manos sosteniendo plántula de frutilla en flor con sustrato e hidrogel HydraTerra",
  },
  {
    id: "doypack",
    eyebrow: "HydraTerra® 250 g & BioShield® 250 g",
    headline: "50% MENOS FRECUENCIA DE RIEGO",
    desc: "Validado en ensayos agronómicos: +30,5% más agua retenida en sustrato y +13 días adicionales antes del punto de marchitez permanente.",
    src: "/media/photos/uso-doypack-250g-jardin.webp",
    alt: "Envase real HydraTerra 250 g Doypack Kraft en jardín natural",
  },
  {
    id: "forestal-cmpc",
    eyebrow: "Validación Forestal en 7,8 ha · CMPC",
    headline: "CERO OBSTRUCCIONES EN CAMPO",
    desc: "Flujo estable en plantación forestal mecanizada con >98% de sobrevivencia en Pino radiata y 100% desintegración bajo norma ISO 20200.",
    src: "/media/photos/campo-plantador-mecanizado-forestal.webp",
    alt: "Plantación forestal mecanizada en ensayo de 7,8 hectáreas con HydraTerra",
  },
  {
    id: "viveros",
    eyebrow: "Viveros, Hortalizas, Frutales y Jardín",
    headline: "HASTA 6× MÁS AGUA ÚTIL EN SUELO ARENOSO",
    desc: "Potencia el arraigo radicular, mejora la movilidad de nutrientes y se biodegrada aportando materia orgánica sin microplásticos.",
    src: "/media/photos/vivero-riego-tecnificado-plantines.webp",
    alt: "Invernadero comercial con riego tecnificado y producción de plantines",
  },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const swipeStartXRef = useRef(null);

  const total = HYDRATERRA_HERO_SLIDES.length;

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

  const slide = HYDRATERRA_HERO_SLIDES[activeIndex];

  return (
    <section
      id="inicio"
      aria-label="Destacados HydraTerra"
      aria-roledescription="carousel"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative h-[530px] sm:h-[580px] lg:h-[620px] flex items-center overflow-hidden bg-[#111813] select-none"
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={slide.id}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{
            opacity: { duration: 0.9, ease: "easeInOut" },
            scale: { duration: 5.2, ease: "easeOut" },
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
            className="w-full h-full object-cover object-center pointer-events-none"
          />
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-black/78 via-black/46 to-black/12 pointer-events-none"
      />

      {/* Right-Edge Vertical Pagination Dots */}
      <div className="hidden sm:flex flex-col items-center gap-3 absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Imagen anterior"
          className="w-8 h-8 rounded border border-white/35 bg-black/25 hover:bg-[#5BAE38] hover:border-[#5BAE38] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex flex-col items-center gap-2 py-2">
          {HYDRATERRA_HERO_SLIDES.map((s, idx) => {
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
          aria-label="Imagen siguiente"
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

      {/* Left-Aligned Hero Content */}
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

              <h1
                id="contenido-principal"
                tabIndex={-1}
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold uppercase text-white leading-[1.04] tracking-[-0.02em] focus:outline-none"
              >
                {slide.headline}
              </h1>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                {slide.desc}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <a
                  href="#como-se-usa"
                  className="inline-flex items-center justify-center btn-brand-gradient text-white font-bold text-sm px-7 py-3.5 rounded shadow-lg"
                >
                  Ver cómo se aplica
                </a>
                <a
                  href="#documentacion"
                  className="inline-flex items-center justify-center bg-transparent hover:bg-white hover:text-neutral-950 border-[1.5px] border-white text-white font-bold text-sm px-7 py-3.5 rounded transition-colors"
                >
                  Fichas técnicas PDF
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {!isPaused && !prefersReducedMotion && (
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
