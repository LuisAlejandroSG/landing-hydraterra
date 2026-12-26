"use client";

import { FileDown, ArrowRight } from "lucide-react";
import { officialProducts } from "@/data/landingData";
import { BotanicalWatermark, SproutEyebrow } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";

const FORMULATIONS = [
  {
    id: "hydraterra",
    name: "HydraTerra®",
    metric: "300×",
    metricSub: "absorción p/p",
    badge: "Ciclo corto y efecto inmediato",
    badgeClass: "bg-[#5BAE38] text-white",
    format: "Formato 250 g",
    image: officialProducts.hydraterra.image,
    pdfUrl: officialProducts.hydraterra.pdfUrl,
    bullets: [
      "Máxima capacidad de absorción (hasta 300 veces su peso).",
      "Establecimiento de cultivos, viveros, jardín y forestal.",
      "99,2% polisacáridos vegetales · Estabilidad ~30 días.",
    ],
  },
  {
    id: "bioshield",
    name: "HydraTerra® BioShield®",
    metric: "200×",
    metricSub: "absorción p/p",
    badge: "Mayor persistencia",
    badgeClass: "bg-[#2C5E3B] text-white",
    format: "Formato 250 g",
    image: officialProducts.bioshield.image,
    pdfUrl: officialProducts.bioshield.pdfUrl,
    bullets: [
      "Refuerzo polifenólico: mayor persistencia en sustrato (~70 días).",
      "Establecimiento más homogéneo bajo estrés hídrico y salino.",
      "Apto incorporación directa, drench y fertirriego.",
    ],
  },
];

export default function ProductShowcase() {
  return (
    <section
      id="productos"
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#191E1B] text-white scroll-mt-18 overflow-hidden"
    >
      <BotanicalWatermark className="absolute right-6 top-6 w-80 h-80" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              HydraTerra®: Dos formulaciones, una plataforma
            </h2>
          </div>
          <p className="text-sm text-white/75 max-w-md">
            Ambas formulaciones son 100% de origen vegetal, ensayadas según
            ISO 20200 (desintegración en compostaje) y disponibles en formato de{" "}
            <strong className="text-white">250 g</strong>.
          </p>
        </ScrollReveal>

        {/* Side-by-Side Comparison Cards (PPT Slide 6) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {FORMULATIONS.map((item) => (
            <ScrollReveal key={item.id}>
              <article className="h-full bg-white text-neutral-950 rounded-md overflow-hidden shadow-xl grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 bg-[#EEF4EC] p-6 flex items-center justify-center">
                  <img
                    src={item.image}
                    width={800}
                    height={600}
                    decoding="async"
                    alt={`${item.name} — ${item.format}`}
                    loading="lazy"
                    className="w-full max-w-[230px] sm:max-w-full h-auto object-contain rounded drop-shadow-md"
                  />
                </div>

                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
                  <div className="space-y-3.5">
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#191E1B]">
                      {item.name}
                    </h3>

                    <div>
                      <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#3B7D20] leading-none">
                        {item.metric}
                      </span>
                      <span className="block text-xs sm:text-sm font-medium text-neutral-500 mt-1">
                        {item.metricSub}
                      </span>
                    </div>

                    <div
                      className={`inline-block px-3.5 py-1.5 rounded text-xs font-bold tracking-wide ${item.badgeClass}`}
                    >
                      {item.badge}
                    </div>

                    <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-700 pt-1">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="text-[#5BAE38] font-bold">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="font-display text-sm font-extrabold text-[#3B7D20] pt-1">
                      {item.format}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-neutral-200">
                    <a
                      href="#contacto"
                      className="inline-flex items-center gap-1.5 btn-brand-gradient text-white font-bold text-xs px-4 py-2.5 rounded shadow-xs"
                    >
                      <span>Cotizar</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={item.pdfUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-neutral-300 hover:border-[#5BAE38] text-neutral-800 hover:text-[#2F6B18] font-bold text-xs px-4 py-2.5 rounded transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5 text-[#5BAE38]" />
                      <span>Ficha PDF</span>
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
