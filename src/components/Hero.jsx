"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { officialProducts } from "@/data/landingData";

const SLIDE_DURATION_MS = 5400;

const HYDRATERRA_SCENES = [
  {
    id: "producto-principal",
    src: "/media/photos/uso-doypack-250g-jardin.webp",
    alt: "Aplicación de HydraTerra 250 g en jardín y macetas",
  },
  {
    id: "ahorro-riego",
    src: "/media/photos/udec-manos-frutilla-flor-horizontal.webp",
    alt: "Manos sosteniendo plántula de frutilla en flor con sustrato e hidrogel HydraTerra",
  },
  {
    id: "forestal-cmpc",
    src: "/media/photos/campo-plantador-mecanizado-forestal.webp",
    alt: "Plantación forestal mecanizada en ensayo de 7,8 hectáreas con HydraTerra",
  },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const swipeStartXRef = useRef(null);

  const total = HYDRATERRA_SCENES.length;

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

  const scene = HYDRATERRA_SCENES[activeIndex];

  return (
    <section
      id="inicio"
      aria-label="HydraTerra — Retenedor de agua biodegradable"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative py-14 sm:py-18 min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center overflow-clip bg-[#2F742C] select-none"
    >
      {/* Dynamic Rotating Photographic Backdrop */}
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={scene.id}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.28, scale: 1 }}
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
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center pointer-events-none"
          />
        </motion.div>
      </AnimatePresence>

      {/* Lush Medium-Dark Botanical Green Overlay + Soft Studio Backlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#286426]/92 via-[#2F742C]/86 to-[#2B7A3F]/78 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute right-[-4%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#5BAE38]/30 blur-[110px] z-[1] pointer-events-none"
      />

      {/* Fixed Editorial Copy Left + Clean 250g Doypack Cutout Right */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#B7F29E]">
              Hidrogel 100% vegetal · Solicitud PCT/CL2023/050098
            </p>

            <h1
              id="contenido-principal"
              tabIndex={-1}
              className="font-display text-3xl sm:text-5xl lg:text-[52px] font-bold text-white leading-[1.08] tracking-[-0.02em] focus:outline-none"
            >
              HydraTerra®: agua activa junto a la raíz
            </h1>

            <p className="text-base sm:text-lg text-[#ECF6EF] leading-relaxed prose-measure">
              Gránulos secos de polisacáridos vegetales que absorben hasta 300
              veces su peso en agua, reducen la frecuencia de riego y se
              degradan sin dejar microplásticos.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center btn-brand-gradient text-white font-semibold text-sm sm:text-base px-7 py-3.5 min-h-12 rounded-md shadow-lg"
              >
                Cotizar HydraTerra®
              </a>
              <a
                href={officialProducts.hydraterra.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-white/12 hover:bg-white hover:text-[#2F742C] backdrop-blur-xs border border-white/80 text-white font-semibold text-sm sm:text-base px-6 py-3.5 min-h-12 rounded-md transition-colors"
              >
                Ficha técnica PDF
              </a>
            </div>
          </div>

          {/* Standalone 250g Doypack + Granules Cutout */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/media/cutouts/cutout-doypack-kit.webp"
              alt="Envase HydraTerra 250 g Doypack Kraft junto a cuchara con gránulos secos y tierra con hidrogel vegetal"
              width={680}
              height={600}
              fetchPriority="high"
              decoding="sync"
              className="w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[420px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(14,48,24,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
