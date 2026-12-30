"use client";

import { ArrowRight, Check, FileDown, Minus } from "lucide-react";
import {
  durationDisclaimer,
  durationFacts,
  officialProducts,
} from "@/data/landingData";
import { BotanicalWatermark } from "@/components/FloatingCutout";
import { ScrollReveal } from "@/components/ScrollReveal";

const hydraDuration = durationFacts.find((d) => d.id === "hydraterra");
const shieldDuration = durationFacts.find((d) => d.id === "bioshield");

const PRODUCTS = [
  {
    id: "hydraterra",
    name: "HydraTerra®",
    tagline: "Para jardín, macetas, viveros y establecimiento de plantas",
    image: officialProducts.hydraterra.image,
    pdfUrl: officialProducts.hydraterra.pdfUrl,
    pdfLabel: "Ficha HydraTerra® (PDF)",
    interest: "HydraTerra® 250 g (Hogar / Viveros)",
  },
  {
    id: "bioshield",
    name: "HydraTerra® BioShield",
    tagline: "Para agricultura, fertirriego y suelos con estrés salino",
    image: officialProducts.bioshield.image,
    pdfUrl: officialProducts.bioshield.pdfUrl,
    pdfLabel: "Ficha BioShield (PDF)",
    interest: "HydraTerra® BioShield (Agrícola / Fertirriego)",
  },
];

// Cada fila compara un mismo atributo; `true`/`false` se muestran como íconos.
const ROWS = [
  {
    label: "Ideal para",
    hydraterra: "Hogar, jardín, viveros, trasplante y forestal",
    bioshield: "Agricultura tecnificada, frutales y cultivos extensivos",
  },
  {
    label: "Absorción de agua",
    hydraterra: officialProducts.hydraterra.absorption,
    bioshield: officialProducts.bioshield.absorption,
  },
  {
    label: "Duración de referencia",
    hydraterra: `${hydraDuration.value}: ${hydraDuration.what.toLowerCase()}`,
    bioshield: `${shieldDuration.value}: ${shieldDuration.what.toLowerCase()}`,
  },
  {
    label: "Composición principal",
    hydraterra: "99,2% polisacáridos vegetales",
    bioshield: "65,5% complejos polifenólicos + 33,1% polisacáridos vegetales",
  },
  {
    label: "Mezcla en sustrato u hoyo de plantación",
    hydraterra: true,
    bioshield: true,
  },
  {
    label: "Drench y fertirriego",
    hydraterra: false,
    bioshield: true,
  },
  {
    label: "Apoyo frente a estrés salino",
    hydraterra: false,
    bioshield: true,
  },
  {
    label: "Formato",
    hydraterra: officialProducts.hydraterra.presentation,
    bioshield: officialProducts.bioshield.presentation,
  },
];

function Cell({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex items-center gap-1.5 font-semibold text-[#1F6332]">
        <Check className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
        <span>Sí</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[#54655A]">
        <Minus className="w-4 h-4" aria-hidden="true" />
        <span>No</span>
      </span>
    );
  }
  return <span>{value}</span>;
}

/**
 * Comparativa HydraTerra® vs. BioShield — única fuente de la diferencia entre
 * productos (se usa en Inicio y en /hydraterra).
 */
export default function ProductComparison({
  id = "productos",
  quoteHref = "#cotizar",
  title = "HydraTerra® o BioShield: ¿cuál necesitas?",
  intro = "Ambos son hidrogeles de origen vegetal y sin microplásticos. La diferencia está en cuánto duran y en cómo se aplican.",
}) {
  return (
    <section
      id={id}
      className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#2F742C] text-white scroll-mt-18 overflow-clip"
    >
      <BotanicalWatermark className="absolute right-6 top-6 w-80 h-80" />

      <div className="relative z-10 max-w-6xl mx-auto space-y-10">
        <ScrollReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D2F8C6]">
              Dos formulaciones vegetales
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              {title}
            </h2>
            <p className="text-base text-[#D7E8DD] leading-relaxed prose-measure">
              {intro}
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/media/cutouts/cutout-bioshield-kit.webp"
              alt="Envases reales HydraTerra BioShield e HydraTerra 250 g junto a vaso con hidrogel vegetal hidratado"
              width={680}
              height={500}
              loading="lazy"
              decoding="async"
              className="w-full max-w-[360px] h-auto object-contain drop-shadow-[0_20px_34px_rgba(0,0,0,0.38)]"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="bg-white text-[#111F17] rounded-lg shadow-xl overflow-hidden border border-white/15">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left border-collapse text-sm">
                <caption className="sr-only">
                  Comparación entre HydraTerra® y HydraTerra® BioShield
                </caption>
                <thead>
                  <tr className="align-bottom">
                    <th
                      scope="col"
                      className="w-[30%] p-5 bg-[#F4F8F5] font-display text-xs font-semibold uppercase tracking-wider text-[#54655A]"
                    >
                      Característica
                    </th>
                    {PRODUCTS.map((p) => (
                      <th
                        key={p.id}
                        scope="col"
                        className="w-[35%] p-5 bg-[#F4F8F5] border-l border-[#DDE5DF]"
                      >
                        <div className="flex items-center gap-3.5">
                          <img
                            src={p.image}
                            alt=""
                            aria-hidden="true"
                            width={80}
                            height={80}
                            loading="lazy"
                            decoding="async"
                            className="w-14 h-14 sm:w-16 sm:h-16 object-contain rounded-md bg-white border border-[#DDE5DF] shrink-0"
                          />
                          <div className="space-y-0.5">
                            <span className="block font-display text-base sm:text-lg font-bold text-[#2F742C]">
                              {p.name}
                            </span>
                            <span className="block text-xs font-medium text-[#425247] leading-snug">
                              {p.tagline}
                            </span>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4ECE6]">
                  {ROWS.map((row) => (
                    <tr key={row.label} className="interactive-row">
                      <th
                        scope="row"
                        className="p-4 sm:px-5 font-semibold text-[#111F17] align-top"
                      >
                        {row.label}
                      </th>
                      <td className="p-4 sm:px-5 text-[#34443A] border-l border-[#E4ECE6] align-top">
                        <Cell value={row.hydraterra} />
                      </td>
                      <td className="p-4 sm:px-5 text-[#34443A] border-l border-[#E4ECE6] align-top">
                        <Cell value={row.bioshield} />
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[#F7F9F7]">
                    <th scope="row" className="p-4 sm:px-5 align-top">
                      <span className="sr-only">Acciones</span>
                    </th>
                    {PRODUCTS.map((p) => (
                      <td
                        key={p.id}
                        className="p-4 sm:px-5 border-l border-[#E4ECE6] align-top"
                      >
                        <div className="flex flex-wrap gap-2.5">
                          <a
                            href={quoteHref}
                            className="inline-flex items-center gap-1.5 btn-brand-gradient text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-md shadow-xs"
                          >
                            <span>Cotizar</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          <a
                            href={p.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 border border-[#CBD6CE] hover:border-[#1F6332] bg-white text-[#2F742C] hover:text-[#1F6332] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-md transition-colors"
                          >
                            <FileDown className="w-3.5 h-3.5 text-[#1F6332]" aria-hidden="true" />
                            <span>{p.pdfLabel}</span>
                          </a>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </ScrollReveal>

        <p className="text-xs sm:text-sm text-[#C4DACB] leading-relaxed max-w-3xl">
          {durationDisclaimer}
        </p>
      </div>
    </section>
  );
}
