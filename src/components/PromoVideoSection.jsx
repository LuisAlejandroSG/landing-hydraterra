"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const CHAPTERS = [
  {
    time: 0,
    label: "00:00",
    title: "El desafío del agua en el riego",
    desc: "Por qué se pierde humedad por percolación y cómo HydraTerra® la frena.",
  },
  {
    time: 5,
    label: "00:05",
    title: "100% vegetal y biotecnología chilena",
    desc: "Envase Doypack Kraft 250 g, gránulos de celulosa y cero microplásticos.",
  },
  {
    time: 12,
    label: "00:12",
    title: "Cómo aplicarlo en 4 pasos",
    desc: "Prepara el suelo, mezcla, riega para activar y disfruta los resultados.",
  },
  {
    time: 21,
    label: "00:21",
    title: "Ciclo subterráneo 300× y usos",
    desc: "Captura, almacena, libera hasta ~30 días y se biodegrada nutriendo el suelo.",
  },
];

export default function PromoVideoSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  const handlePlayToggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handleJumpToChapter = (idx, seconds) => {
    const video = videoRef.current;
    setActiveChapter(idx);
    if (!video) return;
    video.currentTime = seconds;
    video.play().catch(() => {});
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    const t = video.currentTime;
    let current = 0;
    for (let i = CHAPTERS.length - 1; i >= 0; i--) {
      if (t >= CHAPTERS[i].time) {
        current = i;
        break;
      }
    }
    setActiveChapter(current);
  };

  return (
    <section
      id="video-hydraterra"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-[#E2F3DF] via-[#E8F3F8] to-[#E8F3F8] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-white/85 backdrop-blur-sm rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-10 lg:p-12 border-2 border-white shadow-[0_24px_60px_rgba(21,71,38,0.12)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Columna Video 9:16 — Contenedor exacto 9:16 sin bandas negras en PC ni móvil */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
                {/* Resplandor botánico detrás del video */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-4 rounded-[2.6rem] bg-gradient-to-tr from-[#58A646]/25 via-[#3FA9D6]/20 to-[#154726]/15 blur-xl pointer-events-none"
                />

                {/* Marco orgánico exacto 9:16 (sin barras negras) */}
                <div className="relative aspect-[9/16] w-full rounded-[2rem] overflow-hidden bg-[#E6F5DF] border-[5px] border-white shadow-[0_22px_48px_rgba(21,71,38,0.24)]">
                  <video
                    ref={videoRef}
                    src="/videos/hydraterra-promo-vertical.mp4"
                    poster="/images/25d/promo-poster.png"
                    playsInline
                    preload="metadata"
                    controls
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onTimeUpdate={handleTimeUpdate}
                    className="w-full h-full object-cover block"
                    aria-label="Video promocional oficial de HydraTerra por Andes GreenTech"
                  />

                  {/* Botón Play editorial sobre el póster antes de reproducir */}
                  {!isPlaying && (
                    <button
                      type="button"
                      onClick={handlePlayToggle}
                      aria-label="Reproducir video promocional HydraTerra"
                      className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#154726]/20 hover:bg-[#154726]/10 transition-colors cursor-pointer group"
                    >
                      <span className="w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-[#154726] text-white flex items-center justify-center shadow-[0_14px_34px_rgba(21,71,38,0.45)] border-4 border-white group-hover:scale-105 transition-transform">
                        <svg
                          className="w-8 h-8 ml-1"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M8 5.14v14l11-7-11-7z" />
                        </svg>
                      </span>
                      <span className="mt-3 bg-white/95 text-[#154726] text-xs font-extrabold px-4 py-1.5 rounded-full shadow-md">
                        Ver video · 42 s
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Columna Editorial + Capítulos Interactivos (equilibra PC sin espacios vacíos) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-7 space-y-6"
            >
              <div>
                <span className="inline-flex items-center gap-2 bg-[#58A646]/15 text-[#154726] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
                  Video Oficial · 42 segundos
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#154726] leading-tight mb-3">
                  Mira cómo <span className="text-[#1E6FD9]">HydraTerra®</span> transforma cada riego
                </h2>
                <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
                  En menos de un minuto descubre qué es, cómo se aplica paso a paso y cómo actúa bajo tierra para cuidar el agua y potenciar tus plantas.
                </p>
              </div>

              {/* Lista de capítulos clickeables */}
              <div className="space-y-2.5">
                {CHAPTERS.map((ch, idx) => {
                  const isCurrent = activeChapter === idx && isPlaying;
                  return (
                    <button
                      key={ch.label}
                      type="button"
                      onClick={() => handleJumpToChapter(idx, ch.time)}
                      className={`w-full text-left rounded-2xl p-3.5 sm:p-4 flex items-start gap-3.5 transition-all cursor-pointer border ${
                        isCurrent
                          ? "bg-[#EAF7E4] border-[#58A646] shadow-sm"
                          : "bg-[#F7FBF6] border-[#154726]/10 hover:bg-[#EAF7E4]/70 hover:border-[#58A646]/40"
                      }`}
                    >
                      <span
                        className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-extrabold ${
                          isCurrent
                            ? "bg-[#154726] text-white"
                            : "bg-white text-[#154726] border border-[#154726]/15"
                        }`}
                      >
                        {ch.label}
                      </span>
                      <div className="min-w-0">
                        <div className="font-sans font-extrabold text-sm sm:text-base text-[#154726] leading-snug">
                          {ch.title}
                        </div>
                        <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed mt-0.5">
                          {ch.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Acciones rápidas */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="inline-flex items-center gap-2 bg-[#154726] hover:bg-[#1e5c33] text-white font-bold text-sm px-6 py-3 rounded-full shadow-md transition-colors cursor-pointer"
                >
                  <span aria-hidden="true">{isPlaying ? "❚❚" : "▶"}</span>
                  <span>{isPlaying ? "Pausar video" : "Reproducir ahora"}</span>
                </button>
                <a
                  href="#como-se-usa"
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF7E4] text-[#154726] font-bold text-sm px-5 py-3 rounded-full border border-[#154726]/20 transition-colors"
                >
                  Ver dosis de aplicación →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
