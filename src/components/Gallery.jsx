"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const GALLERY_ITEMS = [
  {
    id: "comparativa-riego",
    badge: "Video Demo Real",
    title: "Demostración oficial de retención hídrica HydraTerra®",
    type: "video",
    img: "/images/poster-hydraterra-video.jpg",
    videoUrl: "/videos/video_hydraterra_explicación_10segundos.mp4",
  },
  {
    id: "laboratorio",
    badge: "Laboratorio I+D",
    title: "Validación y formulación en laboratorio Andes GreenTech",
    type: "image",
    img: "/images/cientifico-lab.jpg",
  },
  {
    id: "ensayo-campo",
    badge: "Terreno Agrícola",
    title: "Aplicación en establecimiento de cultivos y frutales",
    type: "image",
    img: "/images/campo/campo-1.jpg",
  },
  {
    id: "reforestacion",
    badge: "Viveros y Forestal",
    title: "Estabilidad hídrica en plantines y zonas de secano",
    type: "image",
    img: "/images/campo/campo-2.jpg",
  },
  {
    id: "huerto-urbano",
    badge: "Casa & Jardín",
    title: "Uso práctico en maceteros, huertos y áreas verdes",
    type: "image",
    img: "/images/hydraterra-aplicaciones.jpg",
  },
];

export default function Gallery({ onOpenModal }) {
  const scrollRef = useRef(null);
  const [statusMessage, setStatusMessage] = useState("");
  const settledIndexRef = useRef(0);

  const scroll = (direction) => {
    const track = scrollRef.current;
    if (!track) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const slide = track.firstElementChild;
    const step = slide ? slide.getBoundingClientRect().width + 16 : 240;
    track.scrollBy({
      left: step * direction,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  useEffect(() => {
    const track = scrollRef.current;
    if (!track) return;

    let debounceTimer;
    const handleSettle = () => {
      const slides = Array.from(track.children);
      if (!slides.length) return;
      const trackLeft = track.getBoundingClientRect().left;
      let nearestIdx = 0;
      let minDist = Infinity;
      slides.forEach((slide, idx) => {
        const dist = Math.abs(slide.getBoundingClientRect().left - trackLeft);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = idx;
        }
      });
      if (nearestIdx !== settledIndexRef.current) {
        settledIndexRef.current = nearestIdx;
        setStatusMessage(
          `Elemento ${nearestIdx + 1} de ${GALLERY_ITEMS.length}: ${GALLERY_ITEMS[nearestIdx].title}`
        );
      }
    };

    const supportsScrollEnd = "onscrollend" in window;
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettle, { passive: true });
      return () => track.removeEventListener("scrollend", handleSettle);
    }

    const handleScroll = () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(handleSettle, 150);
    };
    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(debounceTimer);
      track.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="galeria-heading"
      className="py-10 sm:py-14 px-4 sm:px-6 max-w-5xl mx-auto text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="border-t border-[#2C5E4F]/20 pt-8 mb-8"
      >
        <p className="text-xs font-bold uppercase tracking-widest text-[#58A646] mb-2">
          Evidencia Real · Laboratorio y Terreno
        </p>
        <h2
          id="galeria-heading"
          className="text-3xl sm:text-4xl font-serif font-normal text-[#2C5E4F] leading-tight"
        >
          Galería de fotos y videos
        </h2>
      </motion.div>

      {/* Featured Real Presentation Video */}
      <div className="mb-8 rounded-sm overflow-hidden border border-[#8AB8C9]/50 bg-[#154726] shadow-md max-w-3xl mx-auto">
        <video
          src="/videos/video_hydraterra_explicación_10segundos.mp4"
          poster="/images/poster-hydraterra-video.jpg"
          controls
          playsInline
          preload="metadata"
          className="w-full aspect-video object-cover block"
          aria-label="Video demostración oficial de retención hídrica HydraTerra"
        >
          Tu navegador no soporta video HTML5.
        </video>
      </div>

      {/* Carousel Container */}
      <div className="relative flex items-center gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          className="z-10 min-w-11 min-h-11 rounded-sm bg-white/95 border border-[#2C5E4F]/25 text-[#154726] hover:bg-white flex items-center justify-center transition-colors cursor-pointer shrink-0 touch-manipulation"
          aria-label="Elemento anterior de la galería"
        >
          <span aria-hidden="true" className="text-lg font-bold leading-none">
            &lsaquo;
          </span>
        </button>

        <div
          ref={scrollRef}
          tabIndex={0}
          role="group"
          aria-label="Elementos de la galería"
          className="carousel-track flex gap-4 overflow-x-auto no-scrollbar w-full py-3 px-1"
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} de ${GALLERY_ITEMS.length}`}
              className="carousel-slide min-w-[190px] sm:min-w-[215px] flex-1 h-52 sm:h-56 shrink-0"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenModal &&
                  onOpenModal("video", item.id, { videoUrl: item.videoUrl })
                }
                className="w-full h-full rounded-sm bg-[#154726] relative overflow-hidden cursor-pointer group text-left block"
              >
                <img
                  src={item.img}
                  width={600}
                  height={800}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-65 group-hover:opacity-85 transition-opacity duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 p-3.5 flex flex-col justify-between text-left text-white pointer-events-none bg-gradient-to-t from-[#154726]/90 via-transparent to-[#154726]/45">
                  <span className="inline-flex items-center gap-1.5 bg-[#154726]/85 text-[#D4A843] text-[11px] font-bold uppercase px-2.5 py-1 rounded-sm w-fit">
                    <span>{item.badge}</span>
                  </span>

                  <p className="text-xs sm:text-[13px] font-bold leading-snug">
                    {item.title}
                  </p>
                </div>
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scroll(1)}
          className="z-10 min-w-11 min-h-11 rounded-sm bg-white/95 border border-[#2C5E4F]/25 text-[#154726] hover:bg-white flex items-center justify-center transition-colors cursor-pointer shrink-0 touch-manipulation"
          aria-label="Siguiente elemento de la galería"
        >
          <span aria-hidden="true" className="text-lg font-bold leading-none">
            &rsaquo;
          </span>
        </button>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </section>
  );
}
