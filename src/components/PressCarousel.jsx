"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PRESS_MILESTONES } from "@/data/pressData";
import { IconArrowRight } from "@/components/BrandIcons";

const FEATURED_ITEMS = PRESS_MILESTONES.filter((m) => m.featured);

export default function PressCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const effectivePlaying = isPlaying && !prefersReducedMotion;

  useEffect(() => {
    if (!effectivePlaying) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % FEATURED_ITEMS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [effectivePlaying]);

  const item = FEATURED_ITEMS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + FEATURED_ITEMS.length) % FEATURED_ITEMS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % FEATURED_ITEMS.length);
  };

  return (
    <section
      aria-labelledby="logros-prensa-heading"
      className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto"
    >
      {/* Encabezado compacto con controles */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <span className="inline-block bg-[#58A646]/15 text-[#154726] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-2.5">
            Logros y Prensa
          </span>
          <h2
            id="logros-prensa-heading"
            className="text-3xl sm:text-4xl font-serif text-[#154726] leading-tight"
          >
            Reconocimientos que respaldan nuestra ciencia
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="px-3.5 py-2 rounded-full bg-white border border-[#154726]/20 text-[#154726] text-xs font-bold hover:border-[#154726] transition-colors cursor-pointer"
          >
            {isPlaying ? "❚❚ Pausar" : "▶ Reanudar"}
          </button>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Hito anterior"
            className="w-10 h-10 rounded-full bg-white border border-[#154726]/20 hover:bg-[#154726] hover:text-white text-[#154726] font-extrabold flex items-center justify-center transition-colors cursor-pointer"
          >
            ←
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Siguiente hito"
            className="w-10 h-10 rounded-full bg-white border border-[#154726]/20 hover:bg-[#154726] hover:text-white text-[#154726] font-extrabold flex items-center justify-center transition-colors cursor-pointer"
          >
            →
          </button>
        </div>
      </div>

      {/* Tarjeta Carrusel Compacta */}
      <div className="bg-white rounded-3xl overflow-hidden border-2 border-white shadow-[0_20px_50px_rgba(21,71,38,0.1)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            {/* Foto del hito */}
            <div className="lg:col-span-5 relative h-56 sm:h-64 lg:h-auto min-h-[240px] bg-[#E6F5DF] overflow-hidden">
              <img
                src={item.image}
                width={800}
                height={600}
                decoding="async"
                alt={item.title}
                loading="lazy"
                onError={(e) => {
                  if (e.currentTarget.src !== item.fallbackImage) {
                    e.currentTarget.src = item.fallbackImage;
                  }
                }}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  className={`text-xs font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm ${
                    item.highlight
                      ? "bg-[#DDA83F] text-[#154726]"
                      : "bg-[#154726]/90 text-white"
                  }`}
                >
                  {item.category}
                </span>
                <span className="bg-white/95 text-[#154726] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {item.date}
                </span>
              </div>
            </div>

            {/* Resumen y enlaces */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#58A646]">
                  {item.source}
                </div>
                <h3 className="font-sans text-xl sm:text-2xl font-extrabold text-[#154726] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#154726]/10">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#154726] hover:bg-[#2E9B4F] text-white text-xs sm:text-sm font-extrabold px-5 py-2.5 rounded-full transition-colors shadow-sm"
                  >
                    <span>Leer nota oficial</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <Link
                    href="/nosotros#prensa"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#154726] hover:text-[#58A646] transition-colors"
                  >
                    <span>Ver línea de tiempo completa</span>
                    <IconArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Indicadores */}
                <div className="flex items-center gap-1.5">
                  {FEATURED_ITEMS.map((dot, idx) => (
                    <button
                      key={dot.id}
                      type="button"
                      aria-label={`Ver hito ${idx + 1}: ${dot.source}`}
                      onClick={() => setIndex(idx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === index
                          ? "w-7 bg-[#154726]"
                          : "w-2.5 bg-[#154726]/20 hover:bg-[#58A646]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
