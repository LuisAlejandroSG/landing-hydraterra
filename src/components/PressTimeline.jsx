"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PRESS_MILESTONES } from "@/data/pressData";
import ScientistBadge from "@/components/ScientistBadge";

const FILTERS = [
  { id: "todos", label: "Todos los hitos" },
  { id: "premios", label: "Premios y Fondos" },
  { id: "prensa", label: "Prensa y Medios" },
];

export default function PressTimeline() {
  const [filter, setFilter] = useState("todos");

  const items =
    filter === "todos"
      ? PRESS_MILESTONES
      : PRESS_MILESTONES.filter((m) => m.filterGroup === filter);

  return (
    <section
      id="prensa"
      className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-gradient-to-b from-[#E8F3F8] via-[#EEF7F1] to-[#E8F3F8]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <span className="inline-block bg-[#154726]/10 text-[#154726] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded mb-3">
            Trayectoria Verificada · 2021 – 2026
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#154726] leading-tight mb-3">
            Hitos, Reconocimientos y Prensa
          </h2>
          <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
            Desde nuestra investigación inicial en la Universidad de Concepción hasta el{" "}
            <strong className="text-[#154726]">Premio Avonni 2026</strong> y el escalamiento nacional de HydraTerra®.
          </p>

          {/* Filtros rápidos limpios */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                    active
                      ? "bg-[#154726] text-white border-[#154726] shadow-md"
                      : "bg-white text-[#2C5E4F] border-[#154726]/15 hover:border-[#58A646] hover:text-[#154726]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Línea de tiempo alternada (centro en desktop, izquierda en móvil) */}
        <div className="relative">
          {/* Eje vertical */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-b from-[#58A646] via-[#3FA9D6] to-[#154726]/30 rounded"
          />

          <div className="space-y-8 md:space-y-10">
            {items.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Nodo circular sobre la línea de tiempo */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center rounded border-4 border-white shadow-md ${
                      item.highlight
                        ? "w-10 h-10 bg-[#DDA83F] text-[#154726] font-extrabold text-sm"
                        : "w-7 h-7 bg-[#58A646]"
                    }`}
                  >
                    {item.highlight ? "★" : ""}
                  </div>

                  {/* Tarjeta del hito */}
                  <div
                    className={`w-full pl-14 md:pl-0 md:w-[calc(50%-2.25rem)] ${
                      isLeft ? "md:pr-2" : "md:pl-2"
                    }`}
                  >
                    <div
                      className={`bg-white rounded-md overflow-hidden border-2 transition-all hover:-translate-y-0.5 shadow-[0_14px_36px_rgba(21,71,38,0.09)] ${
                        item.highlight
                          ? "border-[#DDA83F] shadow-[0_18px_44px_rgba(212,168,67,0.22)]"
                          : "border-white hover:border-[#58A646]/45"
                      }`}
                    >
                      {/* Imagen superior */}
                      <div className="relative h-44 sm:h-48 overflow-hidden bg-[#E6F5DF]">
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
                        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                          <span
                            className={`text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded shadow-sm ${
                              item.highlight
                                ? "bg-[#DDA83F] text-[#154726]"
                                : "bg-[#154726]/90 text-white"
                            }`}
                          >
                            {item.category}
                          </span>
                          <span className="bg-white/95 text-[#154726] text-[11px] font-bold px-3 py-1 rounded shadow-sm">
                            {item.date}
                          </span>
                        </div>
                        {item.image === "/images/cientifico-lab.jpg" && (
                          <div className="absolute bottom-2.5 left-2.5 pointer-events-none">
                            <ScientistBadge variant="compact" role="Fundador · UdeC" />
                          </div>
                        )}
                      </div>

                      {/* Contenido textual */}
                      <div className="p-5 sm:p-6 space-y-3">
                        <div className="text-xs font-extrabold uppercase tracking-wider text-[#58A646]">
                          {item.source}
                        </div>
                        <h3 className="font-sans text-lg sm:text-xl font-extrabold text-[#154726] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                          {item.summary}
                        </p>

                        <div className="pt-2 flex flex-wrap items-center gap-3">
                          <a
                            href={item.url}
                            target={item.url.startsWith("http") ? "_blank" : undefined}
                            rel={item.url.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="inline-flex items-center gap-1.5 bg-[#EAF7E4] hover:bg-[#154726] text-[#154726] hover:text-white text-xs sm:text-sm font-extrabold px-4 py-2 rounded transition-colors"
                          >
                            <span>
                              {item.url.startsWith("http")
                                ? "Leer nota oficial"
                                : "Ver video Avonni"}
                            </span>
                            <span aria-hidden="true">
                              {item.url.startsWith("http") ? "↗" : "↓"}
                            </span>
                          </a>

                          {item.videoUrl && (
                            <a
                              href={item.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 bg-[#E8F3F8] hover:bg-[#0B4F8A] text-[#0B4F8A] hover:text-white text-xs sm:text-sm font-bold px-4 py-2 rounded transition-colors"
                            >
                              <span>Ver video ceremonia</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
