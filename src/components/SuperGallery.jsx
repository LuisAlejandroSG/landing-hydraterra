"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileText, Play, ZoomIn, ArrowRight } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  VISUAL_GALLERY_ITEMS,
} from "@/data/visualMediaCatalog";
import MediaLightboxModal from "@/components/MediaLightboxModal";
import { SproutEyebrow } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";

function GalleryOverlayCard({ item, index, onOpen }) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {
    setHovered(true);
    if (item.type === "video" && !prefersReducedMotion && videoRef.current) {
      videoRef.current.play().catch(() => { });
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (item.type === "video" && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.03, 0.22) }}
      className="group relative rounded-lg overflow-hidden bg-neutral-900 shadow-[0_10px_28px_rgba(16,28,18,0.12)] aspect-[4/4.7]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Ampliar ${item.title}`}
        className="relative w-full h-full block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-[#5BAE38]"
      >
        {/* Full-Bleed Portrait Photo / Video Poster */}
        <img
          src={item.thumb || item.poster || item.src}
          width={600}
          height={800}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 ${item.colorGrade ? "video-dlog-grade" : ""
            }`}
        />

        {/* On-Demand Hover Video Preview */}
        {item.type === "video" && hovered && !prefersReducedMotion && (
          <video
            ref={videoRef}
            src={item.src}
            poster={item.poster}
            width={item.width || 720}
            height={item.height || 1280}
            muted
            loop
            playsInline
            autoPlay
            preload="none"
            className={`absolute inset-0 w-full h-full object-cover ${item.colorGrade ? "video-dlog-grade" : ""
              }`}
          />
        )}

        {/* Nature Vista Dark Bottom Scrim Overlay (00:31–00:35) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/32 to-black/5 group-hover:from-black/92 transition-colors"
        />

        {/* Top-Right Subtle Media Type Indicator */}
        <span
          className={`absolute top-3.5 right-3.5 w-9 h-9 rounded bg-white/92 text-neutral-900 flex items-center justify-center shadow-md transition-all duration-200 ${item.type === "video"
              ? "opacity-100 group-hover:bg-[#5BAE38] group-hover:text-white"
              : "opacity-0 group-hover:opacity-100"
            }`}
        >
          {item.type === "video" ? (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          ) : item.type === "pdf" ? (
            <FileText className="w-4 h-4" />
          ) : (
            <ZoomIn className="w-4 h-4" />
          )}
        </span>

        {/* Bottom-Left White Overlaid Category & Title (Nature Vista exact pattern) */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 space-y-1">
          <span className="block text-xs font-semibold text-[#8CE563] tracking-wide">
            {item.badge}
          </span>
          <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug line-clamp-2">
            {item.title}
          </h3>
        </div>
      </button>
    </motion.article>
  );
}

/**
 * SuperGallery — Galería Visual Estilo Nature Vista sobre Fondo Verde Menta (#ECF5E8)
 * @param {"preview" | "section" | "full"} variant
 */
export default function SuperGallery({ variant = "section" }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  const isPreview = variant === "preview";
  const isFull = variant === "full";

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return VISUAL_GALLERY_ITEMS;
    return VISUAL_GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const counts = useMemo(() => {
    const map = { all: VISUAL_GALLERY_ITEMS.length };
    for (const item of VISUAL_GALLERY_ITEMS) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const visibleItems = useMemo(() => {
    if (isFull) return filteredItems;
    if (isPreview) return filteredItems.slice(0, 6);
    return activeCategory === "all" ? filteredItems.slice(0, 6) : filteredItems.slice(0, 9);
  }, [filteredItems, isFull, isPreview, activeCategory]);

  return (
    <section
      id="galeria"
      className={`relative scroll-mt-20 bg-[#ECF5E8] ${isFull ? "py-14 sm:py-18" : "py-20 sm:py-24"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!isFull && (
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-9 space-y-2.5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-950">
              {isPreview
                ? "Laboratorio, producto y aplicación real"
                : "Galería Visual HydraTerra®"}
            </h2>
          </ScrollReveal>
        )}

        {/* Centered Rectangular Filter Tabs (Nature Vista 00:28–00:34) */}
        <ScrollReveal delay={0.04}>
          <div
            role="tablist"
            aria-label="Filtrar galería por categoría"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const count = counts[cat.id] || 0;
              if (cat.id !== "all" && count === 0) return null;
              const isSelected = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${isSelected
                      ? "bg-[#5BAE38] border-[#5BAE38] text-white shadow-sm"
                      : "bg-white/70 border-[#5BAE38]/25 text-neutral-700 hover:border-[#5BAE38] hover:text-[#3B7D20]"
                    }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] ${isSelected ? "text-white/85" : "text-neutral-500"
                      }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* 3-Column (or 4-Column on Full Page) Vertical Portrait Card Grid */}
        <motion.div
          layout
          className={
            isFull
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          }
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((item, idx) => (
              <GalleryOverlayCard
                key={item.id}
                item={item}
                index={idx}
                onOpen={(i) => setLightboxIdx(i)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {!isFull && (
          <div className="text-center mt-11">
            <Link
              href="/galeria"
              className="inline-flex items-center gap-2 bg-[#5BAE38] hover:bg-[#4B972C] text-white font-bold text-sm px-7 py-3.5 rounded transition-colors shadow-sm"
            >
              <span>Explorar las {VISUAL_GALLERY_ITEMS.length} piezas en Galería</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Fullscreen Native <dialog> Zoom Lightbox */}
      <MediaLightboxModal
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onSelectIndex={(idx) => setLightboxIdx(idx)}
      />
    </section>
  );
}
