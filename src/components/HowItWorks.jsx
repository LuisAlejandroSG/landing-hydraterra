"use client";

import { motion } from "framer-motion";
import { IconDroplet, IconLeaf, IconShield } from "@/components/BrandIcons";

const CONCEPT_NODES = [
  {
    n: "1",
    phase: "Captura",
    metric: "Hasta 300×",
    metricLabel: "su peso en agua",
    title: "Absorción instantánea",
    desc: "Al regar o llover, sus partículas vegetales se hidratan formando perlas de hidrogel en el suelo.",
    accent: "#1E6FD9",
    softBg: "#E8F3F8",
    icon: "droplet",
  },
  {
    n: "2",
    phase: "Almacena",
    metric: "+31%",
    metricLabel: "agua retenida",
    title: "Batería hídrica en la raíz",
    desc: "Mantiene la humedad en la rizósfera reduciendo pérdidas por evaporación y drenaje profundo.",
    accent: "#3FA9D6",
    softBg: "#E6F6FC",
    icon: "shield",
  },
  {
    n: "3",
    phase: "Libera",
    metric: "~30 días",
    metricLabel: "-50% frecuencia de riego",
    title: "Entrega gradual a demanda",
    desc: "Cede el agua poco a poco directamente a los pelos absorbentes a medida que el sustrato se seca.",
    accent: "#2E9B4F",
    softBg: "#EAF7E4",
    icon: "plant",
  },
  {
    n: "4",
    phase: "Se biodegrada",
    metric: "66,4% M.O.",
    metricLabel: "0% microplásticos",
    title: "Ciclo circular sin residuos",
    desc: "Completa su vida útil integrándose como materia orgánica vegetal que mejora la estructura del suelo.",
    accent: "#154726",
    softBg: "#E3F1E5",
    icon: "leaf",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
      >
        <span className="inline-block bg-[#58A646]/15 text-[#154726] text-xs font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
          Ciclo Biológico en el Suelo
        </span>
        <h2 className="text-3xl sm:text-4xl font-serif font-normal text-[#154726] tracking-wide mb-3">
          ¿Cómo funciona HydraTerra®?
        </h2>
        <p className="text-sm sm:text-base text-[#2C5E4F] leading-relaxed">
          Un ciclo natural de <strong className="text-[#154726]">4 etapas</strong> que transforma el suelo alrededor de la raíz en una reserva inteligente de agua.
        </p>
      </motion.div>

      {/* Mapa Conceptual Limpio (4 nodos conectados horizontalmente en desktop, vertical en móvil) */}
      <div className="relative">
        {/* Línea conectora sutil detrás de las tarjetas en desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-14 left-16 right-16 h-1 bg-gradient-to-r from-[#1E6FD9] via-[#2E9B4F] to-[#154726] opacity-25 rounded-full pointer-events-none"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CONCEPT_NODES.map((node, idx) => (
            <motion.article
              key={node.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative bg-white rounded-3xl p-5 sm:p-6 border border-[#154726]/10 shadow-[0_14px_34px_rgba(21,71,38,0.08)] flex flex-col justify-between"
            >
              <div>
                {/* Cabecera del nodo: número + fase + flecha conectora */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-10 h-10 rounded-full text-white font-extrabold text-base flex items-center justify-center shadow-sm shrink-0"
                      style={{ backgroundColor: node.accent }}
                    >
                      {node.n}
                    </span>
                    <span
                      className="text-xs font-extrabold uppercase tracking-wider"
                      style={{ color: node.accent }}
                    >
                      {node.phase}
                    </span>
                  </div>

                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: node.softBg, color: node.accent }}
                  >
                    {node.icon === "droplet" && <IconDroplet className="w-5 h-5" />}
                    {node.icon === "shield" && <IconShield className="w-5 h-5" />}
                    {node.icon === "leaf" && <IconLeaf className="w-5 h-5" />}
                    {node.icon === "plant" && (
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 22V10" />
                        <path d="M12 10C12 5.5 15.5 3 20 3c0 4.5-2.5 7-8 7Z" />
                        <path d="M12 13C12 8.5 8.5 6 4 6c0 4.5 2.5 7 8 7Z" />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Dato destacado */}
                <div
                  className="rounded-2xl px-3.5 py-2.5 mb-4"
                  style={{ backgroundColor: node.softBg }}
                >
                  <div
                    className="text-2xl font-extrabold leading-tight"
                    style={{ color: node.accent }}
                  >
                    {node.metric}
                  </div>
                  <div className="text-[11px] font-bold text-[#2C5E4F] mt-0.5">
                    {node.metricLabel}
                  </div>
                </div>

                <h3 className="font-sans font-extrabold text-base text-[#154726] mb-1.5">
                  {node.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2C5E4F] leading-relaxed">
                  {node.desc}
                </p>
              </div>

              {/* Indicador visual de flujo hacia el siguiente paso en móvil */}
              {idx < CONCEPT_NODES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="sm:hidden flex justify-center mt-4 -mb-1 text-[#58A646] font-extrabold text-lg"
                >
                  ↓
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>

      {/* Franja resumen de respaldo científico */}
      <div className="mt-7 rounded-3xl bg-[#154726] text-white px-5 py-4 sm:px-7 sm:py-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-center shadow-md">
        <span>✓ No reemplaza el riego: hace que cada litro rinda más</span>
        <span className="hidden sm:inline opacity-40">•</span>
        <span>✓ ISO 20200 100% desintegración</span>
        <span className="hidden sm:inline opacity-40">•</span>
        <span>✓ OECD 208 sin ecotoxicidad</span>
      </div>
    </section>
  );
}
