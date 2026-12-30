"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Play, Pause } from "lucide-react";
import { CORPORATE_ETM_VIDEO, REELS_PLAYLIST } from "@/data/visualMediaCatalog";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function PromoVideoSection({ showBrollClips = true }) {
  const videoRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentReel = REELS_PLAYLIST[activeIdx];

  const handlePlayToggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => { });
    } else {
      video.pause();
    }
  };

  const handleSelectReel = (idx) => {
    setActiveIdx(idx);
    setIsPlaying(false);
    setTimeout(() => {
      const video = videoRef.current;
      if (video) {
        video.load();
        video.play().catch(() => { });
      }
    }, 60);
  };

  return (
    <section
      id="video-hydraterra"
      className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#348536] text-white overflow-clip"
    >
      <div className="relative z-10 max-w-6xl mx-auto space-y-14">
        {/* Featured Widescreen Official EtM Corporate & Agronomic Video */}
        <ScrollReveal className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                {CORPORATE_ETM_VIDEO.title}
              </h2>
            </div>
            <p className="text-sm text-[#E5F3E8] max-w-md">
              {CORPORATE_ETM_VIDEO.subtitle}
            </p>
          </div>
          <div className="rounded-lg overflow-hidden bg-[#286426] border border-white/20 shadow-xl">
            <video
              src={CORPORATE_ETM_VIDEO.src}
              poster={CORPORATE_ETM_VIDEO.poster}
              width={CORPORATE_ETM_VIDEO.width}
              height={CORPORATE_ETM_VIDEO.height}
              loading="lazy"
              controls
              playsInline
              preload="none"
              className="w-full max-h-[500px] object-cover block"
              aria-label={CORPORATE_ETM_VIDEO.title}
            />
          </div>
        </ScrollReveal>

        {/* Extracted B-Roll Micro-Clips from the Avonni Documentary */}
        {showBrollClips && (
          <ScrollReveal delay={0.05} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="interactive-card-dark bg-[#2F742C] rounded-lg overflow-hidden border border-white/18 shadow-lg flex flex-col">
              <video
                src="/media/videos/clip-avonni-hidrogel-macro.mp4"
                poster="/media/thumbs/clip-avonni-hidrogel-macro-poster.webp"
                width={960}
                height={540}
                loading="lazy"
                controls
                muted
                playsInline
                preload="none"
                className="w-full aspect-video object-cover bg-[#286426] block"
                aria-label="Macro real de cristales de hidrogel vegetal HydraTerra"
              />
              <div className="p-5 space-y-1.5">
                <h3 className="font-display text-base font-bold text-white">
                  Macro real: cristales de hidrogel vegetal
                </h3>
                <p className="text-xs sm:text-sm text-[#CFE2D5] leading-relaxed">
                  Comparativa cercana entre el gránulo seco y la matriz hidratada (referencia HydraTerra®: hasta ~30 días entre riegos; BioShield: hasta ~70 días en sustrato).
                </p>
              </div>
            </div>

            <div className="interactive-card-dark bg-[#2F742C] rounded-lg overflow-hidden border border-white/18 shadow-lg flex flex-col">
              <video
                src="/media/videos/clip-avonni-campo-cmpc.mp4"
                poster="/media/thumbs/clip-avonni-campo-cmpc-poster.webp"
                width={960}
                height={540}
                loading="lazy"
                controls
                muted
                playsInline
                preload="none"
                className="w-full aspect-video object-cover bg-[#286426] block"
                aria-label="Aplicación real en maquinaria forestal CMPC y viveros comerciales"
              />
              <div className="p-5 space-y-1.5">
                <h3 className="font-display text-base font-bold text-white">
                  Validación real en forestal y viveros comerciales
                </h3>
                <p className="text-xs sm:text-sm text-[#CFE2D5] leading-relaxed">
                  Operación forestal mecanizada (gentileza CMPC), viveros productivos y textura biodegradable en mano.
                </p>
              </div>
            </div>
          </ScrollReveal>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Clean 9:16 Video Frame */}
          <ScrollReveal direction="left" className="lg:col-span-5 flex justify-center">
            <div className="relative aspect-[9/16] w-full max-w-[310px] rounded-lg overflow-hidden bg-[#286426] border border-white/25 shadow-xl">
              <video
                key={currentReel.id}
                ref={videoRef}
                src={currentReel.src}
                poster={currentReel.poster}
                width={currentReel.width}
                height={currentReel.height}
                loading="lazy"
                playsInline
                preload="none"
                controls
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className={`w-full h-full object-cover block ${currentReel.colorGrade ? "video-dlog-grade" : ""
                  }`}
                aria-label={currentReel.title}
              />

              {!isPlaying && (
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  aria-label={`Reproducir ${currentReel.title}`}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-[#286426]/30 hover:bg-[#286426]/15 transition-colors cursor-pointer"
                >
                  <span className="w-16 h-16 rounded-full bg-white text-[#2F742C] flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </span>
                </button>
              )}
            </div>
          </ScrollReveal>

          {/* Clean Playlist */}
          <ScrollReveal direction="right" delay={0.08} className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C8F2B8]">
                Videos Reales · Campaña y Laboratorio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Mira HydraTerra® en acción
              </h2>
              <p className="text-base text-[#E5F3E8] leading-relaxed prose-measure">
                Reels reales de aplicación en hogar, procesos de síntesis en nuestro laboratorio en Concepción y cápsula técnica oficial.
              </p>
            </div>

            <div className="space-y-2.5">
              {REELS_PLAYLIST.map((reel, idx) => {
                const isCurrent = activeIdx === idx;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => handleSelectReel(idx)}
                    className={`interactive-callout w-full text-left rounded-lg p-3.5 flex items-center gap-3.5 cursor-pointer border ${isCurrent
                      ? "bg-white border-white shadow-md ring-2 ring-[#D2F8C6]"
                      : "bg-white/90 border-white/40 hover:bg-white"
                      }`}
                  >
                    <div className="relative w-12 h-14 rounded-md overflow-hidden shrink-0 bg-[#286426]">
                      <img
                        src={reel.poster}
                        alt=""
                        aria-hidden="true"
                        width={48}
                        height={56}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover ${reel.colorGrade ? "video-dlog-grade" : ""
                          }`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-semibold text-[#1F6332]">
                        {reel.tag}
                      </span>
                      <div className="font-display font-bold text-sm sm:text-base text-[#111F17]">
                        {reel.title}
                      </div>
                      <p className="text-xs text-[#54655A] truncate">
                        {reel.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePlayToggle}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#EAF4EC] text-[#2F742C] font-semibold text-sm px-6 py-3 rounded-md transition-colors cursor-pointer shadow-sm"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
                <span>{isPlaying ? "Pausar" : "Reproducir"}</span>
              </button>
              <Link
                href="/galeria"
                className="text-sm font-semibold text-white hover:underline px-2"
              >
                Ver galería completa →
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
