"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { officialProducts } from "@/data/landingData";

const SLIDE_DURATION_MS = 5400;
const emptySubscribe = () => () => {};

const HYDRATERRA_HERO_SLIDES = [
  {
    id: "producto-principal",
    headline: "HYDRATERRA®: AGUA ACTIVA JUNTO A LA RAÍZ",
    desc: "Hidrogel en gránulos secos 100% de origen vegetal que absorbe hasta 300 veces su peso en agua, reduce hasta un 50% la frecuencia de riego y se biodegrada sin microplásticos.",
    src: "/media/photos/uso-doypack-250g-jardin.webp",
    alt: "Aplicación de HydraTerra 250 g en jardín y macetas",
  },
  {
    id: "ahorro-riego",
    headline: "50% MENOS RIEGO, +13 DÍAS SIN MARCHITEZ",
    desc: "Validado en ensayos agronómicos: +30,5% más agua retenida en sustrato y hasta 6× más agua útil en suelo arenoso.",
    src: "/media/photos/udec-manos-frutilla-flor-horizontal.webp",
    alt: "Manos sosteniendo plántula de frutilla en flor con sustrato e hidrogel HydraTerra",
  },
  {
    id: "forestal-cmpc",
    headline: "CERO MICROPLÁSTICOS, FLUJO ESTABLE EN CAMPO",
    desc: "Sin obstrucciones en plantación mecanizada, >98% de sobrevivencia en Pino radiata y 100% de desintegración en compostaje (ensayado según ISO 20200).",
    src: "/media/photos/campo-plantador-mecanizado-forestal.webp",
    alt: "Plantación forestal mecanizada en ensayo de 7,8 hectáreas con HydraTerra",
  },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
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
      aria-label="HydraTerra — Retenedor de agua biodegradable"
      aria-roledescription="carousel"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative py-12 sm:py-16 min-h-[540px] sm:min-h-[590px] lg:min-h-[630px] flex items-center overflow-hidden bg-[#0D1B12] select-none"
    >
      {/* Photographic Background (subtle texture so the green studio tone predominates) */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={slide.id}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.24, scale: 1 }}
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
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center pointer-events-none"
          />
        </motion.div>
      </AnimatePresence>

      {/* Deep Forest Green Overlay + Lush Green Studio Backlight Behind the 250g Kraft Pouch */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#0A140D]/95 via-[#102617]/90 to-[#1B4223]/88 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-4%] top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[#52A736]/30 blur-[110px] z-[1] pointer-events-none"
      />

      {/* Right-Edge Vertical Carousel Controls (matching Inicio HeroCarousel) */}
      <div className="hidden sm:flex flex-col items-center gap-3 absolute right-5 lg:right-7 top-1/2 -translate-y-1/2 z-20">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Escena anterior"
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

      {/* Main Content: Editorial Copy Left + Clean 250g Doypack Cutout Right */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 sm:pr-16 lg:pr-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Pure Headline, Copy & CTAs (no badges, no mini-cards) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <h1
                  id="contenido-principal"
                  tabIndex={-1}
                  className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold uppercase text-white leading-[1.04] tracking-[-0.02em] focus:outline-none"
                >
                  {slide.headline}
                </h1>

                <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                  {slide.desc}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-3">
                  <a
                    href="#contacto"
                    className="inline-flex items-center justify-center btn-brand-gradient text-white font-bold text-sm px-7 py-3.5 rounded shadow-lg"
                  >
                    Cotizar HydraTerra®
                  </a>
                  <a
                    href={officialProducts.hydraterra.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-transparent hover:bg-white hover:text-neutral-950 border-[1.5px] border-white text-white font-bold text-sm px-7 py-3.5 rounded transition-colors"
                  >
                    Ficha técnica PDF
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Standalone 250g Doypack + Granules Cutout (no card box, no tabs) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/media/cutouts/cutout-doypack-kit.webp"
              alt="Envase HydraTerra 250 g Doypack Kraft junto a cuchara con gránulos secos y tierra con hidrogel vegetal"
              width={680}
              height={600}
              fetchPriority="high"
              decoding="sync"
              className="w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(0,0,0,0.62)]"
            />
          </div>
        </div>
      </div>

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
