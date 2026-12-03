"use client";

import { motion } from "framer-motion";
import { IconLeaf, IconShield } from "@/components/BrandIcons";

const PILLARS = [
  {
    id: "vegetal",
    title: "100% Origen Vegetal",
    desc: "Polisacáridos naturales de celulosa superabsorbente (99,2%) que retienen agua sin alterar el suelo.",
    accent: "#2E9B4F",
    bg: "#EAF7E4",
    icon: "leaf",
  },
  {
    id: "seguro",
    title: "Sin microplásticos ni acrilatos",
    desc: "Completamente biodegradable y seguro para tus plantas, mascotas, el suelo y el medio ambiente.",
    accent: "#0B4F8A",
    bg: "#E8F3F8",
    icon: "shield",
  },
  {
    id: "patente",
    title: "Biotecnología Chilena Patentada",
    desc: "Desarrollado en Concepción por Andes GreenTech · Patente Internacional PCT/CL2023/050098.",
    accent: "#154726",
    bg: "#EDF5EB",
    icon: "patent",
  },
];

export default function WhatIsIt() {
  return (
    <section
      id="que-es"
      className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-[#F4FBEF] via-[#EBF6EE] to-[#E2F3DF]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Encabezado limpio estilo video */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-block bg-[#154726]/10 text-[#154726] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
            Hidrogel Inteligente de Origen Vegetal
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-[#154726] tracking-wide mb-3">
            ¿Qué es <span className="text-[#1E6FD9]">HydraTerra®</span>?
          </h2>
          <p className="text-sm sm:text-lg text-[#2C5E4F] leading-relaxed">
            El aliado natural que guarda el agua justo donde tus plantas la necesitan y la libera de forma gradual.
          </p>
        </motion.div>

        {/* Layout 2 columnas en desktop, vertical súper limpio en móvil */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Izquierda: Envase real Doypack Kraft 250g + Cuchara 2.5D (fiel al fotograma del video) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative flex items-end justify-center w-full max-w-[360px] pt-4 pb-2">
              {/* Halo luminoso suave */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(126,208,245,0.28)_55%,rgba(88,166,70,0)_75%)] pointer-events-none"
              />

              {/* Envase Kraft Real */}
              <div className="relative z-10 -mr-10 sm:-mr-12">
                <span className="absolute -top-3 -left-3 z-20 bg-[#154726] text-white text-xs sm:text-sm font-extrabold px-3.5 py-1.5 rounded-full shadow-md -rotate-6">
                  250 g · 2 kg
                </span>
                <img
                  src="/images/25d/bag-250g.png"
                  alt="Envase Doypack Kraft 250 g de HydraTerra hidrogel de origen vegetal"
                  className="h-64 sm:h-80 w-auto object-contain drop-shadow-[0_20px_28px_rgba(21,71,38,0.22)]"
                  loading="lazy"
                />
              </div>

              {/* Cuchara de madera 2.5D con gránulos */}
              <img
                src="/images/25d/prop-scoop.png"
                alt="Cuchara de madera con gránulos vegetales dorados de HydraTerra"
                className="relative z-20 h-32 sm:h-40 w-auto object-contain mb-2 drop-shadow-[0_14px_20px_rgba(70,40,18,0.25)] -rotate-6"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Derecha: 3 Tarjetas limpias estilo editorial */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {PILLARS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white/95 rounded-3xl p-4 sm:p-5 flex items-center gap-4 border border-white shadow-[0_12px_30px_rgba(21,71,38,0.09)]"
              >
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: item.bg, color: item.accent }}
                >
                  {item.icon === "leaf" && <IconLeaf className="w-6 h-6 sm:w-7 sm:h-7" />}
                  {item.icon === "shield" && <IconShield className="w-6 h-6 sm:w-7 sm:h-7" />}
                  {item.icon === "patent" && (
                    <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="9" r="6" />
                      <path d="M8.5 14.5 7 22l5-2.5L17 22l-1.5-7.5" />
                      <path d="m9.5 9 1.7 1.7L14.8 7" />
                    </svg>
                  )}
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-base sm:text-lg text-[#154726] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
